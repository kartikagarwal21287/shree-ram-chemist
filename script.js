/* =========================================================
   EDIT THIS BLOCK: store details. Fill in the owner's real details.
   ========================================================= */
const BUSINESS = {
  name: "Shree Ram Chemist & General Store",
  shortName: "Shree Ram",
  location: "Chemist · General Store · Vijay Nagar Colony, Agra",
  intro:
    "Genuine medicines, health care, baby care, personal care and daily groceries under one roof. Add to cart and get it delivered in minutes.",
  about:
    "Shree Ram Chemist & General Store has served families in Vijay Nagar Colony, Agra with genuine medicines and everyday essentials. From your monthly medicines to atta, dal and diapers, we keep it all, and we're always happy to help.",
  highlights: [
    "💊 Branded and generic medicines",
    "🛒 Groceries and daily needs",
    "🍼 Baby, personal and health care",
    "🛵 Delivery in 15 minutes",
  ],
  phone: "+91 98765 43210",            // REPLACE with the shop's number
  whatsappNumber: "919876543210",      // country code + number, no + or spaces
  address: "90, Old Vijay Nagar Colony Road, Vijay Nagar Colony, Civil Lines, Agra, Uttar Pradesh 282003",
  mapQuery: "Shree Ram Chemist And General Store, 90 Old Vijay Nagar Colony Rd, Civil Lines, Agra 282003",
  hours: "Mon–Sun, 8:00 AM – 10:00 PM", // REPLACE

  // Delivery settings (demo)
  deliveryFee: 25,
  freeDeliveryAbove: 299,
  handlingFee: 5,
  etaMinutes: 15,

  services: [
    { kicker: "Doorstep, not detour", title: "15-minute delivery", desc: "Add items to cart, place your order and track it live, from packing to your door." },
    { kicker: "Snap, send, sorted", title: "Prescription orders", desc: "Send a photo of your prescription on WhatsApp. We confirm availability and price and keep it ready." },
    { kicker: "Never run out", title: "Monthly refills", desc: "Regular medicines for BP, sugar and more, kept aside for you every month." },
    { kicker: "Same salt, lower cost", title: "Generic options", desc: "Ask us about lower-cost generic alternatives to your branded medicines." },
    { kicker: "Not in stock? No problem", title: "Special orders", desc: "We'll arrange items we don't usually keep, often within a day." },
  ],

  // Add only REAL reviews the owner gives you, e.g. { text: "Always has what I need.", author: "Ramesh K." }
  reviews: [],
};

/* =========================================================
   CATALOGUE: products typically stocked by a chemist & general store.
   Prices are indicative MRPs for the demo; update with the shop's real prices.
   ========================================================= */
const CATEGORIES = [
  { id: "medicines", name: "Medicines", icon: "💊" },
  { id: "health", name: "Health Care", icon: "🩺" },
  { id: "baby", name: "Baby & Mother", icon: "🍼" },
  { id: "personal", name: "Personal Care", icon: "🧴" },
  { id: "grocery", name: "Grocery & Staples", icon: "🌾" },
  { id: "snacks", name: "Snacks & Drinks", icon: "🍪" },
  { id: "household", name: "Household", icon: "🏠" },
];

const CAT_INFO = {
  medicines: { desc: "Genuine over-the-counter medicine sourced from licensed distributors.", points: ["100% genuine, sealed pack", "Check expiry on delivery", "Ask our pharmacist for dosage advice"] },
  health: { desc: "Trusted health and wellness product for everyday care at home.", points: ["Branded and quality-checked", "Manufacturer warranty where applicable", "Help with set-up on request"] },
  baby: { desc: "Gentle, trusted care for babies and mothers.", points: ["Dermatologically tested brands", "Sealed and hygienically stored", "Easy exchange on sealed packs"] },
  personal: { desc: "Everyday personal care essential from brands you know.", points: ["Original products only", "Best price at MRP or below", "Delivered in minutes"] },
  grocery: { desc: "Fresh, quality kitchen staple for your daily cooking.", points: ["Stored clean and dry", "Fresh stock every week", "Best before date checked"] },
  snacks: { desc: "Your favourite snack or drink, ready when you are.", points: ["Fresh stock", "Chilled drinks available", "Delivered in minutes"] },
  household: { desc: "Home and cleaning essential to keep things running.", points: ["Branded and effective", "Value packs available", "Delivered to your door"] },
};

