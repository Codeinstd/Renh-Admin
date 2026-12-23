const icons = {
  overview:
    '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="5" rx="1.5"/><rect x="14" y="12" width="7" height="9" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/>',
  landlords: '<path d="M3 21V8l9-5 9 5v13"/><path d="M9 21v-7h6v7M3 10h18"/>',
  tenants:
    '<path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M10 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM20 8v6M23 11h-6"/>',
  listings: '<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z"/>',
  applications: '<path d="M8 3h8l4 4v14H4V3z"/><path d="M8 12h8M8 16h8M15 3v5h5"/>',
  payments: '<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20M7 15h3"/>',
  agreements:
    '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h8"/>',
  teams:
    '<path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M10 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM20 8v6M23 11h-6"/>',
  roles: '<path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z"/><path d="m9 12 2 2 4-4"/>',
  settings:
    '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .34 1.88l.06.06-1.7 2.94-.08-.03a1.7 1.7 0 0 0-1.81.38l-.06.06h-3.4l-.02-.08a1.7 1.7 0 0 0-1.27-1.3l-.08-.02-1.7-2.94.06-.06A1.7 1.7 0 0 0 10.08 14l-.08-.02v-3.4l.08-.02a1.7 1.7 0 0 0 1.3-1.27l.02-.08 2.94-1.7.06.06a1.7 1.7 0 0 0 1.88.34l.06-.03 2.94 1.7-.03.08a1.7 1.7 0 0 0 .38 1.81l.06.06v3.4z"/>',
  bell: '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
  filter: '<path d="M4 5h16M7 12h10m-7 7h4"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>',
  menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
  home: '<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z"/>',
  users:
    '<path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M10 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM20 8v6M23 11h-6"/>',
  house: '<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
  audit:
    '<path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2"/><rect x="9" y="3" width="6" height="4" rx="1"/><path d="m9 14 2 2 4-4"/>',
  arrow: '<path d="M5 12h14m-7-7 7 7-7 7"/>',
};
const icon = (name) =>
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name] || icons.overview}</svg>`;
const api = window.RenhApi;
const PAGE_SIZE = 10;

// ---------- helpers ----------
const esc = (s) =>
  String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const naira = (n) => "₦" + Number(n).toLocaleString("en-NG");
const dateFmt = (iso) => new Date(iso).toLocaleDateString("en-US", { month: "short", day: "2-digit", year: "numeric" });
const dateTimeFmt = (iso) =>
  new Date(iso).toLocaleString("en-US", { month: "short", day: "2-digit", year: "numeric", hour: "numeric", minute: "2-digit" });
const cap = (s) => (s ? s[0].toUpperCase() + s.slice(1) : "");
const initials = (n) => String(n || "?").trim().split(/\s+/).map((x) => x[0]).slice(0, 2).join("").toUpperCase();
const firstName = (n) => String(n || "").trim().split(/\s+/)[0];
const plural = (n, word) => `${n} ${word}${n === 1 ? "" : "s"}`;
const qs = (o) =>
  Object.entries(o).filter(([, v]) => v !== undefined && v !== "").map(([k, v]) => `${k}=${encodeURIComponent(v)}`).join("&");
function ago(iso) {
  if (!iso) return "Never";
  const s = (Date.now() - new Date(iso).getTime()) / 1000;
  if (s < 60) return "Just now";
  if (s < 3600) return `${Math.floor(s / 60)} min ago`;
  if (s < 86400) return `${Math.floor(s / 3600)} hr${Math.floor(s / 3600) > 1 ? "s" : ""} ago`;
  if (s < 172800) return "Yesterday";
  return dateFmt(iso);
}
function apiMessage(e) {
  const first = Array.isArray(e.details) && e.details[0]?.message;
  return first || e.message;
}
const hasPerm = (...p) => !p.length || p.some((x) => user?.permissions?.includes(x));
const humanize = (action) => cap(String(action).replace(/[._]/g, " ").replace(/\b2fa\b/, "two-step sign-in"));
const safeUrl = (u) => /^https?:\/\//i.test(u);

const VERIFICATION = { unverified: "Unverified", pending: "Pending", verified: "Verified", rejected: "Rejected" };
const LISTING_STATUS = { draft: "Draft", review: "Review", available: "Approved", let: "Let", taken_down: "Taken down" };

function statusClass(s) {
  const map = {
    active: "active", approved: "approved", paid: "paid", verified: "verified", let: "active",
    pending: "pending", review: "pending",
    rejected: "rejected", overdue: "overdue", failed: "rejected", terminated: "rejected",
    inactive: "inactive", suspended: "inactive", "taken down": "inactive", unverified: "inactive", draft: "inactive",
    ended: "inactive", withdrawn: "inactive",
  };
  return map[String(s).toLowerCase()] || "active";
}
const pill = (label) => `<span class="status ${statusClass(label)}">${esc(label)}</span>`;

// ---------- screens ----------
// Each screen says where its data comes from, who may see it, how a record becomes a table row,
// and what can be done to a record. Rows are arrays (what the table shows) with the API record on
// row.raw and its id on row.id.
const mk = (r, raw) => Object.assign(r, { id: raw.id, raw });
const F = (label, params) => ({ label, params });
const USER_FILTERS = [
  F("All", {}), F("Active", { status: "active" }), F("Suspended", { status: "suspended" }),
  F("Verified", { verification: "verified" }), F("Pending", { verification: "pending" }),
  F("Unverified", { verification: "unverified" }), F("Rejected", { verification: "rejected" }),
];
const userActions = [
  { key: "verify", label: "Approve identity", cls: "primary", perm: ["users.manage"], show: (u) => u.verificationStatus !== "verified",
    call: (u) => api.post(`/admin/users/${u.id}/verification`, { decision: "verify" }), field: "user", done: "Identity approved." },
  { key: "reject", label: "Reject identity", cls: "secondary", perm: ["users.manage"], show: (u) => u.verificationStatus !== "rejected",
    call: (u) => api.post(`/admin/users/${u.id}/verification`, { decision: "reject" }), field: "user", done: "Identity rejected." },
  { key: "suspend", label: "Suspend account", cls: "secondary danger", perm: ["users.manage"], show: (u) => u.status === "active",
    confirm: ["Suspend account", "They will be signed out and will not be able to sign in until you reactivate the account.", "Suspend"],
    call: (u) => api.post(`/admin/users/${u.id}/suspend`), field: "user", done: "Account suspended." },
  { key: "reactivate", label: "Reactivate account", cls: "primary", perm: ["users.manage"], show: (u) => u.status !== "active",
    call: (u) => api.post(`/admin/users/${u.id}/reactivate`), field: "user", done: "Account reactivated." },
];
const userRow = (u) =>
  mk([u.fullName, u.email, u.role === "landlord" ? String(u.listingCount ?? 0) : u.phone || "—",
      VERIFICATION[u.verificationStatus] || u.verificationStatus, dateFmt(u.createdAt), cap(u.status)], u);

const SECTIONS = {
  Landlords: {
    perm: ["users.view", "users.manage"], path: "/admin/users", base: { role: "landlord" }, icon: "landlords", singular: "Landlord",
    desc: "Manage property owners and their portfolios.",
    columns: ["LANDLORD", "LISTINGS", "VERIFICATION", "JOINED", "STATUS"], visible: [0, 2, 3, 4, 5],
    sub: (r) => r[1], filters: USER_FILTERS, map: userRow, actions: userActions,
    buttons: [{ label: "Export", action: "Export" }],
  },
  Tenants: {
    perm: ["users.view", "users.manage"], path: "/admin/users", base: { role: "tenant" }, icon: "tenants", singular: "Tenant",
    desc: "Review tenant profiles and identity checks.",
    columns: ["TENANT", "PHONE", "VERIFICATION", "JOINED", "STATUS"], visible: [0, 2, 3, 4, 5],
    sub: (r) => r[1], filters: USER_FILTERS, map: userRow, actions: userActions,
    buttons: [{ label: "Export", action: "Export" }],
  },
  Listings: {
    perm: ["listings.review"], path: "/admin/listings", icon: "listings", singular: "Listing",
    desc: "Review submitted properties and keep inventory up to date.",
    columns: ["PROPERTY", "LANDLORD", "TYPE", "LOCATION", "RENT / YEAR", "STATUS"],
    sub: (r) => "Managed by " + r[1],
    filters: [F("All", {}), F("Review", { status: "review" }), F("Approved", { status: "available" }), F("Let", { status: "let" }),
              F("Draft", { status: "draft" }), F("Taken down", { status: "taken_down" })],
    map: (l) => mk([l.title, l.landlordName, `${l.bedrooms} bed ${l.propertyType}`, l.area, naira(l.priceAnnual), LISTING_STATUS[l.status] || l.status], l),
    actions: [
      { key: "approve", label: "Approve listing", cls: "primary", perm: ["listings.review"], show: (l) => l.status === "review",
        call: (l) => api.post(`/admin/listings/${l.id}/approve`), field: "listing", done: "Listing is live." },
      { key: "restore", label: "Restore listing", cls: "primary", perm: ["listings.review"], show: (l) => l.status === "taken_down",
        call: (l) => api.post(`/admin/listings/${l.id}/approve`), field: "listing", done: "Listing restored." },
      { key: "take-down", label: "Take down", cls: "secondary danger", perm: ["listings.review"], show: (l) => ["review", "available", "let"].includes(l.status),
        confirm: ["Take down listing", "The listing will disappear from search and the landlord will not be able to edit it.", "Take down"],
        call: (l) => api.post(`/admin/listings/${l.id}/take-down`), field: "listing", done: "Listing taken down." },
    ],
    buttons: [{ label: "Export", action: "Export" }],
  },
  Applications: {
    perm: ["applications.review"], path: "/admin/applications", icon: "applications", singular: "Application",
    desc: "Review new tenant applications.",
    columns: ["APPLICANT", "PROPERTY", "SUBMITTED", "DOCUMENTS", "STATUS"], sub: (r) => r.raw.tenantEmail,
    filters: [F("All", {}), F("Review", { status: "review" }), F("Approved", { status: "approved" }), F("Rejected", { status: "rejected" }), F("Withdrawn", { status: "withdrawn" })],
    map: (a) => mk([a.tenantName, a.listingTitle, ago(a.createdAt), plural(a.documents.length, "document"), cap(a.status)], a),
    actions: [
      { key: "approve", label: "Approve application", cls: "primary", perm: ["applications.review"], show: (a) => a.status === "review",
        call: (a) => api.post(`/admin/applications/${a.id}/approve`), field: "application", done: "Application approved." },
      { key: "reject", label: "Reject", cls: "secondary danger", perm: ["applications.review"], show: (a) => a.status === "review",
        confirm: ["Reject application", "The tenant's application for this home will be closed.", "Reject"],
        call: (a) => api.post(`/admin/applications/${a.id}/reject`), field: "application", done: "Application rejected." },
    ],
    buttons: [{ label: "Export", action: "Export" }],
  },
  Payments: {
    perm: ["payments.view", "payments.manage"], path: "/admin/payments", icon: "payments", singular: "Payment", plainFirst: true,
    desc: "Track rent collections and reconcile payments.",
    columns: ["REFERENCE", "TENANT", "PROPERTY", "AMOUNT", "DUE", "STATUS"],
    filters: [F("All", {}), F("Pending", { status: "pending" }), F("Paid", { status: "paid" }), F("Overdue", { status: "overdue" }), F("Failed", { status: "failed" })],
    map: (p) => mk([p.reference, p.tenantName, p.listingTitle, naira(p.amount), dateFmt(p.dueDate), cap(p.status)], p),
    actions: [
      { key: "mark-paid", label: "Mark as paid", cls: "primary", perm: ["payments.manage"], show: (p) => p.status !== "paid",
        open: (row, run) => paymentPaidDialog(run), call: (p, x) => api.post(`/admin/payments/${p.id}/mark-paid`, x), field: "payment", done: "Payment marked as paid." },
      { key: "mark-failed", label: "Mark as failed", cls: "secondary danger", perm: ["payments.manage"], show: (p) => ["pending", "overdue"].includes(p.status),
        confirm: ["Mark as failed", "Use this when a transfer was rejected or never arrived. You can mark it as paid later.", "Mark as failed"],
        call: (p) => api.post(`/admin/payments/${p.id}/mark-failed`), field: "payment", done: "Payment marked as failed." },
    ],
    buttons: [{ label: "Export", action: "Export" }, { label: "Record payment", action: "Record payment", perm: ["payments.manage"] }],
  },
  Agreements: {
    perm: ["agreements.manage"], path: "/admin/agreements", icon: "agreements", singular: "Agreement", plainFirst: true,
    desc: "Manage lease documents and their status.",
    columns: ["AGREEMENT", "TENANT", "PROPERTY", "START DATE", "END DATE", "STATUS"],
    filters: [F("All", {}), F("Pending", { status: "pending" }), F("Active", { status: "active" }), F("Ended", { status: "ended" }), F("Terminated", { status: "terminated" })],
    map: (g) => mk([g.code, g.tenantName, g.listingTitle, dateFmt(g.startDate + "T12:00:00"), dateFmt(g.endDate + "T12:00:00"), cap(g.status)], g),
    actions: [
      { key: "activate", label: "Activate", cls: "primary", perm: ["agreements.manage"], show: (g) => g.status === "pending",
        confirm: ["Activate agreement", "The home will be marked as let and removed from search.", "Activate"],
        call: (g) => api.post(`/admin/agreements/${g.id}/activate`), field: "agreement", done: "Agreement is active." },
      { key: "end", label: "End agreement", cls: "secondary", perm: ["agreements.manage"], show: (g) => g.status === "active",
        confirm: ["End agreement", "The tenancy ran its course. The home goes back on the market.", "End agreement"],
        call: (g) => api.post(`/admin/agreements/${g.id}/end`), field: "agreement", done: "Agreement ended." },
      { key: "terminate", label: "Terminate", cls: "secondary danger", perm: ["agreements.manage"], show: (g) => ["pending", "active"].includes(g.status),
        confirm: ["Terminate agreement", "Use this when the tenancy stops early. The home goes back on the market.", "Terminate"],
        call: (g) => api.post(`/admin/agreements/${g.id}/terminate`), field: "agreement", done: "Agreement terminated." },
    ],
    buttons: [{ label: "Export", action: "Export" }, { label: "Create agreement", action: "Create agreement", perm: ["agreements.manage"] }],
  },
  Teams: {
    perm: ["team.manage"], path: "/admin/team", icon: "teams", singular: "Team member",
    desc: "Manage your team and their access to Renh.",
    columns: ["TEAM MEMBER", "ROLE", "LAST SIGN-IN", "JOINED", "STATUS"], sub: (r) => r[1] && r.raw.email,
    filters: [F("All", {}), F("Active", { status: "active" }), F("Suspended", { status: "suspended" })],
    map: (m) => mk([m.fullName, m.roleName || "No role", ago(m.lastSignIn), dateFmt(m.createdAt), cap(m.status)], m),
    actions: [
      { key: "change-role", label: "Change role", cls: "secondary", perm: ["team.manage"], show: (m) => m.id !== user.id,
        open: (row, run) => changeRoleDialog(row.raw, run), call: (m, x) => api.patch(`/admin/team/${m.id}`, x), field: "member", done: "Role updated." },
      { key: "suspend", label: "Suspend", cls: "secondary danger", perm: ["team.manage"], show: (m) => m.id !== user.id && m.status === "active",
        confirm: ["Suspend team member", "They will be signed out and lose access until you reactivate them.", "Suspend"],
        call: (m) => api.post(`/admin/team/${m.id}/suspend`), field: "member", done: "Team member suspended." },
      { key: "reactivate", label: "Reactivate", cls: "primary", perm: ["team.manage"], show: (m) => m.id !== user.id && m.status !== "active",
        call: (m) => api.post(`/admin/team/${m.id}/reactivate`), field: "member", done: "Team member reactivated." },
    ],
    buttons: [{ label: "Invite member", action: "Invite member", perm: ["team.manage"] }],
  },
  Roles: {
    perm: ["team.manage", "roles.manage"], path: "/admin/roles", icon: "roles", singular: "Role", plainFirst: true, noSearchPaging: false,
    desc: "Set permissions for each role in your workspace.",
    columns: ["ROLE", "MEMBERS", "PERMISSIONS", "LAST UPDATED"],
    map: (r) => mk([r.name, plural(r.memberCount, "member"), r.isSuper ? "All permissions" : plural(r.permissions.length, "permission"), dateFmt(r.updatedAt)], r),
    actions: [
      { key: "edit", label: "Edit role", cls: "primary", perm: ["roles.manage"], show: (r) => !r.isSuper,
        open: (row, run) => roleDialog(row.raw, run), call: (r, x) => api.patch(`/admin/roles/${r.id}`, x), field: "role", done: "Role updated." },
      { key: "delete", label: "Delete role", cls: "secondary danger", perm: ["roles.manage"], show: (r) => !r.isSystem && r.memberCount === 0,
        confirm: ["Delete role", "This cannot be undone.", "Delete"], call: (r) => api.del(`/admin/roles/${r.id}`), field: null, done: "Role deleted.", leaves: true },
    ],
    buttons: [{ label: "Create role", action: "Create role", perm: ["roles.manage"] }],
  },
  "Audit log": {
    perm: ["audit.view"], path: "/admin/audit", icon: "audit", singular: "Entry", plainFirst: true, readOnly: true,
    desc: "Who changed what, newest first.", columns: ["WHEN", "WHO", "ACTION", "ABOUT"],
    map: (e) => mk([dateTimeFmt(e.createdAt), e.actorName, humanize(e.action), e.meta?.title || e.meta?.name || e.meta?.reference || e.meta?.code || e.meta?.tenant || cap(e.targetType || "")], e),
    buttons: [{ label: "Export", action: "Export" }],
  },
};
const isTable = (s) => Boolean(SECTIONS[s]);
const sections = ["Overview", "Landlords", "Tenants", "Listings", "Applications", "Payments", "Agreements", "Teams", "Roles", "Audit log", "Settings"];
const navIcon = (s) => (SECTIONS[s] ? SECTIONS[s].icon : s === "Overview" ? "overview" : "settings");
const visibleSections = () => sections.filter((s) => !SECTIONS[s] || hasPerm(...SECTIONS[s].perm));

// ---------- state ----------
const app = document.getElementById("app");
let user = null;
let current = "Overview";
let query = "";
let currentPage = 1;
let activeFilter = "All";
let settingsTab = "Profile";
let detailRecord = null; // { section, row }
let busy = false;
let toastTimer;
let overview = null;
let overviewError = null;
let overviewYear = new Date().getFullYear();
let needs2fa = false;
let searchTimer;
const rows = {};
const totals = {};
const loading = {};
const loadError = {};
const seq = {};

// ---------- loading ----------
const filterParams = (def) => (def.filters || []).find((f) => f.label === activeFilter)?.params || {};
const pageUrl = (def, extra) => `${def.path}?${qs({ ...def.base, ...filterParams(def), q: query.trim() || undefined, ...extra })}`;

async function load(section) {
  const def = SECTIONS[section];
  if (!def) return;
  const id = (seq[section] = (seq[section] || 0) + 1);
  loading[section] = true;
  loadError[section] = null;
  document.querySelector(".table-panel")?.classList.add("is-loading");
  try {
    const res = await api.get(pageUrl(def, { limit: PAGE_SIZE, offset: (currentPage - 1) * PAGE_SIZE }));
    if (id !== seq[section]) return;
    totals[section] = res.total;
    rows[section] = res.items.map(def.map);
    const pages = Math.max(1, Math.ceil(res.total / PAGE_SIZE));
    if (currentPage > pages) {
      currentPage = pages;
      loading[section] = false;
      return load(section);
    }
  } catch (e) {
    if (id !== seq[section] || !user) return;
    loadError[section] = apiMessage(e);
  }
  if (id !== seq[section]) return;
  loading[section] = false;
  if (current === section && user && !detailRecord) render();
}

const can2 = (...p) => hasPerm(...p);
async function loadOverview() {
  loading.Overview = true;
  overviewError = null;
  if (current === "Overview") render();
  const ok = (r) => (r.status === "fulfilled" ? r.value : null);
  try {
    const [stats, pending, recent, listings, inReview, apps] = (
      await Promise.allSettled([
        api.get(`/admin/stats?year=${overviewYear}`),
        can2("users.manage") ? api.get("/admin/users?verification=pending&limit=5") : null,
        can2("users.view", "users.manage") ? api.get("/admin/users?limit=5") : null,
        can2("listings.review") ? api.get("/admin/listings?limit=5") : null,
        can2("listings.review") ? api.get("/admin/listings?status=review&limit=5") : null,
        can2("applications.review") ? api.get("/admin/applications?status=review&limit=5") : null,
      ])
    ).map(ok);
    if (!stats) throw new Error("Could not load the overview. Try again.");
    const attention = [
      ...(pending?.items || []).map((u) => ({ section: u.role === "landlord" ? "Landlords" : "Tenants", id: u.id, icon: "users", title: `Verify ${u.role} ${u.fullName}`, sub: u.email })),
      ...(inReview?.items || []).map((l) => ({ section: "Listings", id: l.id, icon: "house", title: `Review listing ${l.title}`, sub: `${l.area} · ${naira(l.priceAnnual)} / year` })),
      ...(apps?.items || []).map((a) => ({ section: "Applications", icon: "applications", title: `Application from ${a.tenantName}`, sub: a.listingTitle })),
    ];
    const activity = [
      ...(recent?.items || []).map((u) => ({ t: u.createdAt, text: `${u.fullName} joined as a ${u.role}` })),
      ...(listings?.items || []).filter((l) => l.status !== "draft").map((l) => ({ t: l.createdAt, text: `${l.landlordName} listed ${l.title} in ${l.area}` })),
    ].sort((a, b) => new Date(b.t) - new Date(a.t)).slice(0, 6).map((a) => [a.text, ago(a.t)]);
    overview = { stats, attention, activity, waiting: stats.pendingVerifications + (stats.listings.review || 0) + stats.applicationsInReview };
  } catch (e) {
    if (user) overviewError = apiMessage(e);
  } finally {
    loading.Overview = false;
  }
  if (current === "Overview" && user) render();
}

async function go(section, { filter } = {}) {
  if (needs2fa && section !== "Settings") {
    section = "Settings";
    settingsTab = "Security";
  }
  current = section;
  detailRecord = null;
  query = "";
  activeFilter = filter || "All";
  currentPage = 1;
  if (section === "Settings" && !needs2fa) settingsTab = "Profile";
  document.getElementById("sidebar")?.classList.remove("open");
  if (SECTIONS[section]) rows[section] = [];
  if (SECTIONS[section]) loading[section] = true;
  render();
  if (section === "Overview") loadOverview();
  else if (SECTIONS[section]) load(section);
  else if (section === "Settings") loadPrefs();
}
async function openRecord(item) {
  if (!item.id) return go(item.section, { filter: "Review" });
  const def = SECTIONS[item.section];
  await go(item.section);
  try {
    const res = await api.get(item.section === "Listings" ? `/admin/listings/${item.id}` : `/admin/users/${item.id}`);
    detailRecord = { section: item.section, row: def.map(res.listing || res.user) };
    render();
  } catch (e) {
    showToast(apiMessage(e), true);
  }
}

// ---------- shell ----------
function sidebar() {
  const counts = { Listings: overview?.stats.listings.review || 0, Applications: overview?.stats.applicationsInReview || 0 };
  return `<aside class="sidebar" id="sidebar"><div class="brand"><span class="brand-mark">${icon("house")}</span>renh</div><div class="nav-label">Workspace</div><nav class="nav" aria-label="Main navigation">${visibleSections().map((s) => `<button data-page="${s}" class="${current === s ? "active" : ""}" ${current === s ? 'aria-current="page"' : ""}>${icon(navIcon(s))}<span>${s}</span>${counts[s] ? `<span class="count" aria-label="${counts[s]} waiting">${counts[s]}</span>` : ""}</button>`).join("")}</nav><div class="sidebar-bottom"><div class="nav-label">Your workspace</div><div class="profile"><span class="avatar">${esc(initials(user.fullName))}</span><span><strong>${esc(user.fullName)}</strong><small>${esc(user.staffRole || "Administrator")}</small></span></div><button class="signout" data-signout>Sign out</button></div></aside>`;
}
function topbar() {
  return `<header class="topbar"><div style="display:flex;align-items:center;gap:13px"><button class="icon-button mobile-menu" id="mobileMenu" aria-label="Open navigation">${icon("menu")}</button><div class="crumb">Workspace <span style="padding:0 7px;color:#c1c9c9">/</span><strong>${current}</strong></div></div><div class="top-actions"><button class="icon-button" id="topSearch" aria-label="Search">${icon("search")}</button><button class="icon-button" id="notifications" aria-label="Notifications">${icon("bell")}${overview?.activity.length ? '<i class="notification-dot"></i>' : ""}</button><div class="top-profile"><span class="avatar">${esc(initials(user.fullName))}</span><div><strong>${esc(user.fullName)}</strong><small>${esc(user.staffRole || "Administrator")}</small></div></div></div></header>`;
}
function pageHeader(title, desc, buttons = []) {
  const eyebrow = current === "Overview" ? new Date().toLocaleDateString("en-US", { weekday: "long", year: "numeric", month: "long", day: "numeric" }) : "Workspace · " + current;
  const btns = buttons.filter((b) => hasPerm(...(b.perm || []))).map((b, i, all) => {
    const exportBtn = b.action === "Export";
    return `<button class="${exportBtn ? "secondary" : "primary"}" data-action="${b.action}">${exportBtn ? icon("download") : icon("plus")}${b.label}</button>`;
  }).join("");
  return `<div class="page-head"><div><div class="eyebrow">${esc(eyebrow)}</div><h1>${esc(title)}</h1><p>${esc(desc)}</p></div>${btns ? `<div class="head-actions">${btns}</div>` : ""}</div>`;
}
const errorBlock = (message, attr) => `<div class="banner error" role="alert"><span>${esc(message)}</span></div><button class="secondary retry" ${attr}>Try again</button>`;

// ---------- overview ----------
function niceMax(max) {
  if (max <= 0) return 4_000_000;
  const step = max / 4, mag = 10 ** Math.floor(Math.log10(step));
  const n = [1, 2, 2.5, 5, 10].find((m) => m * mag >= step) * mag;
  return n * 4;
}
const compact = (n) => (n >= 1e9 ? `₦${n / 1e9}B` : n >= 1e6 ? `₦${+(n / 1e6).toFixed(2)}M` : n >= 1e3 ? `₦${+(n / 1e3).toFixed(1)}K` : `₦${n}`);
function chartPanel(s) {
  const months = s.rentProcessed.months;
  const top = niceMax(Math.max(...months));
  const total = months.reduce((a, b) => a + b, 0);
  const years = [0, 1, 2].map((i) => new Date().getFullYear() - i);
  const names = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  return `<article class="panel"><div class="panel-head"><div><h2>Rent processed in ${s.rentProcessed.year}</h2><p>${total ? `${naira(total)} received this year` : "No rent has been recorded this year"}</p></div><select class="select" id="chartYear" aria-label="Chart year">${years.map((y) => `<option ${y === s.rentProcessed.year ? "selected" : ""}>${y}</option>`).join("")}</select></div><div class="chart-wrap"><div class="grid-lines">${[4, 3, 2, 1, 0].map((i) => `<div class="grid-line"><span>${compact((top / 4) * i)}</span></div>`).join("")}</div><div class="bars">${months.map((v, i) => `<div class="bar-group"><div class="bar" style="height:${(v / top) * 100}%" title="${esc(naira(v))}"></div><span>${names[i]}</span></div>`).join("")}</div></div></article>`;
}
function dashboard() {
  const head = pageHeader(`Welcome back, ${firstName(user.fullName)}`, "Here’s what’s happening across Renh today.");
  if (overviewError) return head + errorBlock(overviewError, "data-retry-overview");
  if (!overview) return head + '<div class="loading-row" role="status">Loading overview…</div>';
  const s = overview.stats;
  const listingTotal = Object.values(s.listings).reduce((a, b) => a + b, 0);
  const metrics = [
    ["Landlords", s.users.landlord || 0, "registered", "landlords"],
    ["Tenants", s.users.tenant || 0, "registered", "tenants"],
    ["Houses available", s.listings.available || 0, `${listingTotal} listings in total`, "listings"],
    ["Awaiting review", s.listings.review || 0, `${s.pendingVerifications} ID checks · ${plural(s.applicationsInReview, "application")}`, "clock"],
  ];
  const attention = overview.attention.slice(0, 6);
  return `${head}<section class="stats">${metrics.map(([label, value, foot, key]) => `<article class="stat-card"><div class="stat-top"><span>${label}</span><span class="stat-icon">${icon(key)}</span></div><div class="stat-number">${value}</div><div class="stat-foot">${esc(foot)}</div></article>`).join("")}</section><section class="dashboard-grid" ${s.rentProcessed ? "" : 'style="grid-template-columns:1fr"'}>${s.rentProcessed ? chartPanel(s) : ""}<article class="panel needs"><div class="panel-head"><div><h2>Needs your attention</h2><p>Items that need a quick review</p></div><span class="waiting">${plural(overview.waiting, "item")} waiting</span></div>${attention.length ? `<ul class="attention-list">${attention.map((a, i) => `<li><span class="attention-icon">${icon(a.icon)}</span><span class="attention-copy"><strong>${esc(a.title)}</strong><small>${esc(a.sub)}</small></span><button class="tiny-action" data-open="${i}">Review</button></li>`).join("")}</ul>` : '<div class="empty-state">Nothing is waiting for review.</div>'}</article></section><article class="panel"><div class="panel-head"><div><h2>Recent activity</h2><p>Latest sign-ups and listings</p></div>${overview.activity.length ? `<button class="secondary" data-action="View activity">View all ${icon("arrow")}</button>` : ""}</div><div class="activity">${overview.activity.length ? overview.activity.map(([text, time]) => `<div class="activity-item"><span class="activity-dot"></span><p>${esc(text)}<small>${esc(time)}</small></p></div>`).join("") : '<div class="empty-state">No activity yet.</div>'}</div></article>`;
}

// ---------- tables ----------
function tablePage() {
  const def = SECTIONS[current];
  const head = pageHeader(current, def.desc, def.buttons);
  if (loadError[current]) return head + errorBlock(loadError[current], "data-retry");
  const list = rows[current] || [];
  const total = totals[current] || 0;
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const cols = def.columns;
  const vis = (r) => (def.visible ? def.visible.map((i) => r[i]) : r);
  let body;
  if (loading[current] && !list.length) body = `<tr><td colspan="${cols.length + 1}"><div class="loading-row" role="status">Loading ${current.toLowerCase()}…</div></td></tr>`;
  else if (!list.length) body = `<tr><td colspan="${cols.length + 1}"><div class="empty-state">${query || activeFilter !== "All" ? `No ${current.toLowerCase()} match your search or filter` : `No ${current.toLowerCase()} yet`}</div></td></tr>`;
  else
    body = list.map((r, i) => {
      const label = def.readOnly ? "" : `Open details for ${r[0]}`;
      return `<tr ${def.readOnly ? "" : `data-row="${i}"`}>${vis(r).map((cell, j) => {
        if (j === 0 && !def.plainFirst)
          return `<td><div class="name-cell"><span class="table-avatar">${esc(initials(r[0]))}</span><span><strong>${esc(r[0])}</strong><small>${esc(def.sub ? def.sub(r) : "")}</small></span></div></td>`;
        if (/STATUS|VERIFICATION/.test(cols[j] || "")) return `<td>${pill(cell)}</td>`;
        return `<td>${esc(cell)}</td>`;
      }).join("")}<td>${def.readOnly ? "" : `<button class="row-menu" aria-label="${esc(label)}">···</button>`}</td></tr>`;
    }).join("");
  const from = total ? (currentPage - 1) * PAGE_SIZE + 1 : 0;
  const filterBtn = def.filters ? `<button class="filter-btn" id="filterButton">${icon("filter")}Filter${activeFilter !== "All" ? ` · ${esc(activeFilter)}` : ""}</button>` : "";
  return `${head}<section class="panel table-panel ${loading[current] ? "is-loading" : ""}"><div class="table-toolbar"><div class="toolbar-title">All ${current.toLowerCase()} <span style="font-weight:400;color:#667579">(${total})</span></div><div class="table-tools"><label class="search">${icon("search")}<input id="tableSearch" value="${esc(query)}" placeholder="Search ${current.toLowerCase()}..." aria-label="Search ${current.toLowerCase()}" /></label>${filterBtn}</div></div><div class="table-scroll"><table><thead><tr>${cols.map((c) => `<th>${c}</th>`).join("")}<th><span class="sr-only">Actions</span></th></tr></thead><tbody>${body}</tbody></table></div><div class="table-foot"><span>Showing ${from}–${from ? from + list.length - 1 : 0} of ${total} ${current.toLowerCase()}</span><div class="pages"><button data-page-number="${Math.max(1, currentPage - 1)}" aria-label="Previous page" ${currentPage === 1 ? "disabled" : ""}>‹</button>${pageButtons(totalPages)}<button data-page-number="${Math.min(totalPages, currentPage + 1)}" aria-label="Next page" ${currentPage === totalPages ? "disabled" : ""}>›</button></div></div></section>`;
}
// Show at most 7 page buttons: first, last, and a window around the current page.
function pageButtons(totalPages) {
  const set = new Set([1, totalPages, currentPage - 1, currentPage, currentPage + 1].filter((n) => n >= 1 && n <= totalPages));
  const out = [];
  [...set].sort((a, b) => a - b).forEach((n, i, arr) => {
    if (i && n - arr[i - 1] > 1) out.push('<span class="page-gap" aria-hidden="true">…</span>');
    out.push(`<button data-page-number="${n}" class="${currentPage === n ? "selected" : ""}" ${currentPage === n ? 'aria-current="page"' : ""}>${n}</button>`);
  });
  return out.join("");
}

// ---------- detail views ----------
const field = (label, valueHtml) => `<div><small>${esc(label)}</small><strong>${valueHtml}</strong></div>`;
const link = (u) => (safeUrl(u) ? `<a href="${esc(u)}" target="_blank" rel="noopener noreferrer">${esc(u.replace(/^https?:\/\//, "").slice(0, 48))}</a>` : esc(u));

function detailContent(section, row) {
  const x = row.raw;
  if (section === "Landlords" || section === "Tenants")
    return `<section class="detail-card tenant-detail-card"><div class="detail-person"><span class="detail-avatar">${esc(initials(x.fullName))}</span><div><h2>${esc(x.fullName)}</h2><span class="detail-code">${x.role === "landlord" ? "LL" : "TN"}-${esc(x.id.slice(0, 6).toUpperCase())}</span></div></div><div class="detail-fields">${field("Name", esc(x.fullName))}${field("Email", esc(x.email))}${field("Phone", esc(x.phone || "Not provided"))}${field("Role", esc(cap(x.role)))}${x.role === "landlord" ? field("Listings", esc(x.listingCount ?? 0)) : ""}${field("Identity", pill(VERIFICATION[x.verificationStatus] || x.verificationStatus))}${field("Account", pill(cap(x.status)))}${field("Joined", esc(dateFmt(x.createdAt)))}</div></section>`;
  if (section === "Listings") {
    const photos = (x.photos || []).filter(safeUrl);
    return `<section class="detail-card listing-detail-card"><div class="listing-images"><div class="listing-images-head">Images <span>(${photos.length})</span></div><div class="image-strip">${photos.length ? photos.slice(0, 6).map((p) => `<div class="image-placeholder"><img src="${esc(p)}" alt="" loading="lazy" referrerpolicy="no-referrer" /></div>`).join("") : '<div class="image-placeholder"><span>⌂</span></div>'}</div></div><div class="detail-fields listing-fields">${field("House name", esc(x.title))}${field("House code", "LS-" + esc(x.id.slice(0, 6).toUpperCase()))}${field("Area", esc(x.area))}${field("Address", esc(x.address))}${field("Landlord", esc(x.landlordName))}${field("Type", esc(`${cap(x.propertyType)} · ${x.rentalType === "short_term" ? "short let" : "long term"}`))}${field("Beds / baths", esc(`${x.bedrooms} / ${x.bathrooms}`))}${field("Annual rent", esc(naira(x.priceAnnual)))}${field("Service charge", esc(naira(x.serviceCharge)))}${field("Caution fee", esc(naira(x.cautionFee)))}${field("Status", pill(LISTING_STATUS[x.status] || x.status))}${field("Listed", esc(dateFmt(x.createdAt)))}</div>${x.description ? `<p class="detail-desc">${esc(x.description)}</p>` : ""}</section>`;
  }
  if (section === "Applications")
    return `<section class="detail-card"><div class="detail-fields">${field("Applicant", esc(x.tenantName))}${field("Email", esc(x.tenantEmail))}${field("Property", esc(x.listingTitle))}${field("Area", esc(x.area))}${field("Landlord", esc(x.landlordName))}${field("Status", pill(cap(x.status)))}${field("Submitted", esc(dateTimeFmt(x.createdAt)))}${field("Decided", esc(x.decidedAt ? dateTimeFmt(x.decidedAt) : "Not yet"))}${field("Documents", x.documents.length ? x.documents.map(link).join("<br>") : "None")}</div>${x.message ? `<p class="detail-desc">${esc(x.message)}</p>` : ""}</section>`;
  if (section === "Payments")
    return `<section class="detail-card"><div class="detail-fields">${field("Reference", esc(x.reference))}${field("Tenant", esc(x.tenantName))}${field("Property", esc(x.listingTitle))}${field("Agreement", esc(x.agreementCode || "None"))}${field("Amount", esc(naira(x.amount)))}${field("Due", esc(dateFmt(x.dueDate + "T12:00:00")))}${field("Status", pill(cap(x.status)))}${field("Paid", esc(x.paidAt ? dateTimeFmt(x.paidAt) : "Not yet"))}${field("Method", esc(x.provider || "—"))}${field("Provider reference", esc(x.providerRef || "—"))}</div></section>`;
  if (section === "Agreements")
    return `<section class="detail-card"><div class="detail-fields">${field("Agreement", esc(x.code))}${field("Tenant", esc(x.tenantName))}${field("Landlord", esc(x.landlordName))}${field("Property", esc(x.listingTitle))}${field("Starts", esc(dateFmt(x.startDate + "T12:00:00")))}${field("Ends", esc(dateFmt(x.endDate + "T12:00:00")))}${field("Annual rent", esc(naira(x.annualRent)))}${field("Status", pill(cap(x.status)))}</div></section>`;
  if (section === "Teams")
    return `<section class="detail-card tenant-detail-card"><div class="detail-person"><span class="detail-avatar">${esc(initials(x.fullName))}</span><div><h2>${esc(x.fullName)}</h2><span class="detail-code">${esc(x.roleName || "No role")}</span></div></div><div class="detail-fields">${field("Email", esc(x.email))}${field("Role", esc(x.roleName || "No role"))}${field("Account", pill(cap(x.status)))}${field("Two-step sign-in", x.twoFactorEnabled ? "On" : "Off")}${field("Last sign-in", esc(x.lastSignIn ? dateTimeFmt(x.lastSignIn) : "Never"))}${field("Joined", esc(dateFmt(x.createdAt)))}</div></section>`;
  if (section === "Roles")
    return `<section class="detail-card"><div class="detail-fields">${field("Role", esc(x.name))}${field("Type", x.isSuper ? "Built-in · full access" : x.isSystem ? "Built-in" : "Custom")}${field("Members", esc(x.memberCount))}${field("Updated", esc(dateFmt(x.updatedAt)))}</div><h3 class="perm-title">Permissions</h3><ul class="perm-list">${(permissionCatalog || []).filter((p) => x.permissions.includes(p.key)).map((p) => `<li>${esc(p.label)}</li>`).join("") || "<li>No permissions</li>"}</ul></section>`;
  return "";
}
function detailPage() {
  const { section, row } = detailRecord;
  const def = SECTIONS[section];
  const btns = (def.actions || []).filter((a) => hasPerm(...a.perm) && a.show(row.raw))
    .map((a) => `<button class="${a.cls}" data-detail-action="${a.key}" ${busy ? "disabled" : ""}>${esc(a.label)}</button>`).join("");
  return `<div class="detail-view"><div class="detail-view-toolbar"><button class="detail-back" data-detail-back>${icon("arrow")}<span>Back to ${section.toLowerCase()}</span></button><div class="detail-actions">${btns || '<span class="detail-no-actions">No actions for this record</span>'}</div></div>${detailContent(section, row)}</div>`;
}

// Runs an action and refreshes the open record from the API's reply. Throws on failure.
async function execute(a, extra) {
  const { section, row } = detailRecord;
  busy = true;
  render();
  try {
    const res = await a.call(row.raw, extra);
    if (a.leaves) detailRecord = null;
    else if (a.field && res?.[a.field]) detailRecord = { section, row: SECTIONS[section].map(res[a.field]) };
    showToast(a.done);
    if (overview) loadOverview();
    load(section);
  } finally {
    busy = false;
    render();
  }
}
function triggerAction(key) {
  if (busy || !detailRecord) return;
  const a = SECTIONS[detailRecord.section].actions.find((x) => x.key === key);
  if (!a) return;
  const direct = async () => {
    try { await execute(a); } catch (e) { showToast(apiMessage(e), true); }
  };
  if (a.open) a.open(detailRecord.row, (extra) => execute(a, extra));
  else if (a.confirm) dialog(a.confirm[0], `<p>${esc(a.confirm[1])}</p>`, a.confirm[2], async () => { await execute(a); closeDialog(); });
  else direct();
}

// ---------- dialogs and toasts ----------
let lastFocus = null;
function onDialogKey(e) {
  const host = document.querySelector(".dialog-backdrop");
  if (!host) return;
  if (e.key === "Escape") return closeDialog();
  if (e.key !== "Tab") return;
  const f = [...host.querySelectorAll("button,input,select,textarea,a[href]")].filter((x) => !x.disabled);
  if (!f.length) return;
  const first = f[0], last = f[f.length - 1];
  if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
  else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
}
function closeDialog() {
  document.querySelector(".dialog-backdrop")?.remove();
  document.removeEventListener("keydown", onDialogKey);
  lastFocus?.focus?.();
  lastFocus = null;
}
// A submit handler that throws shows its message inside the dialog and leaves it open.
function dialog(title, body, submitLabel, submit, { hideCancel = false } = {}) {
  closeDialog();
  lastFocus = document.activeElement;
  const host = document.createElement("div");
  host.className = "dialog-backdrop";
  host.innerHTML = `<section class="dialog" role="dialog" aria-modal="true" aria-labelledby="dialogTitle"><div class="dialog-head"><h2 id="dialogTitle">${esc(title)}</h2><button class="dialog-close" aria-label="Close">×</button></div><div class="dialog-body">${body}<p class="login-error dialog-error" role="alert"></p></div><div class="dialog-actions">${hideCancel ? "" : '<button class="secondary" type="button" data-cancel>Cancel</button>'}<button class="primary" type="button" data-submit>${esc(submitLabel)}</button></div></section>`;
  document.body.append(host);
  host.addEventListener("click", (e) => {
    if (e.target === host || e.target.closest("[data-cancel],.dialog-close")) closeDialog();
    const copy = e.target.closest("[data-copy]");
    if (copy) navigator.clipboard?.writeText(copy.dataset.copy).then(() => (copy.textContent = "Copied"));
  });
  document.addEventListener("keydown", onDialogKey);
  const btn = host.querySelector("[data-submit]");
  const err = host.querySelector(".dialog-error");
  btn.addEventListener("click", async () => {
    err.textContent = "";
    btn.disabled = true;
    try {
      await submit(host);
    } catch (e) {
      err.textContent = apiMessage(e);
    } finally {
      btn.disabled = false;
    }
  });
  (host.querySelector("input,select,textarea") || btn).focus();
}
function showToast(message, isError = false) {
  document.querySelector(".toast")?.remove();
  const n = document.createElement("div");
  n.className = "toast" + (isError ? " error" : "");
  n.setAttribute("role", isError ? "alert" : "status");
  n.innerHTML = `<span class="toast-check">${isError ? "!" : icon("check")}</span><span>${esc(message)}</span>`;
  document.body.append(n);
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => n.remove(), isError ? 6000 : 3200);
}
const needForm = (host, id) => {
  const f = host.querySelector(id);
  if (!f.reportValidity()) throw new Error("Fill in the highlighted fields.");
  return f.elements;
};
const optionList = (items, label, selected) => items.map((i) => `<option value="${esc(i.id)}" ${i.id === selected ? "selected" : ""}>${esc(label(i))}</option>`).join("");
const today = () => new Date().toISOString().slice(0, 10);

// ---------- forms ----------
let permissionCatalog = null;
async function ensurePermissions() {
  if (!permissionCatalog) permissionCatalog = (await api.get("/admin/permissions")).items;
}
function paymentPaidDialog(run) {
  dialog("Mark as paid", `<form id="f"><p class="detail-note" style="margin-top:0">Optional: note how the money arrived so it can be matched to a bank statement.</p><label class="form-field"><span>Method</span><input name="provider" maxlength="40" placeholder="Bank transfer, Paystack, cash…" /></label><label class="form-field"><span>Reference</span><input name="providerRef" maxlength="120" placeholder="Transfer or receipt reference" /></label></form>`, "Mark as paid", async (host) => {
    const f = host.querySelector("#f").elements;
    const extra = {};
    if (f.provider.value.trim()) extra.provider = f.provider.value.trim();
    if (f.providerRef.value.trim()) extra.providerRef = f.providerRef.value.trim();
    await run(extra);
    closeDialog();
  });
}
async function changeRoleDialog(member, run) {
  try {
    const roles = (await api.get("/admin/roles?limit=100")).items;
    dialog("Change role", `<form id="f"><label class="form-field"><span>${esc(member.fullName)}</span><select name="roleId">${optionList(roles, (r) => r.name, member.roleId)}</select></label></form>`, "Save", async (host) => {
      await run({ roleId: host.querySelector("#f").elements.roleId.value });
      closeDialog();
    });
  } catch (e) { showToast(apiMessage(e), true); }
}
async function roleDialog(role, run) {
  try {
    await ensurePermissions();
  } catch (e) { return showToast(apiMessage(e), true); }
  const has = new Set(role?.permissions || []);
  const body = `<form id="f"><label class="form-field"><span>Role name</span><input name="name" required minlength="2" maxlength="40" value="${esc(role?.name || "")}" ${role?.isSystem ? "readonly" : ""} /></label><fieldset class="perm-grid"><legend>Permissions</legend>${permissionCatalog.map((p) => `<label class="check-row"><input type="checkbox" name="perm" value="${esc(p.key)}" ${has.has(p.key) ? "checked" : ""} /><span>${esc(p.label)}<small>${esc(p.key)}</small></span></label>`).join("")}</fieldset></form>`;
  dialog(role ? "Edit role" : "Create role", body, role ? "Save changes" : "Create role", async (host) => {
    const f = host.querySelector("#f");
    if (!f.reportValidity()) throw new Error("Give the role a name.");
    const payload = { name: f.elements.name.value.trim(), permissions: [...f.querySelectorAll("[name=perm]:checked")].map((x) => x.value) };
    if (role) await run(payload);
    else {
      await api.post("/admin/roles", payload);
      showToast("Role created.");
      load("Roles");
    }
    closeDialog();
  });
}
async function createAgreementDialog() {
  try {
    const apps = (await api.get("/admin/applications?status=approved&limit=100")).items;
    const body = apps.length
      ? `<form id="f"><label class="form-field"><span>Approved application</span><select name="applicationId">${optionList(apps, (a) => `${a.tenantName} · ${a.listingTitle}`)}</select></label><label class="form-field"><span>Start date</span><input name="startDate" type="date" required value="${today()}" /></label><label class="form-field"><span>End date</span><input name="endDate" type="date" required /></label><p class="detail-note">The annual rent is taken from the listing.</p></form>`
      : '<div class="empty-state">No approved applications yet. Approve one first.</div>';
    dialog("Create agreement", body, "Create", async (host) => {
      if (!apps.length) throw new Error("Approve an application first.");
      const f = needForm(host, "#f");
      await api.post("/admin/agreements", { applicationId: f.applicationId.value, startDate: f.startDate.value, endDate: f.endDate.value });
      closeDialog();
      showToast("Agreement created.");
      load("Agreements");
    });
  } catch (e) { showToast(apiMessage(e), true); }
}
async function recordPaymentDialog() {
  try {
    const [a, b] = await Promise.all([api.get("/admin/agreements?status=active&limit=100"), api.get("/admin/agreements?status=pending&limit=100")]);
    const list = [...a.items, ...b.items];
    const body = list.length
      ? `<form id="f"><label class="form-field"><span>Agreement</span><select name="agreementId">${optionList(list, (g) => `${g.code} · ${g.tenantName} · ${naira(g.annualRent)}`)}</select></label><label class="form-field"><span>Amount (₦)</span><input name="amount" type="number" min="1" step="1" placeholder="Leave empty for the full annual rent" /></label><label class="form-field"><span>Due date</span><input name="dueDate" type="date" required value="${today()}" /></label></form>`
      : '<div class="empty-state">No open agreements. Create an agreement first.</div>';
    dialog("Record payment", body, "Record", async (host) => {
      if (!list.length) throw new Error("Create an agreement first.");
      const f = needForm(host, "#f");
      const payload = { agreementId: f.agreementId.value, dueDate: f.dueDate.value };
      if (f.amount.value) payload.amount = Number(f.amount.value);
      await api.post("/admin/payments", payload);
      closeDialog();
      showToast("Payment recorded.");
      load("Payments");
    });
  } catch (e) { showToast(apiMessage(e), true); }
}
async function inviteDialog() {
  try {
    const roles = (await api.get("/admin/roles?limit=100")).items;
    dialog("Invite team member", `<form id="f"><label class="form-field"><span>Full name</span><input name="fullName" required minlength="2" /></label><label class="form-field"><span>Work email</span><input name="email" type="email" required /></label><label class="form-field"><span>Role</span><select name="roleId">${optionList(roles, (r) => r.name)}</select></label></form>`, "Create account", async (host) => {
      const f = needForm(host, "#f");
      const res = await api.post("/admin/team", { fullName: f.fullName.value.trim(), email: f.email.value.trim(), roleId: f.roleId.value });
      load("Teams");
      dialog("Share these sign-in details", `<p>${esc(res.member.fullName)} can sign in now. This password is shown once. They should change it in Settings after signing in.</p><div class="copy-box"><div><small>Email</small><code>${esc(res.member.email)}</code></div><div><small>Temporary password</small><code>${esc(res.temporaryPassword)}</code></div></div><button class="secondary" type="button" data-copy="${esc(res.temporaryPassword)}">Copy password</button>`, "Done", () => closeDialog(), { hideCancel: true });
    });
  } catch (e) { showToast(apiMessage(e), true); }
}

// ---------- export, filter ----------
const csvCell = (c) => {
  let s = String(c ?? "");
  if (/^[=+\-@\t\r]/.test(s)) s = "'" + s; // keep spreadsheets from running a name as a formula
  return '"' + s.replace(/"/g, '""') + '"';
};
async function exportRows() {
  const def = SECTIONS[current];
  const out = [];
  let total = Infinity;
  try {
    let offset = 0;
    while (offset < total && offset < 5000) {
      const res = await api.get(pageUrl(def, { limit: 100, offset }));
      total = res.total;
      res.items.forEach((i) => out.push(def.map(i)));
      if (!res.items.length) break;
      offset += 100;
    }
  } catch (e) { return showToast(apiMessage(e), true); }
  const lines = [def.columns, ...out.map((r) => (def.visible ? def.visible.map((i) => r[i]) : r))].map((r) => r.map(csvCell).join(",")).join("\r\n");
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob(["\ufeff" + lines], { type: "text/csv;charset=utf-8" })); // BOM: Excel reads ₦ correctly
  a.download = `renh-${current.toLowerCase().replace(/\s+/g, "-")}-${today()}.csv`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  showToast(`Exported ${plural(out.length, "row")}${total > out.length ? ` of ${total}` : ""}.`);
}
function openFilter() {
  const def = SECTIONS[current];
  dialog("Filter " + current, `<label class="form-field"><span>Status</span><select id="statusFilter">${def.filters.map((f) => `<option ${f.label === activeFilter ? "selected" : ""}>${esc(f.label)}</option>`).join("")}</select></label>`, "Apply filter", (host) => {
    activeFilter = host.querySelector("#statusFilter").value;
    currentPage = 1;
    closeDialog();
    render();
    load(current);
  });
}

// ---------- settings ----------
let prefs = null;
async function loadPrefs() {
  try {
    prefs = (await api.get("/me/notification-preferences")).preferences;
  } catch {}
  if (current === "Settings" && user) render();
}
const switchRow = (key, label, description) =>
  `<div class="preference-row"><div><strong>${label}</strong><small>${description}</small></div><button class="switch ${prefs?.[key] ? "on" : ""}" data-setting-toggle="${key}" role="switch" aria-checked="${!!prefs?.[key]}" aria-label="${label}"><i></i></button></div>`;
function settingsPage() {
  const tab = (name) => `<button class="settings-tab ${settingsTab === name ? "selected" : ""}" data-settings-tab="${name}">${name}</button>`;
  const profile = `<div class="settings-grid"><section class="panel setting-card account-card"><div class="setting-card-title"><div><h2>Account details</h2><p>Your name and phone number come from your Renh account.</p></div><button class="secondary" data-action="Edit profile">Edit</button></div><div class="account-person"><div class="profile-photo">${esc(initials(user.fullName))}</div><div><h3>${esc(user.fullName)}</h3><span class="role-pill">${esc(user.staffRole || "Administrator")}</span></div></div><div class="account-contact"><div><small>Email address</small><strong>${esc(user.email)}</strong></div><div><small>Phone number</small><strong>${esc(user.phone || "Not provided")}</strong></div></div></section><section class="panel setting-card password-card"><h2>Password</h2><p>Changing it signs you out everywhere else.</p><button class="secondary outline-action" data-action="Change password">Change password</button></section><section class="panel setting-card sessions-card"><h2>This session</h2><div class="session-list"><div class="session-row"><div class="device-icon">${icon("overview")}</div><div class="session-info"><strong>This browser tab</strong><small>Signed in as ${esc(user.email)}</small></div><span class="device-pill">Active</span></div></div><button class="secondary outline-action" data-signout style="margin-top:14px">Sign out</button></section></div>`;
  const security = `<div class="settings-grid preferences-view">${needs2fa ? '<div class="banner" role="alert" style="grid-column:1/-1"><span><strong>Two-step sign-in is required.</strong> Turn it on to use the admin.</span></div>' : ""}<section class="panel setting-card"><h2>Two-step sign-in</h2><p>${user.twoFactorEnabled ? "On. You need a code from your authenticator app each time you sign in." : "Add a code from an authenticator app (Google Authenticator, Microsoft Authenticator, 1Password) to your password."}</p><p style="margin:14px 0 0">${user.twoFactorEnabled ? pill("On") : pill("Off")}</p>${user.twoFactorEnabled ? (user.twoFactorRequired ? '<p class="detail-note">Required for admin accounts, so it cannot be turned off.</p>' : '<button class="secondary danger outline-action" data-action="Turn off 2FA" style="margin-top:14px">Turn off</button>') : '<button class="primary" data-action="Turn on 2FA" style="margin-top:14px">Turn on</button>'}</section></div>`;
  const notif = `<div class="settings-grid preferences-view"><section class="panel setting-card"><h2>Operations alerts</h2><p>Choose which activity should email you.</p>${prefs ? `<div class="preferences-list">${switchRow("failedPayouts", "Failed payments", "Email me when a payment is marked as failed.")}${switchRow("newVerifications", "New verifications", "Email me when a landlord or tenant submits ID.")}${switchRow("listingsOverDay", "Listings waiting over a day", "Email me when a listing sits in review.")}${switchRow("dailySummary", "Daily summary", "One email each morning with the overview.")}</div>` : '<div class="loading-row" role="status">Loading…</div>'}</section></div>`;
  return `${pageHeader("Settings", "Manage your account and security.")}<section class="settings-shell"><div class="settings-tabs">${tab("Profile")}${tab("Security")}${tab("Notifications")}</div>${settingsTab === "Profile" ? profile : settingsTab === "Security" ? security : notif}</section>`;
}
function editProfile() {
  dialog("Edit account details", `<form id="f" novalidate><label class="form-field"><span>Name</span><input name="fullName" value="${esc(user.fullName)}" required minlength="2" maxlength="100" /></label><label class="form-field"><span>Phone number</span><input name="phone" value="${esc(user.phone || "")}" placeholder="+234 802 555 0148" /></label><p class="detail-note">Your email address can't be changed here.</p></form>`, "Save changes", async (host) => {
    const f = host.querySelector("#f").elements;
    const res = await api.patch("/me", { fullName: f.fullName.value, phone: f.phone.value.trim() || null });
    user = { ...user, ...res.user };
    api.setUser(user);
    closeDialog();
    render();
    showToast("Account details updated.");
  });
}
function changePasswordDialog() {
  dialog("Change password", `<form id="f"><label class="form-field"><span>Current password</span><input type="password" name="cur" autocomplete="current-password" required /></label><label class="form-field"><span>New password</span><input type="password" name="next" minlength="8" autocomplete="new-password" required /></label><label class="form-field"><span>Confirm new password</span><input type="password" name="confirm" minlength="8" autocomplete="new-password" required /></label></form>`, "Update password", async (host) => {
    const f = needForm(host, "#f");
    if (f.next.value !== f.confirm.value) throw new Error("The new passwords do not match.");
    const u = await api.changePassword(f.cur.value, f.next.value);
    user = { ...user, ...u };
    closeDialog();
    showToast("Password changed. Other devices were signed out.");
  });
}
async function turnOnTwoFactor() {
  let setup;
  try {
    setup = await api.post("/me/2fa/setup");
  } catch (e) { return showToast(apiMessage(e), true); }
  const spaced = setup.secret.match(/.{1,4}/g).join(" ");
  dialog("Turn on two-step sign-in", `<form id="f" novalidate><ol class="steps"><li>Open your authenticator app and add an account with <strong>Enter a setup key</strong>.</li><li>Type this key (spaces don't matter):<div class="copy-box"><div><code>${esc(spaced)}</code></div></div><a href="${esc(setup.otpauthUrl)}" class="detail-note" style="display:inline-block;margin-top:8px">On a phone? Open in your authenticator app</a></li><li>Enter the 6-digit code it shows:</li></ol><label class="form-field"><input name="code" inputmode="numeric" autocomplete="one-time-code" pattern="[0-9 ]{6,7}" maxlength="7" placeholder="123 456" required /></label></form>`, "Turn on", async (host) => {
    const f = needForm(host, "#f");
    const res = await api.post("/me/2fa/enable", { code: f.code.value });
    user = { ...user, ...res.user };
    api.setUser(user);
    closeDialog();
    showToast("Two-step sign-in is on.");
    if (needs2fa) { needs2fa = false; enter(); } else render();
  });
}
function turnOffTwoFactor() {
  dialog("Turn off two-step sign-in", `<form id="f" novalidate><label class="form-field"><span>Password</span><input type="password" name="password" autocomplete="current-password" required /></label><label class="form-field"><span>Code from your authenticator app</span><input name="code" inputmode="numeric" autocomplete="one-time-code" maxlength="7" required /></label></form>`, "Turn off", async (host) => {
    const f = needForm(host, "#f");
    const res = await api.post("/me/2fa/disable", { password: f.password.value, code: f.code.value });
    user = { ...user, ...res.user };
    api.setUser(user);
    closeDialog();
    render();
    showToast("Two-step sign-in is off.");
  });
}
const activityList = (items) => `<div class="activity">${items.map(([text, time]) => `<div class="activity-item"><span class="activity-dot"></span><p>${esc(text)}<small>${esc(time)}</small></p></div>`).join("")}</div>`;

function handleAction(action) {
  const map = {
    Export: exportRows, "View activity": () => dialog("Recent activity", activityList(overview?.activity || []), "Done", closeDialog),
    "Edit profile": editProfile, "Change password": changePasswordDialog, "Turn on 2FA": turnOnTwoFactor, "Turn off 2FA": turnOffTwoFactor,
    "Create agreement": createAgreementDialog, "Record payment": recordPaymentDialog, "Invite member": inviteDialog, "Create role": () => roleDialog(null),
  };
  map[action]?.();
}

// ---------- render and events ----------
function render() {
  if (!user) return;
  const ae = document.activeElement;
  const keep = ae?.id === "tableSearch" ? ae.selectionStart : null;
  const body = detailRecord ? detailPage() : current === "Overview" ? dashboard() : current === "Settings" ? settingsPage() : tablePage();
  app.innerHTML = `<div class="shell">${sidebar()}<main class="main">${topbar()}<div class="content" id="content">${body}</div></main></div>`;
  bind();
  if (keep !== null) {
    const i = document.getElementById("tableSearch");
    i?.focus();
    i?.setSelectionRange(keep, keep);
  }
}
function bind() {
  const on = (sel, ev, fn) => document.querySelectorAll(sel).forEach((el) => el.addEventListener(ev, (e) => fn(el, e)));
  on("[data-detail-back]", "click", () => { detailRecord = null; render(); load(current); });
  on("[data-detail-action]", "click", (b) => triggerAction(b.dataset.detailAction));
  on("[data-page]", "click", (b) => go(b.dataset.page));
  on("[data-action]", "click", (b) => handleAction(b.dataset.action));
  on("[data-open]", "click", (b) => openRecord(overview.attention.slice(0, 6)[Number(b.dataset.open)]));
  on("[data-retry]", "click", () => { loading[current] = true; render(); load(current); });
  on("[data-retry-overview]", "click", () => loadOverview());
  on("[data-signout]", "click", signOut);
  on("[data-settings-tab]", "click", (b) => { settingsTab = b.dataset.settingsTab; render(); });
  on("[data-setting-toggle]", "click", async (b) => {
    const key = b.dataset.settingToggle;
    prefs[key] = !prefs[key];
    b.classList.toggle("on", prefs[key]);
    b.setAttribute("aria-checked", String(prefs[key]));
    try {
      await api.put("/me/notification-preferences", { [key]: prefs[key] });
      showToast(`${b.getAttribute("aria-label")} ${prefs[key] ? "on" : "off"}.`);
    } catch (e) {
      prefs[key] = !prefs[key];
      render();
      showToast(apiMessage(e), true);
    }
  });
  document.getElementById("tableSearch")?.addEventListener("input", (e) => {
    query = e.target.value;
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => { currentPage = 1; load(current); }, 300);
  });
  on("[data-page-number]", "click", (b) => { currentPage = Number(b.dataset.pageNumber); load(current); render(); });
  document.getElementById("filterButton")?.addEventListener("click", openFilter);
  const openIndex = async (i) => {
    const row = rows[current]?.[i];
    if (!row) return;
    if (current === "Roles") try { await ensurePermissions(); } catch {}
    detailRecord = { section: current, row };
    render();
  };
  on("tbody tr[data-row]", "click", (tr, e) => { if (!e.target.closest("button")) openIndex(Number(tr.dataset.row)); });
  on(".row-menu", "click", (b, e) => { e.stopPropagation(); openIndex(Number(b.closest("tr").dataset.row)); });
  document.querySelectorAll(".pages button").forEach((b) => { if (b.disabled) { b.style.opacity = ".4"; b.style.cursor = "not-allowed"; } });
  document.getElementById("mobileMenu")?.addEventListener("click", () => document.getElementById("sidebar").classList.toggle("open"));
  document.getElementById("topSearch")?.addEventListener("click", async () => {
    if (!document.getElementById("tableSearch")) await go(visibleSections().find((s) => SECTIONS[s]) || "Settings");
    document.getElementById("tableSearch")?.focus();
  });
  document.getElementById("chartYear")?.addEventListener("change", (e) => { overviewYear = Number(e.target.value); loadOverview(); });
  document.getElementById("notifications")?.addEventListener("click", () =>
    dialog("Notifications", overview?.activity.length ? activityList(overview.activity.slice(0, 3)) : '<div class="empty-state">You’re all caught up.</div>', "Mark all as read", () => {
      closeDialog();
      document.querySelector(".notification-dot")?.remove();
    }));
}

// ---------- sign in / out ----------
function loginShell(inner) {
  return `<main class="login-shell"><section class="login-visual"><div class="login-brand"><span>${icon("house")}</span>renh</div><div class="login-message"><p class="login-kicker">RENH ADMIN</p><h1>Find your next home with confidence.</h1><p>One workspace to manage landlords, tenants and every property in between.</p></div><div class="login-visual-foot"><span>RENTAL MANAGEMENT, MADE SIMPLE</span><span>© ${new Date().getFullYear()} Renh</span></div></section><section class="login-content">${inner}</section></main>`;
}
function loginPage(message, email) {
  return loginShell(`<form class="login-form" id="loginForm" novalidate><div class="login-form-brand"><span>${icon("house")}</span>renh</div><p class="login-kicker">ADMIN PORTAL</p><h2>Welcome Back!</h2><p class="login-subtitle">Log in to access your workspace</p><div class="login-error" id="loginError" role="alert">${esc(message)}</div><label class="login-field"><span>Work email</span><input type="email" name="email" placeholder="name@company.com" autocomplete="username" required value="${esc(email)}" /></label><label class="login-field"><span>Password</span><div class="login-password"><input type="password" name="password" placeholder="Enter your password" autocomplete="current-password" required /><button type="button" data-password-toggle aria-label="Show password">Show</button></div></label><p class="login-help">Forgot password? Contact <a href="mailto:support@renh.ng">support@renh.ng</a></p><button class="login-submit" type="submit">Log In</button></form>`);
}
function renderLogin(message = "", email = "") {
  user = null;
  app.innerHTML = loginPage(message, email);
  const form = document.getElementById("loginForm");
  const err = document.getElementById("loginError");
  const pw = form.elements.password;
  form.elements[email ? "password" : "email"].focus();
  form.querySelector("[data-password-toggle]").addEventListener("click", (e) => {
    const show = pw.type === "password";
    pw.type = show ? "text" : "password";
    e.currentTarget.textContent = show ? "Hide" : "Show";
    e.currentTarget.setAttribute("aria-label", show ? "Hide password" : "Show password");
  });
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const btn = form.querySelector(".login-submit");
    const emailVal = form.elements.email.value.trim();
    if (!emailVal || !pw.value) { err.textContent = "Enter your email and password."; return; }
    btn.disabled = true;
    btn.textContent = "Signing in…";
    err.textContent = "";
    try {
      const res = await api.login(emailVal, pw.value);
      if (res.twoFactor) return renderTwoFactor(res.challengeToken, emailVal);
      user = res.user;
      enter();
    } catch (ex) {
      err.textContent = apiMessage(ex);
      pw.value = "";
      pw.type = "password";
      btn.disabled = false;
      btn.textContent = "Log In";
    }
  });
}
function renderTwoFactor(challengeToken, email) {
  app.innerHTML = loginShell(`<form class="login-form" id="twoForm" novalidate><div class="login-form-brand"><span>${icon("house")}</span>renh</div><p class="login-kicker">TWO-STEP SIGN-IN</p><h2>Enter your code</h2><p class="login-subtitle">Open your authenticator app and type the 6-digit code for Renh Admin.</p><div class="login-error" id="twoError" role="alert"></div><label class="login-field"><span>6-digit code</span><input name="code" inputmode="numeric" autocomplete="one-time-code" maxlength="7" placeholder="123 456" required /></label><button class="login-submit" type="submit">Verify</button><p class="login-help" style="margin-top:16px"><a href="#" id="twoBack">Back to sign in</a></p></form>`);
  const form = document.getElementById("twoForm");
  const err = document.getElementById("twoError");
  form.elements.code.focus();
  document.getElementById("twoBack").addEventListener("click", (e) => { e.preventDefault(); renderLogin("", email); });
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const btn = form.querySelector(".login-submit");
    btn.disabled = true;
    err.textContent = "";
    try {
      user = await api.verifyTwoFactor(challengeToken, form.elements.code.value.replace(/\s/g, ""));
      enter();
    } catch (ex) {
      if (ex.status === 401 && /expired/i.test(ex.message)) return renderLogin(ex.message, email);
      err.textContent = apiMessage(ex);
      form.elements.code.value = "";
      form.elements.code.focus();
      btn.disabled = false;
    }
  });
}
function enter() {
  needs2fa = Boolean(user.twoFactorRequired && !user.twoFactorEnabled);
  if (needs2fa) {
    current = "Settings";
    settingsTab = "Security";
    render();
    return;
  }
  current = "Overview";
  render();
  loadOverview();
}
async function signOut() {
  await api.logout();
  resetState();
  renderLogin();
}
function resetState() {
  // Do not leave customer records in memory after sign-out.
  Object.keys(rows).forEach((k) => delete rows[k]);
  overview = null;
  overviewError = null;
  detailRecord = null;
  prefs = null;
  permissionCatalog = null;
  needs2fa = false;
  user = null;
  query = "";
  activeFilter = "All";
  closeDialog();
}
api.onSignedOut = (message) => {
  resetState();
  renderLogin(message || "Your session has expired. Sign in again.");
};
api.onTwoFactorRequired = () => {
  if (needs2fa || !user) return;
  needs2fa = true;
  go("Settings");
};

(async function boot() {
  app.innerHTML = '<div class="boot" role="status">Loading…</div>';
  const u = await api.restore();
  if (u) { user = u; enter(); } else if (!document.getElementById("loginForm")) renderLogin();
})();
