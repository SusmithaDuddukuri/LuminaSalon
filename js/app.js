// Lumina Salon - Shared Application Logic, Auth & Data
// Modern ES6+ Vanilla JS

const SALON_NAME = "Lumina Salon & Spa";
const STORAGE_KEY = "lumina_bookings_v2";
const USERS_KEY = "lumina_users_v1";
const SESSION_KEY = "lumina_session_v1";

// ========== SERVICE DATA ==========
const SERVICES = [
  { id: "hair-cut-women", name: "Women's Haircut & Style", category: "Hair", duration: 60, price: 65, description: "Precision cut tailored to your face shape and lifestyle, includes wash, cut, and professional blow-dry styling." },
  { id: "hair-cut-men", name: "Men's Haircut", category: "Hair", duration: 30, price: 35, description: "Classic or modern cut with consultation, wash, and styling." },
  { id: "balayage", name: "Balayage / Highlights", category: "Hair", duration: 150, price: 180, description: "Hand-painted dimensional color for natural-looking results. Includes toner and treatment." },
  { id: "full-color", name: "Full Color / Root Touch-up", category: "Hair", duration: 90, price: 120, description: "Professional color application with root coverage and gloss for vibrant, healthy shine." },
  { id: "keratin", name: "Keratin Smoothing Treatment", category: "Hair", duration: 120, price: 250, description: "Long-lasting frizz control and smoothness that lasts up to 3-4 months." },
  { id: "blowout", name: "Signature Blowout", category: "Hair", duration: 45, price: 55, description: "Luxury wash and professional styling for event-ready hair." },
  { id: "bridal-hair", name: "Bridal Hair Trial & Style", category: "Hair", duration: 90, price: 150, description: "Trial session + day-of styling for your perfect wedding look." },
  { id: "manicure", name: "Classic Manicure", category: "Nails", duration: 45, price: 40, description: "Nail shaping, cuticle care, massage, and polish of your choice." },
  { id: "gel-mani", name: "Gel Manicure", category: "Nails", duration: 60, price: 55, description: "Long-lasting gel polish with precise application and finish." },
  { id: "pedicure", name: "Spa Pedicure", category: "Nails", duration: 60, price: 60, description: "Foot soak, exfoliation, massage, nail care, and polish." },
  { id: "gel-pedi", name: "Gel Pedicure", category: "Nails", duration: 75, price: 70, description: "Full spa pedicure finished with durable gel color." },
  { id: "nail-art", name: "Nail Art Add-on", category: "Nails", duration: 20, price: 15, description: "Custom designs, chrome, or detailed art (per nail or full set)." },
  { id: "facial-classic", name: "Classic Facial", category: "Skin", duration: 60, price: 85, description: "Deep cleanse, exfoliation, extraction, mask, and hydration tailored to skin type." },
  { id: "facial-antiaging", name: "Anti-Aging Facial", category: "Skin", duration: 75, price: 120, description: "Advanced treatment with peptides, LED, and massage for firmer, radiant skin." },
  { id: "facial-hydrating", name: "HydraGlow Facial", category: "Skin", duration: 60, price: 95, description: "Intense hydration therapy for dry or dull complexions." },
  { id: "wax-brows", name: "Brow Wax & Shape", category: "Skin", duration: 20, price: 25, description: "Precise brow shaping with wax and finishing." },
  { id: "lash-lift", name: "Lash Lift & Tint", category: "Skin", duration: 60, price: 90, description: "Natural-looking curl and tint that lasts 6-8 weeks." },
  { id: "makeup-day", name: "Day Makeup", category: "Makeup", duration: 45, price: 70, description: "Natural, polished look perfect for daytime events or photos." },
  { id: "makeup-evening", name: "Evening / Glam Makeup", category: "Makeup", duration: 60, price: 95, description: "Full glam with contour, highlight, and long-wear products." },
  { id: "bridal-makeup", name: "Bridal Makeup Trial", category: "Makeup", duration: 75, price: 130, description: "Trial session to perfect your wedding day look." },
  { id: "package-glow", name: "Full Glow Package", category: "Packages", duration: 180, price: 220, description: "Haircut + Blowout + Classic Facial + Gel Manicure. Perfect refresh day." },
  { id: "package-bridal", name: "Bridal Beauty Package", category: "Packages", duration: 240, price: 380, description: "Hair trial + Makeup trial + Day-of hair & makeup. Includes touch-up kit." }
];