const P = (id, cat, icon, name, size, price, mrp) => ({ id, cat, icon, name, size, price, mrp: mrp || price });
const PRODUCTS = [
  // Medicines (over-the-counter)
  P("m1", "medicines", "💊", "Paracetamol 650 mg Tablets", "Strip of 15", 32),
  P("m2", "medicines", "💊", "Paracetamol 500 mg Tablets", "Strip of 15", 20),
  P("m3", "medicines", "🤧", "Cetirizine 10 mg Tablets", "Strip of 10", 22),
  P("m4", "medicines", "🍯", "Cough Syrup (Herbal)", "100 ml", 110, 125),
  P("m5", "medicines", "🥤", "ORS Electrolyte Drink", "200 ml", 38),
  P("m6", "medicines", "🧪", "Antacid Gel (Mint)", "170 ml", 125, 139),
  P("m7", "medicines", "🔥", "Pain Relief Balm", "25 g", 95),
  P("m8", "medicines", "🌬️", "Vapour Rub", "50 ml", 145, 155),
  P("m9", "medicines", "🧴", "Antiseptic Liquid", "125 ml", 78),
  P("m10", "medicines", "🩹", "Adhesive Bandages", "Pack of 20", 45),
  P("m11", "medicines", "🧻", "Cotton Roll", "100 g", 60),
  P("m12", "medicines", "👁️", "Lubricating Eye Drops", "10 ml", 120),
  P("m13", "medicines", "🌿", "Chyawanprash", "500 g", 235, 260),
  P("m14", "medicines", "🍋", "Digestive Churan Tablets", "Bottle of 100", 90),

  // Health care
  P("h1", "health", "🌡️", "Digital Thermometer", "1 unit", 199, 250),
  P("h2", "health", "❤️", "BP Monitor (Automatic)", "1 unit", 1650, 2400),
  P("h3", "health", "🩸", "Glucometer Kit", "With 10 strips", 899, 1299),
  P("h4", "health", "🩸", "Glucose Test Strips", "Pack of 50", 950, 1150),
  P("h5", "health", "🫁", "Pulse Oximeter", "1 unit", 999, 1799),
  P("h6", "health", "💪", "Multivitamin Tablets", "Bottle of 30", 320, 360),
  P("h7", "health", "🦴", "Calcium + Vitamin D3", "Strip of 15", 115),
  P("h8", "health", "🥛", "Protein Powder (Chocolate)", "500 g", 650, 720),
  P("h9", "health", "😷", "N95 Masks", "Pack of 5", 150, 250),
  P("h10", "health", "♨️", "Hot Water Bag", "1 unit", 249),
  P("h11", "health", "🦵", "Knee Support (M)", "1 unit", 299, 399),

  // Baby & mother
  P("b1", "baby", "👶", "Baby Diapers (M)", "Pack of 20", 399, 499),
  P("b2", "baby", "👶", "Baby Diapers (L)", "Pack of 18", 429, 549),
  P("b3", "baby", "🧻", "Baby Wipes", "Pack of 72", 149, 199),
  P("b4", "baby", "🧴", "Baby Lotion", "200 ml", 210),
  P("b5", "baby", "🌸", "Baby Powder", "200 g", 175),
  P("b6", "baby", "🫧", "Baby Shampoo", "200 ml", 199),
  P("b7", "baby", "🥣", "Infant Cereal (Wheat-Apple)", "300 g", 285),
  P("b8", "baby", "🍼", "Feeding Bottle", "250 ml", 225, 260),
  P("b9", "baby", "🌸", "Sanitary Pads (XL)", "Pack of 15", 130, 150),
  P("b10", "baby", "🧪", "Pregnancy Test Kit", "1 kit", 60),

  // Personal care
  P("p1", "personal", "🧼", "Bath Soap", "4 × 100 g", 180, 200),
  P("p2", "personal", "🧴", "Anti-Dandruff Shampoo", "340 ml", 320, 375),
  P("p3", "personal", "🦷", "Toothpaste", "150 g", 110),
  P("p4", "personal", "🪥", "Toothbrush (Soft)", "Pack of 3", 99, 120),
  P("p5", "personal", "🥥", "Coconut Hair Oil", "300 ml", 190),
  P("p6", "personal", "🧖", "Face Wash (Neem)", "100 ml", 175),
  P("p7", "personal", "🌬️", "Deodorant Spray", "150 ml", 240, 299),
  P("p8", "personal", "🪒", "Shaving Razor", "1 unit", 120),
  P("p9", "personal", "🧴", "Moisturising Cream", "100 ml", 165),
  P("p10", "personal", "✋", "Hand Sanitizer", "500 ml", 250, 300),
  P("p11", "personal", "🧼", "Handwash Refill", "750 ml", 99, 135),

  // Grocery & staples
  P("g1", "grocery", "🌾", "Whole Wheat Atta", "5 kg", 285, 320),
  P("g2", "grocery", "🍚", "Basmati Rice", "1 kg", 140, 165),
  P("g3", "grocery", "🫘", "Toor Dal", "1 kg", 160),
  P("g4", "grocery", "🫘", "Moong Dal", "1 kg", 145),
  P("g5", "grocery", "🍬", "Sugar", "1 kg", 48),
  P("g6", "grocery", "🧂", "Iodised Salt", "1 kg", 28),
  P("g7", "grocery", "🌻", "Sunflower Oil", "1 L", 155, 175),
  P("g8", "grocery", "🌶️", "Turmeric Powder", "200 g", 62),
  P("g9", "grocery", "🌶️", "Red Chilli Powder", "200 g", 78),
  P("g10", "grocery", "🥛", "Toned Milk", "500 ml", 30),
  P("g11", "grocery", "🍞", "Brown Bread", "400 g", 50),
  P("g12", "grocery", "🥚", "Farm Eggs", "Pack of 6", 48),
  P("g13", "grocery", "🧈", "Butter", "100 g", 58),

  // Snacks & drinks
  P("s1", "snacks", "🍵", "Tea Leaves", "250 g", 145, 160),
  P("s2", "snacks", "☕", "Instant Coffee", "50 g", 165),
  P("s3", "snacks", "🍜", "Instant Noodles", "Pack of 4", 56),
  P("s4", "snacks", "🥔", "Potato Chips (Salted)", "52 g", 20),
  P("s5", "snacks", "🍪", "Glucose Biscuits", "250 g", 30),
  P("s6", "snacks", "🍪", "Cream Biscuits", "120 g", 35),
  P("s7", "snacks", "🥜", "Namkeen Bhujia", "200 g", 55),
  P("s8", "snacks", "🍫", "Milk Chocolate Bar", "50 g", 50),
  P("s9", "snacks", "🥤", "Cold Drink", "750 ml", 40),
  P("s10", "snacks", "💧", "Packaged Drinking Water", "1 L", 20),
  P("s11", "snacks", "🧃", "Mixed Fruit Juice", "1 L", 110, 125),

  // Household
  P("x1", "household", "🍽️", "Dishwash Liquid", "500 ml", 110, 125),
  P("x2", "household", "🧺", "Detergent Powder", "1 kg", 130),
  P("x3", "household", "🧽", "Floor Cleaner", "1 L", 199, 225),
  P("x4", "household", "🚽", "Toilet Cleaner", "500 ml", 105),
  P("x5", "household", "🦟", "Mosquito Repellent Refill", "45 ml", 85),
  P("x6", "household", "🔋", "AA Batteries", "Pack of 4", 80),
  P("x7", "household", "🗑️", "Garbage Bags (Medium)", "Pack of 30", 99, 120),
  P("x8", "household", "🌼", "Room Freshener", "240 ml", 180, 210),
  P("x9", "household", "🪔", "Agarbatti", "Pack of 100", 60),
  P("x10", "household", "🔥", "Matchbox", "Pack of 10", 20),
  P("x11", "household", "🧽", "Scrub Pads", "Pack of 3", 45),
];
const byId = Object.fromEntries(PRODUCTS.map((p) => [p.id, p]));

