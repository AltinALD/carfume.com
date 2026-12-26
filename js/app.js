const IG_URL = "https://www.instagram.com/carfume.ks/";
const CART_KEY = "carfume_cart_v1";
const LANG_KEY = "carfume_lang";

const products = [
  {
    id: "fresh-linen-diffuser",
    category: "diffuser",
    price: 12,
    image: "images/fresh-linen.png",
    pos: "pos-left",
    badge: { sq: "Klasik", en: "Classic" },
    name: { sq: "Comforting Fresh Linen", en: "Comforting Fresh Linen" },
    format: { sq: "Diffuser i varur", en: "Hanging diffuser" },
    notes: { sq: "Pambuk · lule të buta · freski e pastër", en: "Cotton · soft florals · clean freshness" },
    description: {
      sq: "Aromë e pastër dhe qetësuese, si çarçafë të sapo larë. Shishe blu e pikturuar me dorë dhe kapak druri. Varet në pasqyrë dhe zgjat deri në 2 muaj.",
      en: "A clean, calming scent like freshly washed linen. Hand-painted blue bottle with a carved wooden lid. Hangs from the mirror and lasts up to 2 months."
    }
  },
  {
    id: "fresh-linen-surge",
    category: "surge",
    price: 12,
    image: "images/fresh-linen.png",
    pos: "pos-right",
    badge: { sq: "Surge", en: "Surge" },
    name: { sq: "Fresh Linen Surge", en: "Fresh Linen Surge" },
    format: { sq: "Spray 400ml", en: "400ml spray" },
    notes: { sq: "Pambuk · myshk i bardhë · lule të buta", en: "Cotton · white musk · soft florals" },
    description: {
      sq: "Spray me fuqi të lartë për makinë, rroba, divan dhe shtëpi. Një spërkatje e shkurtër mbush ambientin me freski të pastër.",
      en: "High-power spray for the car, clothes, sofa and home. One short burst fills the space with clean freshness."
    }
  },
  {
    id: "cherry-diffuser",
    category: "diffuser",
    price: 12,
    image: "images/cherry-lifestyle.png",
    pos: "pos-center",
    badge: { sq: "Popullore", en: "Popular" },
    name: { sq: "Cherry Euphoria", en: "Cherry Euphoria" },
    format: { sq: "Diffuser i varur", en: "Hanging diffuser" },
    notes: { sq: "Qershi e pjekur · ëmbëlsi e ngrohtë", en: "Ripe cherry · warm sweetness" },
    description: {
      sq: "Shpërthim i ëmbël qershie, i gjallë dhe lozonjar. Shishe e kuqe gjeometrike që duket si bizhuteri në pasqyrë.",
      en: "A juicy cherry burst, playful and bright. The red geometric bottle looks like jewellery on the mirror."
    }
  },
  {
    id: "cherry-surge",
    category: "surge",
    price: 12,
    image: "images/cherry-orchid-sprays.png",
    pos: "pos-left",
    badge: { sq: "Surge", en: "Surge" },
    name: { sq: "Cherry Euphoria Surge", en: "Cherry Euphoria Surge" },
    format: { sq: "Spray 400ml", en: "400ml spray" },
    notes: { sq: "Qershi · ëmbëlsi e butë", en: "Cherry · soft sweetness" },
    description: {
      sq: "I njëjti shpirt Cherry Euphoria, në kanaçe Surge. Ideal kur do aromë të menjëhershme në makinë ose në shtëpi.",
      en: "The same Cherry Euphoria spirit in a Surge can. Ideal when you want instant scent in the car or at home."
    }
  },
  {
    id: "dark-opium",
    category: "diffuser",
    price: 12,
    image: "images/opium-bossy.png",
    pos: "pos-left",
    badge: { sq: "Inspired", en: "Inspired" },
    name: { sq: "Dark Opium", en: "Dark Opium" },
    format: { sq: "Diffuser i varur", en: "Hanging diffuser" },
    notes: { sq: "Kafe e zezë · vanilje · lule", en: "Black coffee · vanilla · florals" },
    description: {
      sq: "I frymëzuar nga parfumi ikonik. Kafe e pasur, vanilje kremoze dhe një kthesë florale. Shishe rozë, misterioze dhe elegante.",
      en: "Inspired by the iconic perfume. Rich coffee, creamy vanilla and a floral twist. A mysterious pink bottle with real presence."
    }
  },
  {
    id: "bossy-diffuser",
    category: "diffuser",
    price: 12,
    image: "images/opium-bossy.png",
    pos: "pos-right",
    badge: { sq: "Inspired", en: "Inspired" },
    name: { sq: "Bossy", en: "Bossy" },
    format: { sq: "Diffuser i varur", en: "Hanging diffuser" },
    notes: { sq: "Mollë · kanellë · dru sandali", en: "Apple · cinnamon · sandalwood" },
    description: {
      sq: "I frymëzuar nga aftershave-i i njohur. I freskët, drunor dhe i sigurt. Shishe blu e pastër me kapak druri.",
      en: "Inspired by the popular aftershave. Fresh, woody and confident. Clear blue bottle with a carved wooden lid."
    }
  },
  {
    id: "bossy-surge",
    category: "surge",
    price: 12,
    image: "images/bossy-spray.png",
    pos: "pos-center",
    badge: { sq: "Surge", en: "Surge" },
    name: { sq: "Bossy Surge", en: "Bossy Surge" },
    format: { sq: "Spray 400ml", en: "400ml spray" },
    notes: { sq: "Mollë · erëza · dru", en: "Apple · spice · woods" },
    description: {
      sq: "Bossy në format spray. Një spërkatje dhe kabina merr karakter: e freskët, e ngrohtë dhe mashkullore.",
      en: "Bossy in spray form. One burst and the cabin takes on character: fresh, warm and masculine."
    }
  },
  {
    id: "black-orchid-surge",
    category: "surge",
    price: 12,
    image: "images/cherry-orchid-sprays.png",
    pos: "pos-right",
    badge: { sq: "Inspired", en: "Inspired" },
    name: { sq: "Black Orchid Surge", en: "Black Orchid Surge" },
    format: { sq: "Spray 400ml", en: "400ml spray" },
    notes: { sq: "Orkide e zezë · erëza të ngrohta", en: "Black orchid · warm spice" },
    description: {
      sq: "I frymëzuar nga parfumi i njohur. I errët, luksoz dhe sensual. Për ata që duan aromë me peshë.",
      en: "Inspired by the popular perfume. Dark, luxurious and sensual. For anyone who wants a scent with weight."
    }
  },
  {
    id: "vanilla-diffuser",
    category: "diffuser",
    price: 12,
    image: "images/soothing-vanilla.jpg",
    pos: "pos-right",
    badge: { sq: "E re", en: "New" },
    name: { sq: "Soothing Vanilla", en: "Soothing Vanilla" },
    format: { sq: "Diffuser i varur", en: "Hanging diffuser" },
    notes: { sq: "Vanilje kremoze · ëmbëlsi e butë", en: "Creamy vanilla · soft sweetness" },
    description: {
      sq: "E ngrohtë, e qetë dhe elegante. Shishe e bardhë mat me kapak druri. Aroma që e kthen udhëtimin në pauzë.",
      en: "Warm, calm and elegant. Matte white bottle with a wooden lid. The scent that turns the drive into a pause."
    }
  },
  {
    id: "vanilla-surge",
    category: "surge",
    price: 12,
    image: "images/soothing-vanilla.jpg",
    pos: "pos-left",
    badge: { sq: "Surge", en: "Surge" },
    name: { sq: "Soothing Vanilla Surge", en: "Soothing Vanilla Surge" },
    format: { sq: "Spray 400ml", en: "400ml spray" },
    notes: { sq: "Vanilje · ëmbëlsi kremoze", en: "Vanilla · creamy sweetness" },
    description: {
      sq: "Një prekje ëmbëlsie magjepsëse. Spray Surge për makinë dhe ambient, me vanilje të butë që zgjat.",
      en: "A captivating touch of sweetness. Surge spray for car and room, with soft vanilla that lasts."
    }
  },
  {
    id: "mini-eggs",
    category: "gift",
    price: 22,
    image: "images/mini-eggs.png",
    pos: "pos-center",
    badge: { sq: "Dhuratë", en: "Gift" },
    name: { sq: "Mini Eggs Gift Set", en: "Mini Eggs Gift Set" },
    format: { sq: "Diffuser + Surge", en: "Diffuser + Surge" },
    notes: { sq: "Çokollatë qumështi · vanilje · mjaltë", en: "Milk chocolate · vanilla · honey" },
    description: {
      sq: "Set dhuratë me diffuser Mini Eggs dhe Surge. Paketim gati për dhurim, me fjongo dhe kartë. Aromë e ëmbël, sezonale dhe e paharrueshme.",
      en: "Gift set with Mini Eggs diffuser and Surge. Ready-to-give packaging with ribbon and tag. Sweet, seasonal and memorable."
    }
  }
];

