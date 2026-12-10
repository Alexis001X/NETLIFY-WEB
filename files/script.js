// ===== Configuración del botón flotante de WhatsApp =====
const whatsappConfig = {
  enabled: true,
  phone: "593990000000", // Número en formato internacional sin "+" ni espacios
  label: "WhatsApp",
  defaultMessage: "Hola Ondas Móvil, quiero información sobre sus celulares disponibles."
};

function buildWhatsAppUrl(message = whatsappConfig.defaultMessage) {
  return `https://wa.me/${whatsappConfig.phone}?text=${encodeURIComponent(message)}`;
}

function initWhatsAppButton() {
  const waBtn = document.getElementById("whatsapp-float");
  if (!waBtn) return;
  if (!whatsappConfig.enabled) {
    waBtn.style.display = "none";
    return;
  }
  waBtn.href = buildWhatsAppUrl();
  const labelEl = waBtn.querySelector(".wa-label");
  if (labelEl) labelEl.textContent = whatsappConfig.label;
}

// ===== Catálogo de productos (12 equipos únicos) =====
const products = [
  {
    id: "nova-a1",
    name: "Nova A1",
    brand: "Nova Mobile",
    tier: "Económica",
    price: 129,
    specs: "6.5\" HD+ · 64 GB · Batería 5000 mAh",
    description: "Equipo ligero y confiable para redes sociales, mensajería y uso diario sin quedarte sin batería.",
    warranty: "12 meses de garantía",
    colors: ["Negro Grafito", "Azul Cobalto", "Verde Menta"],
    details: [
      "Pantalla: 6.5\" IPS HD+ (90 Hz)",
      "Procesador: Octa-Core 2.0 GHz",
      "Memoria: 4 GB RAM / 64 GB (expandible a 512 GB)",
      "Cámara: Dual 13 MP + 2 MP / Frontal 8 MP",
      "Batería: 5000 mAh con carga USB-C 18 W",
      "Conectividad: 4G LTE, Dual SIM, lector de huella lateral"
    ]
  },
  {
    id: "nova-a2",
    name: "Nova A2",
    brand: "Nova Mobile",
    tier: "Económica",
    price: 169,
    specs: "6.6\" HD+ · 128 GB · Cámara 50 MP",
    description: "Mayor almacenamiento y cámara de 50 MP para capturar fotos nítidas a un precio accesible.",
    warranty: "12 meses de garantía",
    colors: ["Negro Ónix", "Azul Pacífico"],
    details: [
      "Pantalla: 6.6\" LCD HD+ (90 Hz)",
      "Procesador: Helio G85 Octa-Core",
      "Memoria: 6 GB RAM / 128 GB internos",
      "Cámara: Principal 50 MP AI / Frontal 8 MP",
      "Batería: 5000 mAh con carga rápida 22.5 W",
      "Conectividad: 4G LTE, Wi-Fi Dual Band, NFC"
    ]
  },
  {
    id: "pulso-e3",
    name: "Pulso E3",
    brand: "Pulso Tech",
    tier: "Económica",
    price: 199,
    specs: "6.6\" FHD+ · 128 GB · Parlantes estéreo",
    description: "Pensado para streaming y clases o trabajo móvil con pantalla Full HD+ y sonido estéreo.",
    warranty: "12 meses de garantía",
    colors: ["Verde Bosque", "Negro Mate", "Blanco Perla"],
    details: [
      "Pantalla: 6.6\" IPS FHD+ (90 Hz)",
      "Procesador: Snapdragon 680",
      "Memoria: 6 GB RAM / 128 GB UFS 2.2",
      "Cámara: 50 MP + Ultra gran angular 8 MP",
      "Batería: 5000 mAh con carga 25 W",
      "Audio: Doble parlante estéreo + jack 3.5 mm"
    ]
  },
  {
    id: "orbe-m3",
    name: "Orbe M3",
    brand: "Orbe",
    tier: "Media",
    price: 299,
    specs: "6.7\" AMOLED · 128 GB · Carga rápida 45 W",
    description: "Colores vibrantes en panel AMOLED y carga rápida de 45 W para seguir tu ritmo todo el día.",
    warranty: "12 meses de garantía",
    colors: ["Azul Eléctrico", "Negro Carbono"],
    details: [
      "Pantalla: 6.7\" AMOLED FHD+ (120 Hz)",
      "Procesador: Dimensity 6100+ 5G",
      "Memoria: 8 GB RAM / 128 GB internos",
      "Cámara: 64 MP OIS + 8 MP + 2 MP / Frontal 16 MP",
      "Batería: 5000 mAh con carga rápida 45 W",
      "Resistencia: Certificación IP54 contra salpicaduras"
    ]
  },
  {
    id: "orbe-m5",
    name: "Orbe M5",
    brand: "Orbe",
    tier: "Media",
    price: 379,
    specs: "6.7\" AMOLED 120 Hz · 256 GB · 5G",
    description: "Fluidez total en juegos y multitarea con 256 GB de espacio y conectividad 5G.",
    warranty: "12 meses de garantía",
    colors: ["Verde Esmeralda", "Negro Titanio", "Blanco Nieve"],
    details: [
      "Pantalla: 6.7\" AMOLED 120 Hz, 1300 nits",
      "Procesador: Snapdragon 7s Gen 2",
      "Memoria: 8 GB RAM / 256 GB UFS 3.1",
      "Cámara: 50 MP Sony IMX882 con OIS / Frontal 32 MP",
      "Batería: 5100 mAh con carga rápida 67 W",
      "Conectividad: 5G, Wi-Fi 6, NFC, huella en pantalla"
    ]
  },
  {
    id: "zenit-5g",
    name: "Zenit S5",
    brand: "Zenit",
    tier: "Media",
    price: 429,
    specs: "6.55\" pOLED · 256 GB · Resistencia IP68",
    description: "Diseño ultradelgado resistente al agua y polvo, ideal para creadores de contenido en movimiento.",
    warranty: "12 meses de garantía",
    colors: ["Azul Marino", "Verde Jade"],
    details: [
      "Pantalla: 6.55\" pOLED curva (144 Hz)",
      "Procesador: Dimensity 7200 Ultra",
      "Memoria: 12 GB RAM / 256 GB internos",
      "Cámara: 50 MP OIS + Ultra angular 13 MP (4K 60fps)",
      "Batería: 4800 mAh con carga 68 W + inalámbrica 15 W",
      "Protección: IP68 sumergible y Gorilla Glass 5"
    ]
  },
  {
    id: "aura-v7",
    name: "Aura V7",
    brand: "Aura",
    tier: "Media",
    price: 469,
    specs: "6.78\" AMOLED · 256 GB · Estabilización Pro",
    description: "Especializado en retrato nocturno y video estabilizado con aro de luz inteligente trasero.",
    warranty: "12 meses de garantía",
    colors: ["Negro Estelar", "Azul Cielo", "Blanco Cristal"],
    details: [
      "Pantalla: 6.78\" AMOLED 1.5K (120 Hz)",
      "Procesador: Snapdragon 7 Gen 3",
      "Memoria: 12 GB RAM / 256 GB internos",
      "Cámara: 50 MP OIS + 50 MP Ultra angular / Frontal 50 MP AF",
      "Batería: 5500 mAh con carga FlashCharge 80 W",
      "Extras: eSIM compatible, Wi-Fi 6, Bluetooth 5.4"
    ]
  },
  {
    id: "cima-x",
    name: "Cima X",
    brand: "Cima",
    tier: "Alta",
    price: 749,
    specs: "6.8\" LTPO · 256 GB · Triple cámara 200 MP",
    description: "Potencia insignia con pantalla LTPO adaptativa y sensor de 200 MP para fotografía profesional.",
    warranty: "12 meses de garantía oficial",
    colors: ["Negro Obsidiana", "Azul Profundo"],
    details: [
      "Pantalla: 6.8\" LTPO AMOLED 1-120 Hz, 2600 nits",
      "Procesador: Snapdragon 8 Gen 3",
      "Memoria: 12 GB RAM LPDDR5X / 256 GB UFS 4.0",
      "Cámara: 200 MP OIS + Telefoto 3x 50 MP + Angular 12 MP",
      "Batería: 5000 mAh con carga 80 W e inalámbrica 30 W",
      "Construcción: Marco de aluminio y Gorilla Glass Victus 2"
    ]
  },
  {
    id: "cima-x-pro",
    name: "Cima X Pro",
    brand: "Cima",
    tier: "Alta",
    price: 999,
    specs: "6.9\" LTPO · 512 GB · Titanio · Carga 100 W",
    description: "Nuestro buque insignia en titanio con zoom periscópico 5x, 512 GB y carga completa en 26 minutos.",
    warranty: "12 meses de garantía VIP",
    colors: ["Titanio Negro", "Titanio Azul", "Verde Titanio"],
    details: [
      "Pantalla: 6.9\" LTPO QHD+ 120 Hz, 3000 nits",
      "Procesador: Snapdragon 8 Elite",
      "Memoria: 16 GB RAM / 512 GB UFS 4.0",
      "Cámara: 50 MP 1\" + Periscopio 5x 50 MP + Angular 50 MP",
      "Batería: 5400 mAh Silicio-Carbono, carga 100 W / 50 W inalámbrica",
      "Resistencia: Chasis de titanio, IP68, Wi-Fi 7"
    ]
  },
  {
    id: "vectra-fold",
    name: "Vectra Fold",
    brand: "Vectra",
    tier: "Alta",
    price: 1149,
    specs: "7.6\" Plegable AMOLED · 512 GB · Multitarea",
    description: "Formato plegable ultracompacto que se transforma en una tablet de 7.6 pulgadas para productividad.",
    warranty: "12 meses de garantía + 1 cambio de lámina",
    colors: ["Negro Carbono", "Azul Zafiro"],
    details: [
      "Pantallas: Externa 6.3\" OLED / Interna 7.6\" LTPO 120 Hz",
      "Procesador: Snapdragon 8 Gen 3",
      "Memoria: 12 GB RAM / 512 GB UFS 4.0",
      "Cámara: Triple 50 MP + Telefoto 3x + Angular 12 MP",
      "Batería: 4800 mAh con carga rápida 65 W",
      "Bisagra: Aleación de alta resistencia probada a 400,000 pliegues"
    ]
  },
  {
    id: "titan-gaming",
    name: "Titán R8 Gaming",
    brand: "Titán",
    tier: "Alta",
    price: 829,
    specs: "6.8\" 165 Hz · 512 GB · Gatillos táctiles",
    description: "Diseñado para gaming competitivo con refrigeración activa, gatillos ultrasónicos y tasa de 165 Hz.",
    warranty: "12 meses de garantía",
    colors: ["Negro Neón", "Blanco Cyber"],
    details: [
      "Pantalla: 6.8\" AMOLED 165 Hz sin bordes",
      "Procesador: Snapdragon 8 Gen 3 overclocked",
      "Memoria: 16 GB RAM / 512 GB UFS 4.0",
      "Refrigeración: Cámara de vapor 3D + ventilador integrado",
      "Batería: 6000 mAh con carga bypass y 80 W",
      "Extras: Gatillos táctiles 520 Hz, doble USB-C"
    ]
  },
  {
    id: "pixelis-pro",
    name: "Pixelis 9 Pro",
    brand: "Pixelis",
    tier: "Alta",
    price: 899,
    specs: "6.7\" Super Actua · 256 GB · IA fotográfica",
    description: "Experiencia Android pura con 7 años de actualizaciones y procesamiento fotográfico por inteligencia artificial.",
    warranty: "12 meses de garantía",
    colors: ["Verde Salvia", "Negro Mate", "Blanco Porcelana"],
    details: [
      "Pantalla: 6.7\" LTPO OLED 120 Hz (2800 nits)",
      "Procesador: Tensor G4 + chip de seguridad",
      "Memoria: 16 GB RAM / 256 GB internos",
      "Cámara: 50 MP + Telefoto 5x 48 MP + Angular 48 MP",
      "Batería: 5050 mAh con carga rápida 45 W e inalámbrica",
      "Soporte: 7 años de actualizaciones de sistema y seguridad"
    ]
  }
];