/* ========================================================= */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const rupee = (n) => n.toLocaleString("en-IN");

// Safe storage (works even if the browser blocks it)
const store = {
  get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} },
};

// ---------- Bindings ----------
const waLink = `https://wa.me/${BUSINESS.whatsappNumber}`;
const hrefs = {
  tel: `tel:${BUSINESS.phone.replace(/\s/g, "")}`,
  whatsapp: waLink,
  directions: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(BUSINESS.mapQuery)}`,
};
$$("[data-bind]").forEach((el) => {
  const v = BUSINESS[el.dataset.bind];
  if (v !== undefined) el.textContent = v;
});
$$("[data-bind-href]").forEach((el) => (el.href = hrefs[el.dataset.bindHref]));
document.title = `${BUSINESS.name} | Chemist & General Store`;
$("#year").textContent = new Date().getFullYear();
$("#map").src = `https://maps.google.com/maps?q=${encodeURIComponent(BUSINESS.mapQuery)}&output=embed`;
$("#free-above").textContent = BUSINESS.freeDeliveryAbove;
const HL_LINKS = ["medicines", "grocery", "baby", "services"];
$("#highlights").innerHTML = BUSINESS.highlights
  .map((h, i) => (HL_LINKS[i] === "services" ? `<li><a href="#services">${h}</a></li>` : `<li><a href="#products" data-goto="${HL_LINKS[i]}">${h}</a></li>`))
  .join("");