const i18n = {
  sq: {
    "pitch.bar": "Pamje pitch · çmimet janë shembull dhe mund të ndryshohen",
    "nav.shop": "Dyqani",
    "nav.ritual": "Si përdoret",
    "nav.story": "Historia",
    "nav.order": "Porosit",
    "hero.eyebrow": "UK Crafted Scents · Kosovë",
    "hero.title1": "Aroma që",
    "hero.title2": "e bën makinën tënde.",
    "hero.sub": "Diffuserë xhami dhe spray Surge, të punuar në Mbretërinë e Bashkuar. Jetëgjatësi deri në 2 muaj. Transport kudo në Kosovë.",
    "hero.ctaShop": "Shiko koleksionin",
    "hero.ctaIg": "Porosit në Instagram",
    "hero.statFollowers": "ndjekës në Instagram",
    "hero.statMonths": "muaj aromë",
    "hero.statUk": "i punuar në UK",
    "trust.t1": "UK crafted",
    "trust.p1": "Aroma të dizajnuara dhe të prodhuara në UK.",
    "trust.t2": "Deri në 2 muaj",
    "trust.p2": "Diffuseri i varur zgjat shumë më tepër se kartoni klasik.",
    "trust.t3": "Transport në Kosovë",
    "trust.p3": "Dërgesë kudo në Kosovë. Porosia mbyllet në DM.",
    "trust.t4": "Xham & dru",
    "trust.p4": "Shishe gjeometrike me kapak druri, e ripërdorshme.",
    "shop.eyebrow": "Koleksioni",
    "shop.title": "Zgjidh aromën e udhëtimit",
    "shop.desc": "Diffuserë të varur, spray Surge 400ml dhe sete dhuratë. Shto në shportë dhe dërgo porosinë në Instagram.",
    "shop.all": "Të gjitha",
    "shop.diffusers": "Diffuserë",
    "shop.surge": "Surge spray",
    "shop.gifts": "Dhurata",
    "ritual.eyebrow": "Rituali",
    "ritual.title": "Një kthesë. Pastaj rruga.",
    "ritual.lead": "Carfume nuk është karton. Është një objekt që rri në pasqyrë dhe lëshon aromë kur ti e zgjon.",
    "ritual.s1t": "Hape kapakun",
    "ritual.s1d": "Hiq tapën plastike dhe vendose sërish kapakun e drurit.",
    "ritual.s2t": "Ktheje butësisht",
    "ritual.s2d": "Një kthesë e shkurtër e lag kapakun dhe zgjon aromën.",
    "ritual.s3t": "Vare në pasqyrë",
    "ritual.s3d": "Kordoni përshtatet në çdo makinë. Përsërite kur aroma zbehet.",
    "story.eyebrow": "Carfume.ks",
    "story.title": "Aroma UK, e sjellë në Kosovë.",
    "story.p1": "Carfume.ks sjell aromatizues luksozë për makinë: diffuserë të varur dhe spray Surge me fuqi të lartë. Koleksioni përfshin klasikë si Fresh Linen, Cherry Euphoria dhe Soothing Vanilla, plus aroma të frymëzuara nga parfume ikonike.",
    "story.p2": "Faqja e Instagramit ka 34.7 mijë ndjekës. Porositë merren në DM, me transport kudo në Kosovë. Kjo platformë është ndërtuar si pitch: dyqan modern, dygjuhësh, gati për t’u treguar klientëve dhe partnerëve.",
    "story.pill1": "Porosi në DM",
    "story.pill2": "SQ / EN",
    "story.pill3": "Shportë live",
    "look.eyebrow": "Lookbook",
    "look.title": "Në makinë, jo vetëm në raft.",
    "order.eyebrow": "Porosia",
    "order.title": "Mbylle shportën në Instagram.",
    "order.desc": "Shto produktet, kopjo përmbledhjen dhe dërgoje në DM te @carfume.ks. Transporti konfirmohet aty.",
    "order.ctaCart": "Hap shportën",
    "footer.tag": "UK Crafted Scents · Kosovë",
    "footer.note": "Pitch commerce · çmimet janë shembull · porositë reale bëhen në Instagram",
    "cart.title": "Shporta",
    "cart.total": "Totali",
    "cart.hint": "Pagesa dhe transporti merren vesh në Instagram DM.",
    "cart.checkout": "Kopjo porosinë & hap Instagram",
    "cart.empty": "Shporta është bosh.",
    "modal.add": "Shto në shportë",
    "product.add": "Shto",
    "product.view": "Detaje",
    "toast.added": "U shtua në shportë",
    "toast.copied": "Porosia u kopjua. Ngjite në DM.",
    "toast.empty": "Shto të paktën një produkt."
  },
  en: {
    "pitch.bar": "Pitch preview · prices are samples and can be changed",
    "nav.shop": "Shop",
    "nav.ritual": "How to use",
    "nav.story": "Story",
    "nav.order": "Order",
    "hero.eyebrow": "UK Crafted Scents · Kosovo",
    "hero.title1": "The scent that",
    "hero.title2": "makes the car yours.",
    "hero.sub": "Glass hanging diffusers and Surge sprays, crafted in the UK. Lasts up to 2 months. Delivery across Kosovo.",
    "hero.ctaShop": "Shop the collection",
    "hero.ctaIg": "Order on Instagram",
    "hero.statFollowers": "Instagram followers",
    "hero.statMonths": "months of scent",
    "hero.statUk": "crafted in the UK",
    "trust.t1": "UK crafted",
    "trust.p1": "Fragrances designed and made in the UK.",
    "trust.t2": "Up to 2 months",
    "trust.p2": "The hanging diffuser lasts far longer than a classic card.",
    "trust.t3": "Kosovo delivery",
    "trust.p3": "Shipped anywhere in Kosovo. Orders close in DM.",
    "trust.t4": "Glass & wood",
    "trust.p4": "Geometric bottle with a wooden lid, made to be reused.",
    "shop.eyebrow": "Collection",
    "shop.title": "Choose the scent of the drive",
    "shop.desc": "Hanging diffusers, 400ml Surge sprays and gift sets. Add to cart and send the order on Instagram.",
    "shop.all": "All",
    "shop.diffusers": "Diffusers",
    "shop.surge": "Surge spray",
    "shop.gifts": "Gifts",
    "ritual.eyebrow": "The ritual",
    "ritual.title": "One tip. Then the road.",
    "ritual.lead": "Carfume is not a cardboard tree. It is an object that lives on the mirror and releases scent when you wake it.",
    "ritual.s1t": "Open the lid",
    "ritual.s1d": "Remove the plastic cork and put the wooden lid back on.",
    "ritual.s2t": "Tip it gently",
    "ritual.s2d": "A short tip soaks the lid and wakes the fragrance.",
    "ritual.s3t": "Hang it up",
    "ritual.s3d": "The cord fits any car. Repeat when the scent fades.",
    "story.eyebrow": "Carfume.ks",
    "story.title": "UK scent, brought to Kosovo.",
    "story.p1": "Carfume.ks brings luxury car fragrance: hanging diffusers and high-power Surge sprays. The collection includes classics like Fresh Linen, Cherry Euphoria and Soothing Vanilla, plus scents inspired by iconic perfumes.",
    "story.p2": "The Instagram page has 34.7k followers. Orders come in by DM, with delivery across Kosovo. This platform is built as a pitch: a modern bilingual shop, ready to show clients and partners.",
    "story.pill1": "Order in DM",
    "story.pill2": "SQ / EN",
    "story.pill3": "Live cart",
    "look.eyebrow": "Lookbook",
    "look.title": "In the car, not only on the shelf.",
    "order.eyebrow": "Order",
    "order.title": "Close the cart on Instagram.",
    "order.desc": "Add the products, copy the summary and send it in DM to @carfume.ks. Delivery is confirmed there.",
    "order.ctaCart": "Open cart",
    "footer.tag": "UK Crafted Scents · Kosovo",
    "footer.note": "Pitch commerce · sample prices · real orders happen on Instagram",
    "cart.title": "Cart",
    "cart.total": "Total",
    "cart.hint": "Payment and delivery are arranged in Instagram DM.",
    "cart.checkout": "Copy order & open Instagram",
    "cart.empty": "Your cart is empty.",
    "modal.add": "Add to cart",
    "product.add": "Add",
    "product.view": "Details",
    "toast.added": "Added to cart",
    "toast.copied": "Order copied. Paste it in DM.",
    "toast.empty": "Add at least one product."
  }
};