const STYLISTS = [
  { id: "stylist-aria", name: "Aria Patel", title: "Master Colorist & Stylist", specialties: ["Balayage", "Color Correction", "Bridal Hair"], experience: "12 years", rating: 4.9, bio: "Aria is known for her dimensional color work and ability to create soft, natural-looking transformations. She has trained in Paris and London.", image: "assets/images/stylist-aria.jpg" },
  { id: "stylist-noah", name: "Noah Kim", title: "Senior Stylist", specialties: ["Precision Cuts", "Men's Grooming", "Textured Styles"], experience: "9 years", rating: 4.8, bio: "Noah brings a modern, architectural approach to haircutting. Clients love his attention to detail and personalized consultations.", image: "assets/images/stylist-noah.jpg" },
  { id: "stylist-luna", name: "Luna Reyes", title: "Skin & Lash Specialist", specialties: ["Facials", "Lash Lift", "Brow Design"], experience: "7 years", rating: 4.95, bio: "Luna creates radiant, healthy skin and natural-looking lash enhancements. Her treatments are both results-driven and deeply relaxing.", image: "assets/images/stylist-luna.jpg" },
  { id: "stylist-mia", name: "Mia Chen", title: "Nail Artist & Spa Technician", specialties: ["Gel Nails", "Nail Art", "Spa Pedicures"], experience: "6 years", rating: 4.85, bio: "Mia's nail art is Instagram-famous. She combines technical precision with creative flair for lasting, beautiful results.", image: "assets/images/stylist-mia.jpg" },
  { id: "stylist-sophia", name: "Sophia Laurent", title: "Makeup Artist & Bridal Specialist", specialties: ["Bridal Makeup", "Editorial", "Airbrush"], experience: "10 years", rating: 4.92, bio: "Sophia has worked on fashion weeks and countless weddings. Her makeup is known for longevity and flattering every skin tone.", image: "assets/images/stylist-sophia.jpg" },
  { id: "stylist-any", name: "Any Available Stylist", title: "First Available Professional", specialties: ["All Services"], experience: "Team", rating: 4.8, bio: "We'll match you with the first available specialist who is expert in your chosen service.", image: null }
];

const TIME_SLOTS = [
  "09:00", "09:30", "10:00", "10:30", "11:00", "11:30",
  "12:00", "12:30", "13:00", "13:30", "14:00", "14:30",
  "15:00", "15:30", "16:00", "16:30", "17:00", "17:30", "18:00"
];

// ========== STORAGE (localStorage + sessionStorage mirror for reliability) ==========
function storageAvailable() {
  try {
    const k = "__lumina_test__";
    localStorage.setItem(k, "1");
    localStorage.removeItem(k);
    return true;
  } catch (e) {
    return false;
  }
}

function safeGet(key, fallback) {
  try {
    let raw = null;
    try { raw = localStorage.getItem(key); } catch (e) {}
    if (raw === null || raw === undefined) {
      try { raw = sessionStorage.getItem(key); } catch (e2) {}
    }
    if (raw === null || raw === undefined) return fallback;
    const parsed = JSON.parse(raw);
    return parsed;
  } catch (e) {
    console.warn("Storage read failed for", key, e);
    return fallback;
  }
}

function safeSet(key, value) {
  const str = JSON.stringify(value);
  let ok = false;
  try {
    localStorage.setItem(key, str);
    ok = true;
  } catch (e) {
    console.warn("localStorage write failed", e);
  }
  try {
    sessionStorage.setItem(key, str);
    ok = true;
  } catch (e2) {
    console.warn("sessionStorage write failed", e2);
  }
  if (!ok) {
    console.error("Unable to save data for", key);
  }
  return ok;
}

function safeRemove(key) {
  try { localStorage.removeItem(key); } catch (e) {}
  try { sessionStorage.removeItem(key); } catch (e) {}
}

// ========== AUTH ==========
function getUsers() {
  const data = safeGet(USERS_KEY, []);
  return Array.isArray(data) ? data : [];
}

function saveUsers(users) {
  if (!Array.isArray(users)) return false;
  return safeSet(USERS_KEY, users);
}

function getCurrentUser() {
  const data = safeGet(SESSION_KEY, null);
  if (!data || typeof data !== "object") return null;
  return data;
}

function setCurrentUser(user) {
  if (user && typeof user === "object") {
    // Never persist password in session
    const safeUser = {
      id: user.id,
      name: user.name,
      email: user.email,
      phone: user.phone || "",
      createdAt: user.createdAt || null
    };
    return safeSet(SESSION_KEY, safeUser);
  }
  safeRemove(SESSION_KEY);
  return true;
}

function registerUser(name, email, phone, password) {
  try {
    email = String(email || "").trim().toLowerCase();
    name = String(name || "").trim();
    password = String(password || "");
    phone = String(phone || "").trim();

    if (!name || name.length < 2) {
      return { ok: false, error: "Please enter your full name (at least 2 characters)." };
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return { ok: false, error: "Please enter a valid email address." };
    }
    if (password.length < 4) {
      return { ok: false, error: "Password must be at least 4 characters." };
    }

    const users = getUsers();
    if (users.some(function (u) { return u && u.email === email; })) {
      return { ok: false, error: "An account with this email already exists. Please sign in instead." };
    }

    const user = {
      id: "usr_" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
      name: name,
      email: email,
      phone: phone,
      password: password,
      createdAt: new Date().toISOString()
    };

    users.push(user);
    const saved = saveUsers(users);
    if (!saved) {
      return { ok: false, error: "Could not save account. Please enable storage or use a local server (see README)." };
    }

    setCurrentUser(user);
    return { ok: true, user: user };
  } catch (err) {
    console.error("registerUser error", err);
    return { ok: false, error: "Registration failed: " + (err.message || "unknown error") };
  }
}

