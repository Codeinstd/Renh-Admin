// Small client for the Renh API: sign-in for staff, token refresh, and JSON requests.
//
// Token handling
//  - The short-lived access token is kept in memory only.
//  - The refresh token is kept in sessionStorage, so it is gone when the tab closes and is
//    never shared between tabs (the API rotates refresh tokens and treats reuse as theft).
(function () {
  const BASE = String((window.RENH_CONFIG && window.RENH_CONFIG.apiBase) || "http://localhost:4000").replace(/\/+$/, "");
  const KEY = "renh-admin-refresh";

  class ApiError extends Error {
    constructor(status, code, message, details) {
      super(message);
      this.status = status;
      this.code = code;
      this.details = details;
    }
  }

  const store = {
    get() {
      try {
        return sessionStorage.getItem(KEY);
      } catch {
        return null;
      }
    },
    set(v) {
      try {
        sessionStorage.setItem(KEY, v);
      } catch {}
    },
    clear() {
      try {
        sessionStorage.removeItem(KEY);
      } catch {}
    },
  };

  let accessToken = null;
  let currentUser = null;
  let refreshing = null;
  const api = { ApiError, onSignedOut: () => {}, onTwoFactorRequired: () => {} };

  async function raw(path, { method = "GET", body, token } = {}) {
    let res;
    try {
      res = await fetch(BASE + path, {
        method,
        headers: {
          ...(body ? { "Content-Type": "application/json" } : {}),
          ...(token ? { Authorization: "Bearer " + token } : {}),
        },
        body: body ? JSON.stringify(body) : undefined,
      });
    } catch {
      throw new ApiError(0, "network", "Can't reach the Renh API. Check your connection and that the server is running.");
    }
    if (res.status === 204) return null;
    let json = null;
    try {
      json = await res.json();
    } catch {}
    if (!res.ok) {
      const e = json && json.error;
      throw new ApiError(res.status, (e && e.code) || "error", (e && e.message) || `Request failed (${res.status})`, e && e.details);
    }
    return json;
  }

  function endSession() {
    accessToken = null;
    currentUser = null;
    store.clear();
  }

  function accept(session) {
    if (!session.user || session.user.role !== "admin") {
      // A tenant or landlord account must never get an admin session. Revoke what was just issued.
      raw("/auth/logout", { method: "POST", body: { refreshToken: session.refreshToken } }).catch(() => {});
      throw new ApiError(403, "forbidden", "This account does not have admin access.");
    }
    accessToken = session.accessToken;
    currentUser = session.user;
    store.set(session.refreshToken);
    return session.user;
  }

  // One refresh at a time, even if several requests hit an expired token together.
  function refresh() {
    if (refreshing) return refreshing;
    const token = store.get();
    if (!token) return Promise.reject(new ApiError(401, "unauthorized", "Sign in to continue"));
    refreshing = raw("/auth/refresh", { method: "POST", body: { refreshToken: token } })
      .then(accept)
      .catch((e) => {
        // Only a definite "no" ends the session; a network blip should not sign anyone out.
        if (e.status && [400, 401, 403].includes(e.status)) {
          endSession();
          api.onSignedOut(e.code === "suspended" ? "This account has been suspended." : undefined);
        }
        throw e;
      })
      .finally(() => {
        refreshing = null;
      });
    return refreshing;
  }

  /** Returns {user}, or {twoFactor: true, challengeToken} when a code is needed next. */
  api.login = async (email, password) => {
    const res = await raw("/auth/login", { method: "POST", body: { email, password } });
    if (res.twoFactorRequired) return { twoFactor: true, challengeToken: res.challengeToken };
    return { user: accept(res) };
  };
  api.verifyTwoFactor = async (challengeToken, code) =>
    accept(await raw("/auth/2fa", { method: "POST", body: { challengeToken, code } }));

  // Changing the password signs out every other device; this tab gets the fresh session.
  api.changePassword = async (currentPassword, newPassword) => {
    if (!accessToken) await refresh();
    accept(await raw("/me/password", { method: "POST", body: { currentPassword, newPassword }, token: accessToken }));
    return currentUser;
  };

  /** Resumes a session from this tab's refresh token. Returns the user, or null. */
  api.restore = async () => {
    if (!store.get()) return null;
    try {
      return await refresh();
    } catch {
      return null;
    }
  };

  api.logout = async () => {
    const token = store.get();
    endSession();
    if (token) await raw("/auth/logout", { method: "POST", body: { refreshToken: token } }).catch(() => {});
  };

  api.request = async (path, opts = {}) => {
    if (!accessToken) await refresh();
    try {
      return await raw(path, { ...opts, token: accessToken });
    } catch (e) {
      if (e.code === "suspended") {
        endSession();
        api.onSignedOut("This account has been suspended.");
        throw e;
      }
      if (e.code === "two_factor_required") api.onTwoFactorRequired();
      if (e.status !== 401) throw e;
      await refresh(); // expired access token: get a new one and retry once
      return raw(path, { ...opts, token: accessToken });
    }
  };
  api.get = (path) => api.request(path);
  api.put = (path, body) => api.request(path, { method: "PUT", body });
  api.del = (path) => api.request(path, { method: "DELETE" });
  api.post = (path, body) => api.request(path, { method: "POST", body });
  api.patch = (path, body) => api.request(path, { method: "PATCH", body });
  api.user = () => currentUser;
  api.setUser = (u) => (currentUser = u);

  window.RenhApi = api;
})();