// ---------- Toast ----------
let toastTimer;
function toast(msg) {
  const t = $("#toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove("show"), 1800);
}

/* =========================================================
   CART
   ========================================================= */
let cart = store.get("srcs_cart", {}); // { productId: qty }
Object.keys(cart).forEach((id) => !byId[id] && delete cart[id]);

function setQty(id, qty) {
  if (qty <= 0) delete cart[id];
  else cart[id] = Math.min(qty, 20);
  store.set("srcs_cart", cart);
  refreshCartUI();
}
const cartLines = () => Object.entries(cart).map(([id, q]) => ({ ...byId[id], qty: q }));

function bill() {
  const lines = cartLines();
  const items = lines.reduce((s, l) => s + l.qty, 0);
  const subtotal = lines.reduce((s, l) => s + l.price * l.qty, 0);
  const mrpTotal = lines.reduce((s, l) => s + l.mrp * l.qty, 0);
  const delivery = subtotal === 0 || subtotal >= BUSINESS.freeDeliveryAbove ? 0 : BUSINESS.deliveryFee;
  const handling = subtotal ? BUSINESS.handlingFee : 0;
  return { lines, items, subtotal, savings: mrpTotal - subtotal, delivery, handling, total: subtotal + delivery + handling };
}

function billHTML(b) {
  const need = BUSINESS.freeDeliveryAbove - b.subtotal;
  return `
    <div><span>Item total (${b.items})</span><span>₹${rupee(b.subtotal)}</span></div>
    <div><span>Delivery fee</span><span>${b.delivery ? "₹" + b.delivery : "FREE"}</span></div>
    ${need > 0 ? `<span class="hint">Add ₹${rupee(need)} more for free delivery</span>` : ""}
    <div><span>Handling charge</span><span>₹${b.handling}</span></div>
    ${b.savings > 0 ? `<div class="save"><span>You save</span><span>₹${rupee(b.savings)}</span></div>` : ""}
    <div class="tot"><span>To pay</span><span>₹${rupee(b.total)}</span></div>`;
}

function controlHTML(id) {
  const q = cart[id];
  return q
    ? `<div class="stepper"><button data-dec="${id}" aria-label="Remove one">−</button><span>${q}</span><button data-inc="${id}" aria-label="Add one">+</button></div>`
    : `<button class="add" data-inc="${id}">Add</button>`;
}

function refreshCartUI() {
  const b = bill();
  $("#cart-count").textContent = b.items;
  $("#bar-items").textContent = `${b.items} item${b.items === 1 ? "" : "s"}`;
  $("#bar-total").textContent = rupee(b.total);
  $("#cart-bar").hidden = b.items === 0 || !$("#drawer").hidden;
  // update every product control on the page
  $$("[data-ctl]").forEach((el) => (el.innerHTML = controlHTML(el.dataset.ctl)));
  renderCartItems();
}

// Any + / − / Add button anywhere on the page
document.addEventListener("click", (e) => {
  const inc = e.target.closest("[data-inc]");
  const dec = e.target.closest("[data-dec]");
  if (inc) {
    const id = inc.dataset.inc;
    const first = !cart[id];
    setQty(id, (cart[id] || 0) + 1);
    if (first) {
      toast(`Added ${byId[id].name}`);
      const cb = $("#cart-btn");
      cb.classList.remove("bump"); void cb.offsetWidth; cb.classList.add("bump");
    }
  }
  if (dec) setQty(dec.dataset.dec, (cart[dec.dataset.dec] || 0) - 1);
  if (inc || dec) return;
  const open = e.target.closest("[data-open]");
  if (open) openProduct(open.dataset.open);
});
document.addEventListener("keydown", (e) => {
  const open = e.target.closest && e.target.closest("[data-open]");
  if (open && (e.key === "Enter" || e.key === " ") && e.target === open) { e.preventDefault(); openProduct(open.dataset.open); }
});

/* =========================================================
   PRODUCT DETAIL
   ========================================================= */
let pdOpenId = null;
function openProduct(id) {
  const p = byId[id];
  if (!p) return;
  pdOpenId = id;
  const cat = CATEGORIES.find((c) => c.id === p.cat);
  const info = CAT_INFO[p.cat];
  const off = p.mrp > p.price ? Math.round((1 - p.price / p.mrp) * 100) : 0;
  $("#pd-ico").textContent = p.icon;
  $("#pd-cat").textContent = `${cat.icon} ${cat.name}`;
  $("#pd-name").textContent = p.name;
  $("#pd-size").textContent = p.size;
  $("#pd-price").innerHTML = `₹${rupee(p.price)}${off ? `<s>MRP ₹${rupee(p.mrp)}</s><em>${off}% OFF</em>` : ""}`;
  $("#pd-desc").textContent = info.desc;
  $("#pd-points").innerHTML = info.points.map((x) => `<li>${x}</li>`).join("");
  $("#pd-ctl").dataset.ctl = id;
  $("#pd-ctl").innerHTML = controlHTML(id);
  $("#pd-sim").innerHTML = PRODUCTS.filter((x) => x.cat === p.cat && x.id !== id)
    .slice(0, 4)
    .map((x) => `<button data-open="${x.id}"><span>${x.icon}</span>${x.name}<br /><b>₹${rupee(x.price)}</b></button>`)
    .join("");
  $("#pd").hidden = false;
  $("#pd-backdrop").hidden = false;
  document.body.style.overflow = "hidden";
}
function closeProduct() {
  $("#pd").hidden = true;
  $("#pd-backdrop").hidden = true;
  pdOpenId = null;
  if ($("#drawer").hidden) document.body.style.overflow = "";
}
$("#pd-close").addEventListener("click", closeProduct);
$("#pd-backdrop").addEventListener("click", closeProduct);
$("#pd-go").addEventListener("click", () => { closeProduct(); openDrawer("cart"); });

/* =========================================================
   CATALOGUE RENDER (filters + search)
   ========================================================= */
let activeCat = "all";
$("#filters").innerHTML =
  `<button class="chip active" data-cat="all">All</button>` +
  CATEGORIES.map((c) => `<button class="chip" data-cat="${c.id}">${c.icon} ${c.name}</button>`).join("");
$("#cat-tiles").innerHTML = CATEGORIES.map(
  (c) => `<button class="cat-tile" data-goto="${c.id}"><span class="ci">${c.icon}</span><b>${c.name}</b><small>${PRODUCTS.filter((p) => p.cat === c.id).length} items</small></button>`
).join("");

function selectCategory(cat, scroll = true) {
  activeCat = cat;
  $("#search").value = "";
  $$(".chip").forEach((c) => c.classList.toggle("active", c.dataset.cat === cat));
  $$(".cat-tile").forEach((c) => c.classList.toggle("active", c.dataset.goto === cat));
  renderCatalogue();
  if (scroll) {
    const target = $("#catalogue");
    window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - 110, behavior: "smooth" });
  }
}
$("#filters").addEventListener("click", (e) => {
  const btn = e.target.closest(".chip");
  if (btn) selectCategory(btn.dataset.cat, false);
});
// Any element with data-goto="<category>" opens that category
document.addEventListener("click", (e) => {
  const g = e.target.closest("[data-goto]");
  if (!g) return;
  e.preventDefault();
  setMenu(false);
  selectCategory(g.dataset.goto);
});
$("#search").addEventListener("input", renderCatalogue);