let lang = localStorage.getItem(LANG_KEY) || "sq";
let filter = "all";
let cart = loadCart();
let activeProduct = null;

const els = {
  grid: document.getElementById("productGrid"),
  cartBtn: document.getElementById("cartBtn"),
  cartCount: document.getElementById("cartCount"),
  cartDrawer: document.getElementById("cartDrawer"),
  cartItems: document.getElementById("cartItems"),
  cartTotal: document.getElementById("cartTotal"),
  cartClose: document.getElementById("cartClose"),
  overlay: document.getElementById("overlay"),
  checkoutBtn: document.getElementById("checkoutBtn"),
  orderCartBtn: document.getElementById("orderCartBtn"),
  modal: document.getElementById("productModal"),
  modalClose: document.getElementById("modalClose"),
  modalImage: document.getElementById("modalImage"),
  modalCat: document.getElementById("modalCat"),
  modalTitle: document.getElementById("modalTitle"),
  modalDesc: document.getElementById("modalDesc"),
  modalNotes: document.getElementById("modalNotes"),
  modalPrice: document.getElementById("modalPrice"),
  modalAdd: document.getElementById("modalAdd"),
  toast: document.getElementById("toast"),
  menuToggle: document.getElementById("menuToggle"),
  mobileNav: document.getElementById("mobileNav")
};