// ===== Tema claro / oscuro con localStorage =====
const body = document.body;
const themeBtn = document.getElementById("theme-toggle");

function applyTheme(isDark) {
  body.classList.toggle("dark", isDark);
  themeBtn.textContent = isDark ? "Modo claro" : "Modo oscuro";
}

function loadTheme() {
  let saved = null;
  try { saved = localStorage.getItem("theme"); } catch (e) { }
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  applyTheme(saved ? saved === "dark" : prefersDark);
}

themeBtn.addEventListener("click", () => {
  const isDark = !body.classList.contains("dark");
  applyTheme(isDark);
  try { localStorage.setItem("theme", isDark ? "dark" : "light"); } catch (e) { }
});

// ===== Catálogo: genera las tarjetas desde el arreglo =====
const grid = document.getElementById("product-grid");

function renderProducts(filter) {
  grid.innerHTML = "";
  products
    .filter(p => filter === "todos" || p.tier === filter)
    .forEach(p => {
      const card = document.createElement("article");
      card.className = "card pop";
      card.innerHTML = `
        <div class="thumb" aria-hidden="true">${p.name.slice(0, 2).toUpperCase()}</div>
        <span class="tag">Gama ${p.tier}</span>
        <h3>${p.name}</h3>
        <p class="specs">${p.specs}</p>
        <span class="price">$${p.price}</span>
        <button class="btn buy" type="button" data-id="${p.id}">Ver y comprar</button>`;
      grid.appendChild(card);
    });
}