function itemHTML(p) {
  const off = p.mrp > p.price ? Math.round((1 - p.price / p.mrp) * 100) : 0;
  return `
    <article class="item" data-open="${p.id}" tabindex="0" aria-label="${p.name}, view details">
      <div class="item-ico">${off ? `<span class="off">${off}% OFF</span>` : ""}${p.icon}</div>
      <div class="item-name">${p.name}</div>
      <div class="item-size">${p.size}</div>
      <div class="item-foot">
        <span class="price">₹${rupee(p.price)}${off ? `<s>₹${rupee(p.mrp)}</s>` : ""}</span>
        <div data-ctl="${p.id}">${controlHTML(p.id)}</div>
      </div>
    </article>`;
}

function renderCatalogue() {
  const q = $("#search").value.trim().toLowerCase();
  let shown = 0;
  $("#catalogue").innerHTML = CATEGORIES.filter((c) => activeCat === "all" || c.id === activeCat)
    .map((c) => {
      const items = PRODUCTS.filter(
        (p) => p.cat === c.id && (!q || `${p.name} ${p.size} ${c.name}`.toLowerCase().includes(q))
      );
      if (!items.length) return "";
      shown += items.length;
      const rx =
        c.id === "medicines"
          ? `<div class="rx-note"><span>📄 <strong>Prescription medicines?</strong> Send a photo of your prescription on WhatsApp and we'll add it to your order.</span><a class="pill" href="${waLink}?text=${encodeURIComponent("Hello, I'd like to order medicines on my prescription (photo attached).")}" target="_blank" rel="noopener">Upload Rx</a></div>`
          : "";
      return `
        <section class="cat-block" id="cat-${c.id}">
          <div class="cat-title"><h3>${c.icon} ${c.name}</h3><span>${items.length} items</span></div>
          ${rx}
          <div class="items">${items.map(itemHTML).join("")}</div>
        </section>`;
    })
    .join("");
  $("#empty").hidden = shown > 0;
}
renderCatalogue();