function loadCart() {
  try {
    return JSON.parse(localStorage.getItem(CART_KEY)) || [];
  } catch {
    return [];
  }
}

function saveCart() {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

function t(key) {
  return i18n[lang][key] || key;
}

function money(value) {
  return `${value.toFixed(2)}€`;
}

function applyI18n() {
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach((node) => {
    node.textContent = t(node.dataset.i18n);
  });
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.classList.toggle("is-active", btn.dataset.lang === lang);
  });
  renderProducts();
  renderCart();
  if (activeProduct) fillModal(activeProduct);
}

function renderProducts() {
  const list = products.filter((item) => filter === "all" || item.category === filter);
  els.grid.innerHTML = list.map((item) => `
    <article class="product-card">
      <div class="product-media" data-open="${item.id}">
        <img class="${item.pos}" src="${item.image}" alt="${item.name[lang]}">
        <span class="badge">${item.badge[lang]}</span>
      </div>
      <div class="product-body">
        <p class="product-meta">${item.format[lang]}</p>
        <h3 data-open="${item.id}">${item.name[lang]}</h3>
        <p>${item.notes[lang]}</p>
        <div class="product-foot">
          <strong>${money(item.price)}</strong>
          <button type="button" class="btn btn-dark" data-add="${item.id}">${t("product.add")}</button>
        </div>
      </div>
    </article>
  `).join("");
}

