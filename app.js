// Momo Adda v18 - Customer App (Direct Firebase Auth + Firestore)
import { auth, db, APP_CONFIG } from "./firebase-config.js";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import {
  doc, getDoc, setDoc, updateDoc, collection, addDoc, getDocs, query, where, orderBy, serverTimestamp
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const DEFAULT_PRODUCTS = [
  { id: "m1", name: "Veg Steam Momos", category: "मोमोज़", price: 60, veg: true, emoji: "🥟" },
  { id: "m2", name: "Chicken Steam Momos", category: "मोमोज़", price: 80, veg: false, emoji: "🥟" },
  { id: "m3", name: "Paneer Fried Momos", category: "मोमोज़", price: 90, veg: true, emoji: "🔥" },
  { id: "m4", name: "Chicken Kurkure Momos", category: "मोमोज़", price: 110, veg: false, emoji: "🍗" },
  { id: "b1", name: "Chicken Biryani", category: "बिरयानी", price: 140, veg: false, emoji: "🍛" },
  { id: "n1", name: "Veg Chowmein", category: "नूडल्स", price: 70, veg: true, emoji: "🍜" }
];

let products = [...DEFAULT_PRODUCTS];
let currentUserData = null;
let cart = {};
let activeCategory = "सभी";
let pendingGender = null;

function showToast(msg) {
  const t = document.getElementById("toast");
  t.textContent = msg;
  t.classList.add("show");
  setTimeout(() => t.classList.remove("show"), 2200);
}

window.togglePw = (id, btn) => {
  const el = document.getElementById(id);
  if (el.type === "password") { el.type = "text"; btn.textContent = "🙈"; }
  else { el.type = "password"; btn.textContent = "👁️"; }
};

window.switchAuth = (mode) => {
  document.getElementById("login-card").classList.toggle("hidden", mode !== "login");
  document.getElementById("signup-card").classList.toggle("hidden", mode !== "signup");
  document.getElementById("tab-login-btn").classList.toggle("active", mode === "login");
  document.getElementById("tab-signup-btn").classList.toggle("active", mode === "signup");
};

window.handleSignup = async () => {
  const name = document.getElementById("su-name").value.trim();
  const phone = document.getElementById("su-phone").value.trim();
  const email = document.getElementById("su-email").value.trim().toLowerCase();
  const password = document.getElementById("su-password").value;
  const err = document.getElementById("su-error");
  err.classList.remove("show");

  if (!/^[A-Za-z ]{2,15}$/.test(name)) {
    err.textContent = "कृपया सही नाम डालें (केवल अक्षर, अधिकतम 15)।";
    err.classList.add("show"); return;
  }
  if (!/^[6-9][0-9]{9}$/.test(phone)) {
    err.textContent = "कृपया 10 अंकों का सही मोबाइल नंबर डालें।";
    err.classList.add("show"); return;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    err.textContent = "कृपया सही ईमेल आईडी डालें।";
    err.classList.add("show"); return;
  }
  if (password.length < 6) {
    err.textContent = "पासवर्ड कम से कम 6 अक्षरों का होना चाहिए।";
    err.classList.add("show"); return;
  }

  try {
    const cred = await createUserWithEmailAndPassword(auth, email, password);
    const profile = {
      uid: cred.user.uid,
      name,
      phone,
      email,
      phone2: "",
      dob: "",
      gender: null,
      genderLocked: false,
      dp: null,
      createdAt: serverTimestamp()
    };
    await setDoc(doc(db, "users", cred.user.uid), profile);
    currentUserData = profile;
    sessionStorage.setItem("activeTab", "home");
    showToast("अकाउंट बन गया ✓");
  } catch (e) {
    err.textContent = e.message || "Sign Up में त्रुटि आई।";
    err.classList.add("show");
  }
};

window.handleLogin = async () => {
  const email = document.getElementById("login-email").value.trim().toLowerCase();
  const password = document.getElementById("login-password").value;
  const err = document.getElementById("login-error");
  err.classList.remove("show");

  try {
    await signInWithEmailAndPassword(auth, email, password);
    showToast("लॉगिन सफल ✓");
  } catch (e) {
    err.textContent = "ईमेल या पासवर्ड गलत है (पासवर्ड केस-सेंसिटिव है)।";
    err.classList.add("show");
  }
};

window.handleLogout = async () => {
  await signOut(auth);
  currentUserData = null;
  cart = {};
  sessionStorage.setItem("activeTab", "home");
  showToast("लॉगआउट हो गया");
};

window.switchTab = (tab) => {
  sessionStorage.setItem("activeTab", tab);
  ["home", "cart", "account"].forEach(t => {
    document.getElementById("tab-" + t).classList.toggle("hidden", t !== tab);
    document.getElementById("nav-" + t).classList.toggle("active", t === tab);
  });
  if (tab === "cart") renderCart();
  if (tab === "account") { closeEditProfile(); renderAccountHeader(); }
  updateFloatingCartBar();
};

async function loadProducts() {
  try {
    const snap = await getDocs(collection(db, "products"));
    if (!snap.empty) {
      products = snap.docs.map(d => ({ id: d.id, ...d.data() }));
    }
  } catch (e) {
    console.warn("Using default products until Firestore products are added.");
  }
  renderCategories();
  renderProducts();
}

function renderCategories() {
  const cats = ["सभी", ...new Set(products.map(p => p.category || "अन्य"))];
  document.getElementById("category-chips").innerHTML = cats.map(c =>
    `<button class="chip ${c === activeCategory ? "active" : ""}" onclick="setCategory('${c}')">${c}</button>`
  ).join("");
}

window.setCategory = (cat) => {
  activeCategory = cat;
  renderCategories();
  renderProducts();
};

window.renderProducts = () => {
  const q = (document.getElementById("search-input")?.value || "").toLowerCase();
  const filtered = products.filter(p =>
    (activeCategory === "सभी" || p.category === activeCategory) &&
    (p.name || "").toLowerCase().includes(q)
  );
  document.getElementById("product-grid").innerHTML = filtered.map(p => {
    const qty = cart[p.id] || 0;
    return `
      <div class="product-card">
        <div class="product-img-wrap">
          <span class="veg-dot ${p.veg === false ? "non-veg" : ""}"></span>
          <span>${p.emoji || "🥟"}</span>
        </div>
        <div class="product-body">
          <div class="product-name">${p.name}</div>
          <div class="product-price">₹${p.price}</div>
          ${qty === 0
            ? `<button class="btn btn-primary btn-sm" style="width:100%;" onclick="changeQty('${p.id}', 1)">+ Add</button>`
            : `<div class="stepper">
                 <button onclick="changeQty('${p.id}', -1)">−</button>
                 <span>${qty}</span>
                 <button onclick="changeQty('${p.id}', 1)">+</button>
               </div>`
          }
        </div>
      </div>`;
  }).join("");
};

window.changeQty = (id, delta) => {
  const next = (cart[id] || 0) + delta;
  if (next <= 0) delete cart[id];
  else cart[id] = next;
  renderProducts();
  if (!document.getElementById("tab-cart").classList.contains("hidden")) renderCart();
  updateFloatingCartBar();
  showToast(delta > 0 ? "कार्ट में जोड़ा गया ✓" : "क्वांटिटी अपडेट हुई");
};

window.removeItem = (id) => {
  delete cart[id];
  renderProducts();
  renderCart();
  updateFloatingCartBar();
  showToast("आइटम हटाया गया 🗑️");
};

function updateFloatingCartBar() {
  let count = 0, total = 0;
  Object.entries(cart).forEach(([id, qty]) => {
    const p = products.find(x => x.id === id);
    if (p) { count += qty; total += p.price * qty; }
  });
  const bar = document.getElementById("floating-cart-bar");
  const isCartOpen = !document.getElementById("tab-cart").classList.contains("hidden");
  if (count > 0 && !isCartOpen && auth.currentUser) {
    document.getElementById("float-cart-text").textContent = `${count} आइटम • ₹${total}`;
    bar.classList.add("show");
  } else {
    bar.classList.remove("show");
  }
}

function renderCart() {
  const itemsEl = document.getElementById("cart-items-container");
  const sumEl = document.getElementById("cart-summary-container");
  const entries = Object.entries(cart).filter(([id]) => products.some(p => p.id === id));

  if (entries.length === 0) {
    itemsEl.innerHTML = `
      <div class="empty-cart">
        <div class="empty-cart-icon">🛒</div>
        <div style="font-weight:700;margin-bottom:6px;">आपका कार्ट खाली है</div>
        <button class="btn btn-primary btn-sm" onclick="switchTab('home')">मेनू देखें</button>
      </div>`;
    sumEl.innerHTML = "";
    return;
  }

  let subtotal = 0;
  itemsEl.innerHTML = entries.map(([id, qty]) => {
    const p = products.find(x => x.id === id);
    const line = p.price * qty;
    subtotal += line;
    return `
      <div class="cart-item">
        <div>
          <div style="font-size:13px;font-weight:700;">${p.name}</div>
          <div style="font-size:12px;color:var(--muted);">₹${p.price} × ${qty} = ₹${line}</div>
        </div>
        <div class="cart-actions">
          <div class="stepper" style="width:86px;">
            <button onclick="changeQty('${id}', -1)">−</button>
            <span>${qty}</span>
            <button onclick="changeQty('${id}', 1)">+</button>
          </div>
          <button class="btn-del" title="डिलीट करें" onclick="removeItem('${id}')">🗑️</button>
        </div>
      </div>`;
  }).join("");

  const grand = subtotal + APP_CONFIG.deliveryCharge;
  sumEl.innerHTML = `
    <div class="bill-summary">
      <div class="bill-row"><span>आइटम टोटल</span><span>₹${subtotal}</span></div>
      <div class="bill-row"><span>डिलीवरी चार्ज</span><span>₹${APP_CONFIG.deliveryCharge}</span></div>
      <div class="bill-row total"><span>कुल देय राशि</span><span>₹${grand}</span></div>
    </div>
    <button class="btn btn-primary" style="margin-top:12px;" onclick="placeOrder()">ऑर्डर करें (UPI: ${APP_CONFIG.defaultUpi})</button>`;
}

window.placeOrder = async () => {
  if (!auth.currentUser || !currentUserData) return;
  const items = Object.entries(cart).map(([id, qty]) => {
    const p = products.find(x => x.id === id);
    return { id, name: p.name, price: p.price, qty };
  });
  const subtotal = items.reduce((s, it) => s + it.price * it.qty, 0);
  const grandTotal = subtotal + APP_CONFIG.deliveryCharge;

  const submitOrder = async (coords = null) => {
    try {
      await addDoc(collection(db, "orders"), {
        userId: auth.currentUser.uid,
        customerName: currentUserData.name,
        customerPhone: currentUserData.phone,
        items,
        subtotal,
        deliveryCharge: APP_CONFIG.deliveryCharge,
        grandTotal,
        upi: APP_CONFIG.defaultUpi,
        status: "Pending",
        gps: coords,
        createdAt: serverTimestamp()
      });
      cart = {};
      renderProducts();
      renderCart();
      updateFloatingCartBar();
      showToast("ऑर्डर Firestore में सेव हो गया ✓");
    } catch (e) {
      showToast("ऑर्डर सेव करने में त्रुटि: " + e.message);
    }
  };

  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      (pos) => submitOrder({ lat: pos.coords.latitude, lng: pos.coords.longitude }),
      () => submitOrder(null)
    );
  } else {
    submitOrder(null);
  }
};