/* =========================================================
   DRAWER: cart → checkout → order
   ========================================================= */
const drawer = $("#drawer"), backdrop = $("#backdrop");
function showStep(step) {
  ["cart", "details", "orders"].forEach((s) => ($("#step-" + s).hidden = s !== step));
  $("#drawer-title").textContent = { cart: "Your cart", details: "Checkout", orders: "My orders" }[step];
  if (step === "details") $("#bill-2").innerHTML = billHTML(bill());
  if (step === "orders") renderOrders();
}
function openDrawer(step = "cart") {
  drawer.hidden = false; backdrop.hidden = false;
  document.body.style.overflow = "hidden";
  showStep(step);
  refreshCartUI();
}
function closeDrawer() {
  drawer.hidden = true; backdrop.hidden = true;
  document.body.style.overflow = "";
  refreshCartUI();
}
$("#cart-btn").addEventListener("click", () => openDrawer("cart"));
$("#cart-bar").addEventListener("click", () => openDrawer("cart"));
$("#orders-btn").addEventListener("click", () => openDrawer("orders"));
$("#drawer-close").addEventListener("click", closeDrawer);
backdrop.addEventListener("click", closeDrawer);
$("#back-to-cart").addEventListener("click", () => showStep("cart"));
$("#to-checkout").addEventListener("click", () => bill().items && showStep("details"));

function renderCartItems() {
  const b = bill();
  if (!b.items) {
    $("#cart-items").innerHTML = `<div class="c-empty"><b>Your cart is empty</b>Add medicines, groceries and essentials to get started.</div>`;
    $("#bill").innerHTML = "";
    $("#to-checkout").hidden = true;
    return;
  }
  $("#to-checkout").hidden = false;
  $("#cart-items").innerHTML = b.lines
    .map(
      (l) => `
      <div class="c-row">
        <div class="ic">${l.icon}</div>
        <div><div class="nm">${l.name}</div><div class="sz">${l.size} · ₹${rupee(l.price * l.qty)}</div></div>
        <div data-ctl="${l.id}">${controlHTML(l.id)}</div>
      </div>`
    )
    .join("");
  $("#bill").innerHTML = billHTML(b);
}

// Restore saved address
const savedAddr = store.get("srcs_addr", null);
if (savedAddr) Object.entries(savedAddr).forEach(([k, v]) => { const el = $(`#step-details [name="${k}"]`); if (el && el.type !== "radio") el.value = v; });

$("#step-details").addEventListener("submit", (e) => {
  e.preventDefault();
  const form = e.target, msg = $("#checkout-msg");
  if (!form.checkValidity()) {
    msg.textContent = "Please fill in all details with a valid phone number.";
    msg.className = "form-msg error";
    form.reportValidity();
    return;
  }
  const d = Object.fromEntries(new FormData(form));
  store.set("srcs_addr", { name: d.name, phone: d.phone, address: d.address, area: d.area });
  const b = bill();
  const order = {
    id: "SR" + Date.now().toString().slice(-6),
    createdAt: Date.now(),
    customer: d,
    lines: b.lines.map(({ id, name, size, icon, price, qty }) => ({ id, name, size, icon, price, qty })),
    totals: { items: b.items, subtotal: b.subtotal, delivery: b.delivery, handling: b.handling, total: b.total, savings: b.savings },
    rider: RIDERS[Math.floor(Math.random() * RIDERS.length)],
  };
  const orders = store.get("srcs_orders", []);
  orders.unshift(order);
  store.set("srcs_orders", orders.slice(0, 20));
  cart = {};
  store.set("srcs_cart", cart);
  msg.textContent = "";
  closeDrawer();
  openTracker(order);
});