function loginUser(email, password) {
  try {
    email = String(email || "").trim().toLowerCase();
    password = String(password || "");

    if (!email || !password) {
      return { ok: false, error: "Please enter both email and password." };
    }

    const users = getUsers();
    const user = users.find(function (u) {
      return u && u.email === email && String(u.password) === password;
    });

    if (!user) {
      return { ok: false, error: "Invalid email or password. If you just registered via file://, open the site through a local server." };
    }

    setCurrentUser(user);
    return { ok: true, user: user };
  } catch (err) {
    console.error("loginUser error", err);
    return { ok: false, error: "Login failed: " + (err.message || "unknown error") };
  }
}

function logoutUser() {
  setCurrentUser(null);
  return true;
}

function isLoggedIn() {
  const u = getCurrentUser();
  return !!(u && u.email);
}

// Seed a demo account once (helps testing)
function ensureDemoUser() {
  try {
    const users = getUsers();
    const demoEmail = "demo@lumina.salon";
    if (!users.some(function (u) { return u && u.email === demoEmail; })) {
      users.push({
        id: "usr_demo",
        name: "Demo User",
        email: demoEmail,
        phone: "555-0100",
        password: "demo1234",
        createdAt: new Date().toISOString()
      });
      saveUsers(users);
    }
  } catch (e) {}
}

// ========== BOOKINGS ==========
function getAllBookings() {
  const data = safeGet(STORAGE_KEY, []);
  return Array.isArray(data) ? data : [];
}

function getBookings() {
  const all = getAllBookings();
  const user = getCurrentUser();
  if (!user) return all;
  return all.filter(function (b) {
    return b && b.client && b.client.email && b.client.email.toLowerCase() === user.email.toLowerCase();
  });
}

function getBookingsForCurrentUser() {
  const all = getAllBookings();
  const user = getCurrentUser();
  if (!user) return [];
  return all.filter(function (b) {
    return b && b.client && b.client.email && b.client.email.toLowerCase() === user.email.toLowerCase();
  });
}

function saveBookings(bookings) {
  return safeSet(STORAGE_KEY, Array.isArray(bookings) ? bookings : []);
}

function addBooking(booking) {
  const all = getAllBookings();
  all.unshift(booking);
  return safeSet(STORAGE_KEY, all);
}

function cancelBooking(bookingId) {
  const all = getAllBookings().filter(function (b) { return b && b.id !== bookingId; });
  return safeSet(STORAGE_KEY, all);
}

function generateBookingId() {
  return "LUM-" + Date.now().toString(36).toUpperCase() + "-" + Math.random().toString(36).slice(2, 6).toUpperCase();
}

// ========== UTILITIES ==========
function formatPrice(price) {
  return "$" + Number(price || 0).toFixed(0);
}

function formatDuration(mins) {
  mins = Number(mins) || 0;
  if (mins < 60) return mins + " min";
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  return m === 0 ? h + " hr" : h + " hr " + m + " min";
}

function getServiceById(id) {
  return SERVICES.find(function (s) { return s.id === id; });
}

function getStylistById(id) {
  return STYLISTS.find(function (s) { return s.id === id; });
}

function getCategoryServices(category) {
  return SERVICES.filter(function (s) { return s.category === category; });
}

function getCategories() {
  const cats = [];
  SERVICES.forEach(function (s) {
    if (cats.indexOf(s.category) === -1) cats.push(s.category);
  });
  return cats;
}

function getAvailableSlots(dateStr, stylistId) {
  const hash = String(dateStr || "").split("-").reduce(function (a, b) {
    return a + (parseInt(b, 10) || 0);
  }, 0) + (stylistId ? String(stylistId).length : 0);
  return TIME_SLOTS.filter(function (slot, idx) {
    const blocked = (hash + idx) % 7 === 0 || (hash + idx) % 11 === 0;
    return !blocked;
  });
}