window.showOrdersModal = async () => {
  if (!auth.currentUser) return;
  try {
    const q = query(collection(db, "orders"), where("userId", "==", auth.currentUser.uid), orderBy("createdAt", "desc"));
    const snap = await getDocs(q);
    showToast(`आपके कुल ऑर्डर: ${snap.size}`);
  } catch {
    showToast("ऑर्डर लोड नहीं हो पाए");
  }
};

function renderAccountHeader() {
  if (!currentUserData) return;
  document.getElementById("header-user-name").textContent = currentUserData.name || "User";
  document.getElementById("header-user-phone").textContent = currentUserData.phone || "—";
  const av = document.getElementById("header-avatar");
  if (currentUserData.dp) av.innerHTML = `<img src="${currentUserData.dp}" alt="DP" />`;
  else av.textContent = (currentUserData.name || "U")[0].toUpperCase();
}

window.openEditProfile = () => {
  if (!currentUserData) return;
  document.getElementById("account-menu-card").classList.add("hidden");
  document.getElementById("edit-profile-card").classList.remove("hidden");
  document.getElementById("prof-name").value = currentUserData.name || "";
  document.getElementById("prof-phone1").value = currentUserData.phone || "";
  document.getElementById("prof-email").value = currentUserData.email || "";
  document.getElementById("prof-phone2").value = currentUserData.phone2 || "";
  document.getElementById("prof-dob").value = currentUserData.dob || "";
  pendingGender = currentUserData.gender || null;
  renderGenderUI(currentUserData.gender, currentUserData.genderLocked);
};

