const STORAGE_KEYS = {
  categories: "smp.categories",
  inventory: "smp.inventory",
  vendors: "smp.vendors",
  bids: "smp.bids",
  warrantyItems: "smp.warrantyItems",
  warrantyClaims: "smp.warrantyClaims",
  auditLogs: "smp.auditLogs",
  profile: "smp.profile",
  mfa: "smp.mfa",
};

export const DEFAULT_CATEGORIES = [
  { value: "Laptop", label: "Laptop", isDefault: true },
  { value: "Desktop", label: "Desktop Workstation", isDefault: true },
  { value: "Workstation", label: "Workstation", isDefault: true },
  { value: "Switches", label: "Network Switches", isDefault: true },
  { value: "Server", label: "Server", isDefault: true },
  { value: "Firewall", label: "Firewall", isDefault: true },
  { value: "Storage", label: "Storage", isDefault: true },
  { value: "Other", label: "Other", isDefault: true },
];

export const DEFAULT_INVENTORY = [
  {
    id: 1,
    name: "DDR4 8GB RAM",
    sku: "RAM-DDR4-8G",
    category: "Memory",
    price: 2800,
    stock: 12,
  },
  {
    id: 2,
    name: "512GB SSD SATA",
    sku: "SSD-512-SAT",
    category: "Storage",
    price: 4500,
    stock: 7,
  },
  {
    id: 3,
    name: "CPU Cooling Fan",
    sku: "FAN-CPU-80MM",
    category: "Cooling",
    price: 650,
    stock: 20,
  },
];

export const DEFAULT_VENDORS = [
  {
    id: 1,
    name: "Alpha Hardware Solutions",
    contact: "9898012345",
    email: "sales@alphahardware.com",
    category: "Server Parts",
    city: "Mumbai",
    scope: "All Vendors",
    products: ["Server", "Storage", "RAM"],
  },
  {
    id: 2,
    name: "Metro IT Supplies",
    contact: "9898023456",
    email: "orders@metroitsupplies.com",
    category: "Networking",
    city: "Pune",
    scope: "Specific Vendor",
    products: ["Firewall", "Switches"],
  },
  {
    id: 3,
    name: "QuickServe OEM",
    contact: "9898034567",
    email: "support@quickserveoem.com",
    category: "Warranty Service",
    city: "Bangalore",
    scope: "All Vendors",
    products: ["Laptop", "Desktop"],
  },
];

export const DEFAULT_BIDS = [
  {
    id: 1,
    title: "Laptop Batch Supply",
    product: "Laptop",
    scope: "All Vendors",
    visibility: "Public",
    applyMode: "Any vendor can apply",
    vendors: [],
    budget: 320000,
    deadline: "2026-06-10",
    status: "Open",
  },
  {
    id: 2,
    title: "Firewall Replacement Bid",
    product: "Firewall",
    scope: "Specific Vendor",
    visibility: "Private",
    applyMode: "Only selected vendors can apply",
    vendors: ["Metro IT Supplies"],
    budget: 180000,
    deadline: "2026-06-14",
    status: "Private",
  },
];

export const DEFAULT_WARRANTY_ITEMS = [
  {
    id: 1,
    serialNumber: "SRL-LAP-1001",
    product: "Laptop",
    customer: "HCL Technologies",
    vendor: "QuickServe OEM",
    purchaseDate: "2025-06-18",
    expiryDate: "2026-06-18",
    claimable: true,
    status: "Active",
  },
  {
    id: 2,
    serialNumber: "SRL-SRV-2044",
    product: "Server",
    customer: "Infosys Limited",
    vendor: "Alpha Hardware Solutions",
    purchaseDate: "2025-09-02",
    expiryDate: "2026-09-02",
    claimable: true,
    status: "Active",
  },
  {
    id: 3,
    serialNumber: "SRL-FW-7788",
    product: "Firewall",
    customer: "Bajaj Finance",
    vendor: "Metro IT Supplies",
    purchaseDate: "2024-12-14",
    expiryDate: "2025-12-14",
    claimable: false,
    status: "Expired",
  },
];

export const DEFAULT_WARRANTY_CLAIMS = [
  {
    id: 1,
    ticketNo: "TKT-1001",
    customer: "HCL Technologies",
    vendor: "QuickServe OEM",
    product: "Laptop",
    warrantyType: "On-site",
    status: "Open",
    filedOn: "2026-05-20",
    expiry: "2026-12-31",
  },
  {
    id: 2,
    ticketNo: "TKT-1002",
    customer: "Infosys Limited",
    vendor: "Alpha Hardware Solutions",
    product: "Server",
    warrantyType: "Replacement",
    status: "In Review",
    filedOn: "2026-05-22",
    expiry: "2026-11-30",
  },
];