function escapeHtml(str) {
  if (!str) return "";
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// ========== NAV & AUTH UI ==========
function setActiveNav() {
  try {
    const path = (window.location.pathname.split("/").pop() || "index.html").toLowerCase();
    document.querySelectorAll("[data-nav]").forEach(function (link) {
      const href = (link.getAttribute("href") || "").toLowerCase();
      if (href === path || (path === "" && href === "index.html")) {
        link.classList.add("nav-active");
      } else {
        link.classList.remove("nav-active");
      }
    });
  } catch (e) {}
}

function initMobileMenu() {
  const btn = document.getElementById("mobile-menu-btn");
  const menu = document.getElementById("mobile-menu");
  if (btn && menu) {
    btn.addEventListener("click", function () {
      menu.classList.toggle("hidden");
      const expanded = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", String(!expanded));
    });
  }
}

function updateAuthUI() {
  const user = getCurrentUser();

  document.querySelectorAll("[data-auth-area]").forEach(function (area) {
    if (user) {
      area.innerHTML =
        '<span class="hidden sm:inline text-sm text-gray-600 mr-2">Hi, <strong class="text-rose-700">' +
        escapeHtml((user.name || "User").split(" ")[0]) +
        '</strong></span>' +
        '<button type="button" data-action="logout" class="px-3 py-1.5 rounded-full border border-rose-200 text-sm font-medium text-rose-700 hover:bg-rose-50 transition">Sign Out</button>';
    } else {
      area.innerHTML =
        '<a href="login.html" class="px-3 py-1.5 rounded-full border border-rose-200 text-sm font-medium text-rose-700 hover:bg-rose-50 transition">Sign In</a>';
    }
    // Ensure visible on desktop
    area.classList.remove("hidden");
    area.classList.add("flex", "items-center", "gap-2");
  });

  document.querySelectorAll("[data-auth-mobile]").forEach(function (area) {
    if (user) {
      area.innerHTML =
        '<div class="px-3 py-2 text-sm text-gray-600">Signed in as <strong>' + escapeHtml(user.name || user.email) + '</strong></div>' +
        '<button type="button" data-action="logout" class="mx-3 mt-1 px-4 py-2 rounded-lg border border-rose-200 text-rose-700 text-sm font-medium hover:bg-rose-50">Sign Out</button>';
    } else {
      area.innerHTML =
        '<a href="login.html" class="mx-3 mt-1 block px-4 py-2 rounded-lg border border-rose-200 text-rose-700 text-sm font-medium text-center hover:bg-rose-50">Sign In / Register</a>';
    }
  });

  document.querySelectorAll('[data-action="logout"]').forEach(function (btn) {
    btn.addEventListener("click", function () {
      logoutUser();
      updateAuthUI();
      if ((window.location.pathname || "").indexOf("my-bookings") !== -1) {
        window.location.reload();
      }
    });
  });
}

function showFileProtocolWarning() {
  if (window.location.protocol !== "file:") return;
  if (document.getElementById("file-protocol-banner")) return;

  const banner = document.createElement("div");
  banner.id = "file-protocol-banner";
  banner.className = "bg-amber-500 text-amber-950 text-sm px-4 py-2 text-center relative z-[100]";
  banner.innerHTML =
    "<strong>Important:</strong> You opened this site as a local file. Sign In and Bookings may not share data across pages. " +
    "Run a local server instead: open a terminal in this folder and run <code class='bg-amber-200 px-1 rounded'>python3 -m http.server 8080</code> then visit <strong>http://localhost:8080</strong>";
  document.body.insertBefore(banner, document.body.firstChild);
}

function requireLogin(redirectTo) {
  if (!isLoggedIn()) {
    const page = redirectTo || (window.location.href.split("/").pop() || "book.html");
    window.location.href = "login.html?redirect=" + encodeURIComponent(page);
    return false;
  }
  return true;
}

// ========== INIT ==========
document.addEventListener("DOMContentLoaded", function () {
  ensureDemoUser();
  setActiveNav();
  initMobileMenu();
  updateAuthUI();
  showFileProtocolWarning();
});

// Public API
window.Lumina = {
  SERVICES: SERVICES,
  STYLISTS: STYLISTS,
  TIME_SLOTS: TIME_SLOTS,
  SALON_NAME: SALON_NAME,
  getBookings: getBookings,
  getBookingsForCurrentUser: getBookingsForCurrentUser,
  getAllBookings: getAllBookings,
  saveBookings: saveBookings,
  addBooking: addBooking,
  cancelBooking: cancelBooking,
  generateBookingId: generateBookingId,
  getCurrentUser: getCurrentUser,
  isLoggedIn: isLoggedIn,
  registerUser: registerUser,
  loginUser: loginUser,
  logoutUser: logoutUser,
  requireLogin: requireLogin,
  updateAuthUI: updateAuthUI,
  formatPrice: formatPrice,
  formatDuration: formatDuration,
  getServiceById: getServiceById,
  getStylistById: getStylistById,
  getCategoryServices: getCategoryServices,
  getCategories: getCategories,
  getAvailableSlots: getAvailableSlots,
  escapeHtml: escapeHtml,
  storageAvailable: storageAvailable
};