function renderOrders() {
  const orders = store.get("srcs_orders", []);
  $("#orders-list").innerHTML = orders.length
    ? orders
        .map((o) => {
          const st = stageOf(o);
          return `<div class="o-row"><div><b>#${o.id}</b><br /><span class="small">${new Date(o.createdAt).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" })} · ₹${rupee(o.totals.total)}</span><br /><span>${STAGES[st.index].title}</span></div><button class="pill pill-small" data-track="${o.id}">Track</button></div>`;
        })
        .join("")
    : `<div class="c-empty"><b>No orders yet</b>Your orders will appear here.</div>`;
}
$("#orders-list").addEventListener("click", (e) => {
  const b = e.target.closest("[data-track]");
  if (!b) return;
  const o = store.get("srcs_orders", []).find((x) => x.id === b.dataset.track);
  if (o) { closeDrawer(); openTracker(o); }
});

/* =========================================================
   ORDER TRACKING (simulated, like quick-commerce apps)
   Each stage lasts a few seconds so the whole journey can be demoed.
   ========================================================= */
const RIDERS = [
  { name: "Ravi Kumar", vehicle: "Scooter · UP 80 AB 1234", rating: "4.8" },
  { name: "Amit Singh", vehicle: "Bike · UP 80 CX 5678", rating: "4.9" },
  { name: "Suresh Yadav", vehicle: "Scooter · UP 80 PQ 9012", rating: "4.7" },
];
const STAGES = [
  { title: "Order placed", sub: "We've received your order", secs: 5 },
  { title: "Order confirmed", sub: "The store has accepted your order", secs: 6 },
  { title: "Packing your items", sub: "Your items are being picked and packed", secs: 10 },
  { title: "Rider assigned", sub: "Your delivery partner is picking up the order", secs: 6 },
  { title: "Out for delivery", sub: "On the way to your address", secs: 24 },
  { title: "Delivered", sub: "Enjoy! Thank you for ordering", secs: 0 },
];
const TOTAL_SECS = STAGES.reduce((s, x) => s + x.secs, 0);

function stageOf(order) {
  const elapsed = (Date.now() - order.createdAt) / 1000;
  let t = 0;
  for (let i = 0; i < STAGES.length; i++) {
    if (i === STAGES.length - 1 || elapsed < t + STAGES[i].secs) {
      return { index: i, within: STAGES[i].secs ? (elapsed - t) / STAGES[i].secs : 1, elapsed };
    }
    t += STAGES[i].secs;
  }
}

let trackTimer = null;
const route = document.getElementById("route");
const routeLen = route.getTotalLength();

function openTracker(order) {
  $("#tracker").hidden = false;
  document.body.style.overflow = "hidden";
  $("#trk-id").textContent = `Order #${order.id}`;
  $("#rider-name").textContent = `${order.rider.name} ★ ${order.rider.rating}`;
  $("#rider-info").textContent = `${order.rider.vehicle} · Your delivery partner`;
  $("#rider-call").onclick = () => toast("Demo: calling the rider is simulated");
  const t = order.totals;
  $("#trk-summary").innerHTML =
    order.lines.map((l) => `<div><span>${l.icon} ${l.name} × ${l.qty}</span><span>₹${rupee(l.price * l.qty)}</span></div>`).join("") +
    `<div style="margin-top:8px;font-weight:700"><span>Total (${order.customer.pay})</span><span>₹${rupee(t.total)}</span></div>
     <div><span>Deliver to</span><span>${order.customer.address}, ${order.customer.area}</span></div>`;
  clearInterval(trackTimer);
  const tick = () => {
    const st = stageOf(order);
    const done = st.index === STAGES.length - 1;
    $("#trk-status").textContent = STAGES[st.index].title;
    // ETA: scale demo seconds to real-looking minutes
    const remaining = Math.max(0, TOTAL_SECS - st.elapsed);
    const etaSecs = Math.round((remaining / TOTAL_SECS) * BUSINESS.etaMinutes * 60);
    $("#trk-eta").textContent = done ? "Arrived" : `${Math.floor(etaSecs / 60)}:${String(etaSecs % 60).padStart(2, "0")} min`;
    $("#trk-progress").style.width = `${Math.min(100, (st.elapsed / TOTAL_SECS) * 100)}%`;
    $("#trk-steps").innerHTML = STAGES.map(
      (s, i) => `<li class="${i < st.index || done ? "done" : i === st.index ? "now" : ""}"><b>${s.title}</b><small>${s.sub}</small></li>`
    ).join("");
    $("#trk-rider").hidden = st.index < 3;
    // Rider position on the map
    const frac = st.index < 4 ? 0 : st.index === 4 ? st.within : 1;
    const pt = route.getPointAtLength(frac * routeLen);
    $("#rider-dot").setAttribute("transform", `translate(${pt.x} ${pt.y})`);
    if (done) clearInterval(trackTimer);
  };
  tick();
  trackTimer = setInterval(tick, 1000);
}
$("#tracker-close").addEventListener("click", () => {
  $("#tracker").hidden = true;
  document.body.style.overflow = "";
  clearInterval(trackTimer);
});