export const DEFAULT_AUDIT_LOGS = [
  {
    id: "demo-1",
    time: "2026-05-27T09:15:00.000Z",
    actor: "Admin Manager",
    role: "manager",
    action: "Enabled MFA",
    module: "Security",
    status: "success",
  },
  {
    id: "demo-2",
    time: "2026-05-27T10:40:00.000Z",
    actor: "Admin Manager",
    role: "manager",
    action: "Added category: Printer",
    module: "Categories",
    status: "success",
  },
  {
    id: "demo-3",
    time: "2026-05-27T12:05:00.000Z",
    actor: "Field Technician",
    role: "technician",
    action: "Login failed",
    module: "Authentication",
    status: "failed",
  },
  {
    id: "demo-4",
    time: "2026-05-27T13:20:00.000Z",
    actor: "Admin Manager",
    role: "manager",
    action: "Updated profile details",
    module: "Settings",
    status: "success",
    target: "Profile",
    device: "Chrome / Windows",
    ip: "103.21.45.19",
  },
  {
    id: "demo-5",
    time: "2026-05-27T14:05:00.000Z",
    actor: "Field Technician",
    role: "technician",
    action: "Created sales Enquiry",
    module: "Sales Enquiry",
    status: "success",
    target: "Bajaj Finance",
    device: "Mobile App",
    ip: "172.16.10.44",
  },
  {
    id: "demo-6",
    time: "2026-05-27T15:40:00.000Z",
    actor: "Admin Manager",
    role: "manager",
    action: "Removed custom category",
    module: "Categories",
    status: "success",
    target: "Printer",
    device: "Chrome / Windows",
    ip: "103.21.45.19",
  },
];

function readJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return parsed ?? fallback;
  } catch {
    return fallback;
  }
}

function writeJson(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

export function getCategories() {
  return readJson(STORAGE_KEYS.categories, DEFAULT_CATEGORIES);
}

export function setCategories(categories) {
  writeJson(STORAGE_KEYS.categories, categories);
}

export function getInventory() {
  return readJson(STORAGE_KEYS.inventory, DEFAULT_INVENTORY);
}

export function setInventory(items) {
  writeJson(STORAGE_KEYS.inventory, items);
}

export function getVendors() {
  return readJson(STORAGE_KEYS.vendors, DEFAULT_VENDORS);
}

export function setVendors(items) {
  writeJson(STORAGE_KEYS.vendors, items);
}

export function getBids() {
  return readJson(STORAGE_KEYS.bids, DEFAULT_BIDS);
}

export function setBids(items) {
  writeJson(STORAGE_KEYS.bids, items);
}

export function getWarrantyItems() {
  return readJson(STORAGE_KEYS.warrantyItems, DEFAULT_WARRANTY_ITEMS);
}

export function setWarrantyItems(items) {
  writeJson(STORAGE_KEYS.warrantyItems, items);
}

export function getWarrantyClaims() {
  return readJson(STORAGE_KEYS.warrantyClaims, DEFAULT_WARRANTY_CLAIMS);
}

export function setWarrantyClaims(items) {
  writeJson(STORAGE_KEYS.warrantyClaims, items);
}

export function getProfile(userKey, fallback = {}) {
  const all = readJson(STORAGE_KEYS.profile, {});
  return all[userKey] || fallback;
}

export function setProfile(userKey, profile) {
  const all = readJson(STORAGE_KEYS.profile, {});
  all[userKey] = profile;
  writeJson(STORAGE_KEYS.profile, all);
}

export function getMfa(userKey) {
  const all = readJson(STORAGE_KEYS.mfa, {});
  return all[userKey] || { enabled: false, secret: "", updatedAt: "" };
}

export function setMfa(userKey, data) {
  const all = readJson(STORAGE_KEYS.mfa, {});
  all[userKey] = data;
  writeJson(STORAGE_KEYS.mfa, all);
}

export function addAuditLog(entry) {
  const logs = readJson(STORAGE_KEYS.auditLogs, []);
  logs.unshift({
    id: `${Date.now()}-${Math.round(Math.random() * 100000)}`,
    time: new Date().toISOString(),
    ...entry,
  });
  writeJson(STORAGE_KEYS.auditLogs, logs.slice(0, 300));
}

export function getAuditLogs() {
  const logs = readJson(STORAGE_KEYS.auditLogs, []);
  return logs.length ? logs : DEFAULT_AUDIT_LOGS;
}

export function buildUserKey(user) {
  return `${user?.companySlug || "unknown"}:${user?.role || "unknown"}:${(user?.username || user?.name || "user").toLowerCase()}`;
}