// Filtros por gama
document.querySelectorAll(".chip").forEach(chip => {
  chip.addEventListener("click", () => {
    document.querySelectorAll(".chip").forEach(c => c.classList.remove("active"));
    chip.classList.add("active");
    renderProducts(chip.dataset.filter);
  });
});

// ===== Interfaz de compra (Modal de producto) =====
const modal = document.getElementById("product-modal");
const modalThumb = document.getElementById("modal-thumb");
const modalTier = document.getElementById("modal-tier");
const modalTitle = document.getElementById("modal-title");
const modalBrand = document.getElementById("modal-brand");
const modalPrice = document.getElementById("modal-price");
const modalWarranty = document.getElementById("modal-warranty");
const modalDesc = document.getElementById("modal-desc");
const modalSpecsList = document.getElementById("modal-specs-list");
const modalColor = document.getElementById("modal-color");
const modalQty = document.getElementById("modal-qty");
const modalTotal = document.getElementById("modal-total");
const modalWaBuy = document.getElementById("modal-wa-buy");
const modalFeedback = document.getElementById("modal-feedback");
const purchaseForm = document.getElementById("purchase-form");

let activeProduct = null;

function updatePurchaseSummary() {
  if (!activeProduct) return;
  const qty = Math.max(1, Math.min(5, Number(modalQty.value) || 1));
  modalQty.value = qty;
  const total = activeProduct.price * qty;
  modalTotal.textContent = `$${total}`;
  const msg = `Hola Ondas Móvil, deseo comprar ${qty} unidad(es) del ${activeProduct.name} en color ${modalColor.value} (Total: $${total}).`;
  modalWaBuy.href = buildWhatsAppUrl(msg);
}