/* =========================================================
   SERVICES, REVIEWS, WHATSAPP FORM
   ========================================================= */
$("#services-grid").innerHTML = BUSINESS.services
  .map(
    (s, i) => `
    <div class="num-item reveal">
      <span class="num">${i + 1}</span>
      <h3>${s.title}</h3>
      <div><span class="kicker">${s.kicker}</span><p>${s.desc}</p></div>
    </div>`
  )
  .join("");

if (BUSINESS.reviews.length) {
  $("#reviews").hidden = false;
  $("#reviews-grid").innerHTML = BUSINESS.reviews
    .map((r) => `<div class="review"><p>“${r.text}”</p><strong>— ${r.author}</strong></div>`)
    .join("");
}

$("#cat-select").innerHTML =
  `<option value="">Choose a category</option>` + CATEGORIES.map((c) => `<option>${c.name}</option>`).join("");
$("#order-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const form = e.target, msg = $("#form-msg");
  if (!form.checkValidity()) {
    msg.textContent = "Please fill in all required fields with a valid phone number.";
    msg.className = "form-msg error";
    form.reportValidity();
    return;
  }
  const d = Object.fromEntries(new FormData(form));
  const text =
    `Hello ${BUSINESS.name}, I'd like to order:\n` +
    `Name: ${d.name}\nPhone: ${d.phone}\nCategory: ${d.category}\nItems: ${d.items}\n` +
    `${d.mode}${d.area ? ` - ${d.area}` : ""}`;
  window.open(`${waLink}?text=${encodeURIComponent(text)}`, "_blank");
  msg.textContent = "Opening WhatsApp with your order…";
  msg.className = "form-msg";
  form.reset();
});

/* =========================================================
   MENU, HEADER, TICKER, ANIMATIONS
   ========================================================= */
const menuBtn = $(".menu-btn"), overlay = $("#overlay");
function setMenu(open) {
  overlay.hidden = !open;
  document.body.classList.toggle("menu-open", open);
  document.body.style.overflow = open ? "hidden" : "";
  menuBtn.textContent = open ? "Close" : "Menu";
  menuBtn.setAttribute("aria-expanded", open);
}
menuBtn.addEventListener("click", () => setMenu(overlay.hidden));
$("#overlay-orders").addEventListener("click", (e) => { e.preventDefault(); setMenu(false); openDrawer("orders"); });
$$(".overlay a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
document.addEventListener("keydown", (e) => {
  if (e.key !== "Escape") return;
  setMenu(false);
  if (!$("#pd").hidden) closeProduct();
  else if (!drawer.hidden) closeDrawer();
});

const header = $(".header");
const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 40);
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

const tickerHTML = CATEGORIES.map((c) => `<span><a href="#products" data-goto="${c.id}">${c.name}</a></span>`).join("") + `<span>15-minute delivery</span><span>Genuine medicines</span>`;
$("#ticker").innerHTML = tickerHTML + tickerHTML;

$$(".split").forEach((el) => {
  el.innerHTML = el.textContent
    .trim()
    .split(/\s+/)
    .map((w, i) => `<span class="w"><span style="transition-delay:${Math.min(i * 40, 900)}ms">${w}</span></span>`)
    .join(" ");
});
const io = new IntersectionObserver(
  (entries) => entries.forEach((e) => e.isIntersecting && (e.target.classList.add("in"), io.unobserve(e.target))),
  { threshold: 0.15 }
);
$$(".split, .reveal").forEach((el) => io.observe(el));

refreshCartUI();

// Resume tracking an order that's still on its way
const live = store.get("srcs_orders", []).find((o) => stageOf(o).index < STAGES.length - 1);
if (live) setTimeout(() => toast(`Order #${live.id} is on its way. Tap Orders to track.`), 1200);