function renderCart() {
  const count = cart.reduce((sum, row) => sum + row.qty, 0);
  const total = cart.reduce((sum, row) => {
    const product = products.find((item) => item.id === row.id);
    return sum + (product ? product.price * row.qty : 0);
  }, 0);

  els.cartCount.textContent = String(count);
  els.cartTotal.textContent = money(total);

  if (!cart.length) {
    els.cartItems.innerHTML = `<p class="empty-cart">${t("cart.empty")}</p>`;
    return;
  }

  els.cartItems.innerHTML = cart.map((row) => {
    const product = products.find((item) => item.id === row.id);
    if (!product) return "";
    return `
      <div class="cart-row">
        <img class="${product.pos}" src="${product.image}" alt="">
        <div>
          <strong>${product.name[lang]}</strong>
          <div class="product-meta">${product.format[lang]}</div>
          <div class="qty">
            <button type="button" data-qty="${product.id}" data-dir="-1">−</button>
            <span>${row.qty}</span>
            <button type="button" data-qty="${product.id}" data-dir="1">+</button>
          </div>
        </div>
        <strong>${money(product.price * row.qty)}</strong>
      </div>
    `;
  }).join("");
}

function addToCart(id) {
  const row = cart.find((item) => item.id === id);
  if (row) row.qty += 1;
  else cart.push({ id, qty: 1 });
  saveCart();
  renderCart();
  showToast(t("toast.added"));
}

function changeQty(id, dir) {
  const row = cart.find((item) => item.id === id);
  if (!row) return;
  row.qty += dir;
  if (row.qty <= 0) cart = cart.filter((item) => item.id !== id);
  saveCart();
  renderCart();
}