function openProductModal(product) {
  activeProduct = product;
  modalThumb.textContent = product.name.slice(0, 2).toUpperCase();
  modalTier.textContent = `Gama ${product.tier}`;
  modalTitle.textContent = product.name;
  modalBrand.textContent = `Marca: ${product.brand}`;
  modalPrice.textContent = `$${product.price}`;
  modalWarranty.textContent = product.warranty;
  modalDesc.textContent = product.description;

  modalSpecsList.innerHTML = product.details.map(item => `<li>• ${item}</li>`).join("");
  modalColor.innerHTML = product.colors.map(c => `<option value="${c}">${c}</option>`).join("");
  modalQty.value = 1;
  modalFeedback.textContent = "";
  modalFeedback.classList.remove("error");

  updatePurchaseSummary();
  modal.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeProductModal() {
  modal.hidden = true;
  document.body.style.overflow = "";
  activeProduct = null;
}

grid.addEventListener("click", e => {
  const btn = e.target.closest(".buy");
  if (!btn) return;
  const product = products.find(p => p.id === btn.dataset.id);
  if (product) openProductModal(product);
});

document.getElementById("modal-close").addEventListener("click", closeProductModal);
modal.querySelector("[data-close-modal]").addEventListener("click", closeProductModal);
document.addEventListener("keydown", e => {
  if (e.key === "Escape" && !modal.hidden) closeProductModal();
});

modalColor.addEventListener("change", updatePurchaseSummary);
modalQty.addEventListener("input", updatePurchaseSummary);

purchaseForm.addEventListener("submit", e => {
  e.preventDefault();
  if (!activeProduct) return;
  const qty = Number(modalQty.value) || 1;
  const total = activeProduct.price * qty;
  modalFeedback.classList.remove("error");
  modalFeedback.textContent = `Pedido reservado: ${qty}x ${activeProduct.name} (${modalColor.value}) por $${total}. Un asesor te contactará para coordinar la entrega.`;
});

// ===== Botones de asesoría, cotización y formulario de contacto =====
document.getElementById("btn-asesor").addEventListener("click", () => {
  window.open(buildWhatsAppUrl("Hola, me gustaría hablar con un asesor sobre sus celulares."), "_blank", "noopener,noreferrer");
});

document.getElementById("btn-cotizar").addEventListener("click", () => {
  const msgInput = document.getElementById("contact-message");
  msgInput.value = "Hola, quiero cotizar mi celular usado para el plan de cambio. Marca y modelo: ";
  document.getElementById("contacto").scrollIntoView({ behavior: "smooth" });
  msgInput.focus();
});

const contactForm = document.getElementById("contact-form");
const contactFeedback = document.getElementById("contact-feedback");

contactForm.addEventListener("submit", e => {
  e.preventDefault();
  const name = document.getElementById("contact-name").value.trim();
  const email = document.getElementById("contact-email").value.trim();
  const message = document.getElementById("contact-message").value.trim();

  if (!name || !email || !message) {
    contactFeedback.classList.add("error");
    contactFeedback.textContent = "Por favor completa tu nombre, correo y mensaje.";
    return;
  }

  contactFeedback.classList.remove("error");
  contactFeedback.textContent = `¡Gracias, ${name}! Recibimos tu mensaje y te responderemos pronto.`;
  contactForm.reset();
});

// ===== Scroll: sombra en el encabezado y botón "volver arriba" =====
const header = document.querySelector(".site-header");
const toTop = document.getElementById("to-top");
window.addEventListener("scroll", () => {
  header.classList.toggle("scrolled", window.scrollY > 10);
  toTop.classList.toggle("visible", window.scrollY > 400);
});
toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

// ===== DOMContentLoaded: inicialización, WhatsApp y reloj del teléfono =====
document.addEventListener("DOMContentLoaded", () => {
  loadTheme();
  initWhatsAppButton();
  renderProducts("todos");

  const clock = document.getElementById("clock");
  const tick = () => {
    clock.textContent = new Date().toLocaleTimeString("es-EC", { hour: "2-digit", minute: "2-digit" });
  };
  tick();
  setInterval(tick, 30000);
});