window.closeEditProfile = () => {
  document.getElementById("edit-profile-card").classList.add("hidden");
  document.getElementById("account-menu-card").classList.remove("hidden");
};

function renderGenderUI(gender, locked) {
  const male = document.getElementById("gender-male");
  const female = document.getElementById("gender-female");
  const orEl = document.getElementById("gender-or");
  const note = document.getElementById("gender-note");

  male.classList.remove("selected", "locked", "hidden");
  female.classList.remove("selected", "locked", "hidden");
  orEl.classList.remove("hidden");

  if (locked && gender) {
    orEl.classList.add("hidden");
    if (gender === "male") { male.classList.add("selected", "locked"); female.classList.add("hidden"); }
    else { female.classList.add("selected", "locked"); male.classList.add("hidden"); }
    note.textContent = `🔒 Gender (${gender === "male" ? "Male" : "Female"}) लॉक है।`;
  } else {
    if (gender === "male") male.classList.add("selected");
    if (gender === "female") female.classList.add("selected");
    note.textContent = "एक बार Male/Female चुनकर Save करने के बाद यह लॉक हो जाएगा।";
  }
}

window.selectGender = (g) => {
  if (currentUserData?.genderLocked) return;
  pendingGender = g;
  renderGenderUI(g, false);
};

window.handleDpUpload = (e) => {
  const file = e.target.files?.[0];
  if (!file || !auth.currentUser || !currentUserData) return;
  const reader = new FileReader();
  reader.onload = (ev) => {
    const img = new Image();
    img.onload = async () => {
      const canvas = document.createElement("canvas");
      const size = 200;
      canvas.width = size;
      canvas.height = size;
      const ctx = canvas.getContext("2d");
      const min = Math.min(img.width, img.height);
      ctx.drawImage(img, (img.width - min) / 2, (img.height - min) / 2, min, min, 0, 0, size, size);
      const compressed = canvas.toDataURL("image/webp", 0.72);
      try {
        await updateDoc(doc(db, "users", auth.currentUser.uid), { dp: compressed });
        currentUserData.dp = compressed;
        renderAccountHeader();
        showToast("DP Firestore में अपडेट हो गई ✓");
      } catch (err) {
        showToast("DP अपलोड त्रुटि: " + err.message);
      }
    };
    img.src = ev.target.result;
  };
  reader.readAsDataURL(file);
};