function openCart() {
  els.cartDrawer.hidden = false;
  els.overlay.hidden = false;
}

function closeCart() {
  els.cartDrawer.hidden = true;
  if (els.modal.hidden) els.overlay.hidden = true;
}

function fillModal(product) {
  els.modalImage.src = product.image;
  els.modalImage.className = product.pos;
  els.modalImage.alt = product.name[lang];
  els.modalCat.textContent = product.format[lang];
  els.modalTitle.textContent = product.name[lang];
  els.modalDesc.textContent = product.description[lang];
  els.modalNotes.textContent = product.notes[lang];
  els.modalPrice.textContent = money(product.price);
}

function openModal(id) {
  activeProduct = products.find((item) => item.id === id);
  if (!activeProduct) return;
  fillModal(activeProduct);
  els.modal.hidden = false;
  els.overlay.hidden = false;
}

function closeModal() {
  els.modal.hidden = true;
  activeProduct = null;
  if (els.cartDrawer.hidden) els.overlay.hidden = true;
}

function showToast(message) {
  els.toast.hidden = false;
  els.toast.textContent = message;
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => {
    els.toast.hidden = true;
  }, 2200);
}

function orderSummary() {
  const lines = cart.map((row) => {
    const product = products.find((item) => item.id === row.id);
    return `${row.qty} × ${product.name[lang]} (${product.format[lang]}) — ${money(product.price * row.qty)}`;
  });
  const total = cart.reduce((sum, row) => {
    const product = products.find((item) => item.id === row.id);
    return sum + product.price * row.qty;
  }, 0);
  const header = lang === "sq" ? "Porosi Carfume.ks" : "Carfume.ks order";
  return `${header}\n${lines.join("\n")}\n${t("cart.total")}: ${money(total)}`;
}

async function checkout() {
  if (!cart.length) {
    showToast(t("toast.empty"));
    return;
  }
  const text = orderSummary();
  try {
    await navigator.clipboard.writeText(text);
    showToast(t("toast.copied"));
  } catch {
    showToast(text);
  }
  window.open(IG_URL, "_blank", "noopener");
}

document.querySelectorAll(".lang-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    lang = btn.dataset.lang;
    localStorage.setItem(LANG_KEY, lang);
    applyI18n();
  });
});

document.getElementById("filters").addEventListener("click", (event) => {
  const btn = event.target.closest("[data-filter]");
  if (!btn) return;
  filter = btn.dataset.filter;
  document.querySelectorAll(".filter").forEach((node) => {
    node.classList.toggle("is-active", node === btn);
  });
  renderProducts();
});

els.grid.addEventListener("click", (event) => {
  const add = event.target.closest("[data-add]");
  const open = event.target.closest("[data-open]");
  if (add) addToCart(add.dataset.add);
  else if (open) openModal(open.dataset.open);
});

els.cartItems.addEventListener("click", (event) => {
  const btn = event.target.closest("[data-qty]");
  if (!btn) return;
  changeQty(btn.dataset.qty, Number(btn.dataset.dir));
});

els.cartBtn.addEventListener("click", openCart);
els.orderCartBtn.addEventListener("click", openCart);
els.cartClose.addEventListener("click", closeCart);
els.checkoutBtn.addEventListener("click", checkout);
els.modalClose.addEventListener("click", closeModal);
els.modalAdd.addEventListener("click", () => {
  if (activeProduct) addToCart(activeProduct.id);
});
els.overlay.addEventListener("click", () => {
  closeModal();
  closeCart();
});

els.menuToggle.addEventListener("click", () => {
  const open = els.mobileNav.hidden;
  els.mobileNav.hidden = !open;
  els.menuToggle.setAttribute("aria-expanded", String(open));
});

els.mobileNav.addEventListener("click", (event) => {
  if (event.target.tagName === "A") {
    els.mobileNav.hidden = true;
    els.menuToggle.setAttribute("aria-expanded", "false");
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeModal();
    closeCart();
  }
});

const heroVideo = document.getElementById("heroVideo");
if (heroVideo) {
  const startAtSharpFrame = () => {
    if (heroVideo.currentTime < 4) heroVideo.currentTime = 4.2;
    heroVideo.play().catch(() => {});
  };
  heroVideo.addEventListener("loadedmetadata", startAtSharpFrame);
  heroVideo.addEventListener("seeked", () => {
    if (heroVideo.paused) heroVideo.play().catch(() => {});
  });
}

applyI18n();