window.saveProfile = async () => {
  if (!auth.currentUser || !currentUserData) return;
  // Strictly do NOT include name, phone, or email in the update payload
  const updates = {
    phone2: document.getElementById("prof-phone2").value.trim(),
    dob: document.getElementById("prof-dob").value
  };
  if (!currentUserData.genderLocked && pendingGender) {
    updates.gender = pendingGender;
    updates.genderLocked = true;
  }
  try {
    await updateDoc(doc(db, "users", auth.currentUser.uid), updates);
    currentUserData = { ...currentUserData, ...updates };
    renderGenderUI(currentUserData.gender, currentUserData.genderLocked);
    renderAccountHeader();
    showToast("प्रोफाइल Firestore में सेव हो गई ✓");
  } catch (err) {
    showToast("सेव त्रुटि: " + err.message);
  }
};

onAuthStateChanged(auth, async (user) => {
  if (!user) {
    document.getElementById("auth-view").classList.remove("hidden");
    document.getElementById("app-view").classList.add("hidden");
    document.getElementById("bottom-nav").classList.add("hidden");
    document.getElementById("floating-cart-bar").classList.remove("show");
    return;
  }
  try {
    const snap = await getDoc(doc(db, "users", user.uid));
    if (snap.exists()) {
      currentUserData = snap.data();
    } else {
      currentUserData = { uid: user.uid, name: user.email.split("@")[0], phone: "", email: user.email, genderLocked: false };
    }
  } catch {
    currentUserData = { uid: user.uid, name: user.email.split("@")[0], phone: "", email: user.email, genderLocked: false };
  }
  document.getElementById("auth-view").classList.add("hidden");
  document.getElementById("app-view").classList.remove("hidden");
  document.getElementById("bottom-nav").classList.remove("hidden");
  renderAccountHeader();
  await loadProducts();
  const savedTab = sessionStorage.getItem("activeTab") || "home";
  switchTab(savedTab);
});
