const HARDWARE_ITEMS = [
  {
    id: 'ram-corsair-ddr5',
    sku: 'VIC-RAM-501',
    title: 'Memoria RAM Corsair Vengeance 32GB (2x16GB)',
    brand: 'Corsair',
    category: 'ram',
    price: 114.99,
    stock: '14 disponibles',
    specs: ['DDR5', '6000 MHz', 'CL30'],
    shortDesc: 'Kit de doble canal optimizado para plataformas AMD EXPO e Intel XMP 3.0.',
    fullDesc: 'Módulos DDR5 de alto rendimiento con disipador de aluminio anodizado, regulación de voltaje integrada y perfil de overclocking estable a 6000 MT/s.',
    icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="7" width="20" height="10" rx="1"/><line x1="6" y1="17" x2="6" y2="20"/><line x1="10" y1="17" x2="10" y2="20"/><line x1="14" y1="17" x2="14" y2="20"/><line x1="18" y1="17" x2="18" y2="20"/></svg>`
  },
  {
    id: 'ram-kingston-ddr4',
    sku: 'VIC-RAM-402',
    title: 'Memoria RAM Kingston Fury Beast 16GB (2x8GB)',
    brand: 'Kingston',
    category: 'ram',
    price: 48.50,
    stock: '22 disponibles',
    specs: ['DDR4', '3200 MHz', 'CL16'],
    shortDesc: 'Actualización económica y confiable para PCs de escritorio y gaming.',
    fullDesc: 'Kit de 16GB DDR4 a 3200 MHz con disipador de perfil bajo ideal para gabinetes compactos o disipadores de torre grandes.',
    icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="7" width="20" height="10" rx="1"/><line x1="6" y1="17" x2="6" y2="20"/><line x1="10" y1="17" x2="10" y2="20"/><line x1="14" y1="17" x2="14" y2="20"/><line x1="18" y1="17" x2="18" y2="20"/></svg>`
  },
  {
    id: 'ram-sodimm-laptop',
    sku: 'VIC-RAM-409',
    title: 'Memoria RAM Laptop Crucial/Kingston 16GB SO-DIMM',
    brand: 'Kingston',
    category: 'ram',
    price: 39.99,
    stock: '18 disponibles',
    specs: ['DDR4 SO-DIMM', '3200 MHz', '1.2V'],
    shortDesc: 'Módulo para laptop compatible con la mayoría de equipos portátiles modernos.',
    fullDesc: 'Acelera la multitarea en tu laptop con 16GB DDR4 SO-DIMM de bajo consumo (1.2V) y carga instantánea Plug & Play.',
    icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="8" width="18" height="8" rx="1"/><line x1="7" y1="16" x2="7" y2="19"/><line x1="12" y1="16" x2="12" y2="19"/><line x1="17" y1="16" x2="17" y2="19"/></svg>`
  },
  {
    id: 'ssd-samsung-990',
    sku: 'VIC-SSD-990',
    title: 'SSD Samsung 990 PRO 1TB NVMe M.2',
    brand: 'Samsung',
    category: 'almacenamiento',
    price: 99.00,
    stock: '9 disponibles',
    specs: ['M.2 2280', 'PCIe 4.0', '7450 MB/s'],
    shortDesc: 'Velocidad extrema para sistema operativo, edición 4K y tiempos de carga mínimos.',
    fullDesc: 'Unidad de estado sólido PCIe 4.0 NVMe con controlador de níquel para control térmico superior y hasta 7,450 MB/s en lectura secuencial.',
    icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="6" width="18" height="12" rx="2"/><line x1="7" y1="10" x2="13" y2="10"/><line x1="7" y1="14" x2="11" y2="14"/></svg>`
  },
  {
    id: 'ssd-kingston-nv2',
    sku: 'VIC-SSD-210',
    title: 'SSD Kingston NV2 2TB M.2 NVMe',
    brand: 'Kingston',
    category: 'almacenamiento',
    price: 112.00,
    stock: '11 disponibles',
    specs: ['2 TB', 'PCIe 4.0', '3500 MB/s'],
    shortDesc: 'Gran capacidad de 2TB en formato compacto M.2 para juegos y biblioteca de archivos.',
    fullDesc: 'Almacenamiento NVMe Gen 4x4 ideal para laptops delgadas y PCs de escritorio que necesitan 2TB rápidos sin cables SATA.',
    icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="6" width="18" height="12" rx="2"/><line x1="7" y1="10" x2="13" y2="10"/><line x1="7" y1="14" x2="11" y2="14"/></svg>`
  },
  {
    id: 'cpu-ryzen-7',
    sku: 'VIC-CPU-770',
    title: 'Procesador AMD Ryzen 7 7700X',
    brand: 'AMD',
    category: 'procesadores',
    price: 289.00,
    stock: '6 disponibles',
    specs: ['8 Núcleos', '16 Hilos', 'AM5 / 5.4GHz'],
    shortDesc: 'Arquitectura Zen 4 desbloqueada para gaming competitivo y productividad exigente.',
    fullDesc: 'Procesador de 8 núcleos y 16 hilos con soporte para memoria DDR5 y PCIe 5.0 en plataforma AM5. Reloj boost de hasta 5.4 GHz.',
    icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="5" y="5" width="14" height="14" rx="2"/><rect x="9" y="9" width="6" height="6"/></svg>`
  },
  {
    id: 'cpu-intel-i5',
    sku: 'VIC-CPU-146',
    title: 'Procesador Intel Core i5-14600K',
    brand: 'Intel',
    category: 'procesadores',
    price: 265.00,
    stock: '8 disponibles',
    specs: ['14 Núcleos', '20 Hilos', 'LGA1700'],
    shortDesc: 'Arquitectura híbrida de alto desempeño para streaming, diseño y juegos.',
    fullDesc: 'Combina 6 núcleos de rendimiento y 8 de eficiencia con frecuencia turbo de hasta 5.3 GHz. Compatible con placas LGA1700 DDR4 y DDR5.',
    icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="5" y="5" width="14" height="14" rx="2"/><rect x="9" y="9" width="6" height="6"/></svg>`
  },
  {
    id: 'gpu-rtx-4060',
    sku: 'VIC-GPU-406',
    title: 'Tarjeta Gráfica ASUS Dual RTX 4060 OC 8GB',
    brand: 'NVIDIA',
    category: 'graficas',
    price: 319.00,
    stock: '5 disponibles',
    specs: ['8GB GDDR6', 'DLSS 3', 'PCIe 4.0'],
    shortDesc: 'Gráficos Ray Tracing y DLSS 3 con doble ventilador Axial-tech silencioso.',
    fullDesc: 'Excelente rendimiento en 1080p Ultra y 1440p con bajo consumo eléctrico (115W TDP) y diseño compacto de 2 ventiladores.',
    icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="8" cy="12" r="2.5"/><circle cx="16" cy="12" r="2.5"/></svg>`
  },
  {
    id: 'mobo-msi-b650',
    sku: 'VIC-MB-650',
    title: 'Tarjeta Madre MSI B650 Tomahawk WiFi',
    brand: 'MSI',
    category: 'placas',
    price: 199.00,
    stock: '7 disponibles',
    specs: ['Socket AM5', 'DDR5', 'Wi-Fi 6E'],
    shortDesc: 'Placa ATX robusta con VRM de 14+2 fases, triple M.2 y red 2.5G LAN.',
    fullDesc: 'Diseñada para Ryzen serie 7000/8000/9000 con disipadores extendidos, audio HD y conectividad Wi-Fi 6E + Bluetooth 5.3.',
    icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="7" y1="8" x2="12" y2="8"/><line x1="7" y1="12" x2="17" y2="12"/><rect x="14" y="6" width="3" height="3"/></svg>`
  },
  {
    id: 'psu-corsair-750',
    sku: 'VIC-PSU-750',
    title: 'Fuente de Poder Corsair RM750e 750W',
    brand: 'Corsair',
    category: 'energia',
    price: 99.99,
    stock: '10 disponibles',
    specs: ['750W', '80+ Gold', 'Full Modular'],
    shortDesc: 'Certificación 80 PLUS Gold, cables totalmente modulares y estándar ATX 3.0.',
    fullDesc: 'Entrega energía limpia y silenciosa con modo Zero RPM en cargas bajas y conector 12VHPWR incluido para GPUs modernas.',
    icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>`
  },
  {
    id: 'case-corsair-4000d',
    sku: 'VIC-CAS-400',
    title: 'Gabinete Corsair 4000D Airflow Mid-Tower',
    brand: 'Corsair',
    category: 'energia',
    price: 94.50,
    stock: '8 disponibles',
    specs: ['ATX', 'Panel Mesh', 'Vidrio Templado'],
    shortDesc: 'Flujo de aire optimizado con panel frontal perforado y gestión de cables RapidRoute.',
    fullDesc: 'Soporta radiadores de hasta 360mm, tarjetas gráficas de gran tamaño y cuenta con USB-C frontal de alta velocidad.',
    icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="5" y="2" width="14" height="20" rx="2"/><line x1="9" y1="6" x2="15" y2="6"/><circle cx="12" cy="17" r="1"/></svg>`
  },
  {
    id: 'mouse-logitech-gpro',
    sku: 'VIC-PER-305',
    title: 'Mouse Inalámbrico Logitech G305 Lightspeed',
    brand: 'Logitech',
    category: 'perifericos',
    price: 44.99,
    stock: '19 disponibles',
    specs: ['Sensor HERO', '12,000 DPI', '1 ms Wireless'],
    shortDesc: 'Respuesta inalámbrica de nivel competitivo con hasta 250 horas de batería.',
    fullDesc: 'Ligero (99g), preciso y portátil gracias a su receptor USB integrado. Ideal para trabajo diario o gaming sin cables.',
    icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="7" y="2" width="10" height="20" rx="5"/><line x1="12" y1="6" x2="12" y2="10"/></svg>`
  }
];

const PROMO_CODES = {
  VICTOR10: 0.10
};

const state = {
  category: 'all',
  brand: 'all',
  search: '',
  sort: 'featured',
  cart: loadCart(),
  promoCode: null
};

function loadCart() {
  try {
    const raw = localStorage.getItem('victor_store_cart');
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveCart() {
  try {
    localStorage.setItem('victor_store_cart', JSON.stringify(state.cart));
  } catch {}
}

function formatMoney(val) {
  return `$${val.toFixed(2)}`;
}

// DOM Refs
const productGrid = document.getElementById('productGrid');
const resultsCount = document.getElementById('resultsCount');
const emptyState = document.getElementById('emptyState');
const searchInput = document.getElementById('searchInput');
const brandFilter = document.getElementById('brandFilter');
const sortSelect = document.getElementById('sortSelect');
const categoryTabs = document.querySelectorAll('.cat-tab');
const resetFiltersBtn = document.getElementById('resetFiltersBtn');
const jumpRamBtn = document.getElementById('jumpRamBtn');

const cartTrigger = document.getElementById('cartTrigger');
const cartBadge = document.getElementById('cartBadge');
const cartDrawer = document.getElementById('cartDrawer');
const closeCartBtn = document.getElementById('closeCartBtn');
const cartItemsContainer = document.getElementById('cartItemsContainer');
const cartFooter = document.getElementById('cartFooter');
const cartSubtotal = document.getElementById('cartSubtotal');
const discountRow = document.getElementById('discountRow');
const discountCodeLabel = document.getElementById('discountCodeLabel');
const cartDiscount = document.getElementById('cartDiscount');
const cartTotal = document.getElementById('cartTotal');
const promoForm = document.getElementById('promoForm');
const promoInput = document.getElementById('promoInput');
const promoFeedback = document.getElementById('promoFeedback');
const proceedCheckoutBtn = document.getElementById('proceedCheckoutBtn');

const backdrop = document.getElementById('backdrop');
const detailModal = document.getElementById('detailModal');
const detailContent = document.getElementById('detailContent');
const closeDetailBtn = document.getElementById('closeDetailBtn');

const checkoutModal = document.getElementById('checkoutModal');
const closeCheckoutBtn = document.getElementById('closeCheckoutBtn');
const checkoutFormView = document.getElementById('checkoutFormView');
const checkoutSuccessView = document.getElementById('checkoutSuccessView');
const checkoutForm = document.getElementById('checkoutForm');
const checkoutTotalAmount = document.getElementById('checkoutTotalAmount');
const checkoutError = document.getElementById('checkoutError');
const cardFields = document.getElementById('cardFields');
const receiptBox = document.getElementById('receiptBox');
const finishOrderBtn = document.getElementById('finishOrderBtn');
const toast = document.getElementById('toast');

document.getElementById('yearNow').textContent = new Date().getFullYear();

function getFilteredItems() {
  const q = state.search.trim().toLowerCase();
  let items = HARDWARE_ITEMS.filter((item) => {
    const matchCat = state.category === 'all' || item.category === state.category;
    const matchBrand = state.brand === 'all' || item.brand === state.brand;
    const matchSearch =
      !q ||
      item.title.toLowerCase().includes(q) ||
      item.brand.toLowerCase().includes(q) ||
      item.specs.some((s) => s.toLowerCase().includes(q)) ||
      item.shortDesc.toLowerCase().includes(q);
    return matchCat && matchBrand && matchSearch;
  });

  if (state.sort === 'price-asc') {
    items = [...items].sort((a, b) => a.price - b.price);
  } else if (state.sort === 'price-desc') {
    items = [...items].sort((a, b) => b.price - a.price);
  }
  return items;
}

function renderCatalog() {
  const items = getFilteredItems();
  resultsCount.textContent = `${items.length} ${items.length === 1 ? 'producto disponible' : 'productos disponibles'}`;

  if (items.length === 0) {
    productGrid.innerHTML = '';
    emptyState.classList.remove('hidden');
    return;
  }

  emptyState.classList.add('hidden');
  productGrid.innerHTML = items
    .map(
      (item) => `
      <article class="hw-card" data-id="${item.id}">
        <div class="hw-top">
          <span class="hw-brand">${item.brand}</span>
          <span class="hw-stock">${item.stock}</span>
        </div>
        <div class="hw-visual">
          <div class="hw-icon" aria-hidden="true">${item.icon}</div>
          <div>
            <h3 class="hw-title">${item.title}</h3>
            <div class="hw-sku">${item.sku}</div>
          </div>
        </div>
        <div class="hw-specs">
          ${item.specs.map((spec) => `<span class="spec-chip">${spec}</span>`).join('')}
        </div>
        <p class="hw-desc">${item.shortDesc}</p>
        <div class="hw-footer">
          <span class="hw-price">${formatMoney(item.price)}</span>
          <div class="hw-actions">
            <button type="button" class="btn btn-outline btn-sm" data-action="specs" data-id="${item.id}">Ficha</button>
            <button type="button" class="btn btn-primary btn-sm" data-action="add" data-id="${item.id}">+ Carrito</button>
          </div>
        </div>
      </article>
    `
    )
    .join('');
}

function getTotals() {
  const subtotal = state.cart.reduce((sum, entry) => {
    const item = HARDWARE_ITEMS.find((x) => x.id === entry.id);
    return item ? sum + item.price * entry.qty : sum;
  }, 0);
  const rate = state.promoCode ? PROMO_CODES[state.promoCode] || 0 : 0;
  const discount = subtotal * rate;
  return { subtotal, discount, total: Math.max(0, subtotal - discount) };
}

function renderCart() {
  const count = state.cart.reduce((s, i) => s + i.qty, 0);
  cartBadge.textContent = count;

  if (state.cart.length === 0) {
    cartItemsContainer.innerHTML = `
      <div class="cart-empty">
        <p>Tu carrito está vacío.</p>
        <p style="font-size: 0.86rem; margin-top: 0.4rem;">Agrega memorias RAM, SSDs o componentes para comenzar.</p>
      </div>
    `;
    cartFooter.classList.add('hidden');
    return;
  }

  cartFooter.classList.remove('hidden');
  cartItemsContainer.innerHTML = state.cart
    .map((entry) => {
      const item = HARDWARE_ITEMS.find((x) => x.id === entry.id);
      if (!item) return '';
      return `
        <div class="cart-item">
          <div>
            <div class="cart-item-title">${item.title}</div>
            <div class="cart-item-price">${formatMoney(item.price)} c/u</div>
          </div>
          <div class="cart-item-controls">
            <button type="button" class="qty-btn" data-cart-action="dec" data-id="${item.id}" aria-label="Menos">-</button>
            <span class="qty-val">${entry.qty}</span>
            <button type="button" class="qty-btn" data-cart-action="inc" data-id="${item.id}" aria-label="Más">+</button>
            <button type="button" class="remove-btn" data-cart-action="remove" data-id="${item.id}" aria-label="Eliminar">&times;</button>
          </div>
        </div>
      `;
    })
    .join('');

  const { subtotal, discount, total } = getTotals();
  cartSubtotal.textContent = formatMoney(subtotal);
  if (discount > 0 && state.promoCode) {
    discountRow.classList.remove('hidden');
    discountCodeLabel.textContent = state.promoCode;
    cartDiscount.textContent = `-${formatMoney(discount)}`;
  } else {
    discountRow.classList.add('hidden');
  }
  cartTotal.textContent = formatMoney(total);
  checkoutTotalAmount.textContent = formatMoney(total);
}

function addToCart(id) {
  const existing = state.cart.find((i) => i.id === id);
  if (existing) existing.qty += 1;
  else state.cart.push({ id, qty: 1 });
  saveCart();
  renderCart();

  cartBadge.classList.remove('bump');
  void cartBadge.offsetWidth;
  cartBadge.classList.add('bump');

  const item = HARDWARE_ITEMS.find((x) => x.id === id);
  if (item) showToast(`Agregado: ${item.title}`);
}

let toastTimer;
function showToast(msg) {
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2300);
}

function closeAllModals(hideBg = true) {
  cartDrawer.classList.remove('open');
  cartDrawer.setAttribute('aria-hidden', 'true');
  detailModal.classList.add('hidden');
  checkoutModal.classList.add('hidden');
  if (hideBg) backdrop.classList.add('hidden');
}

function openSpecsModal(id) {
  const item = HARDWARE_ITEMS.find((x) => x.id === id);
  if (!item) return;

  detailContent.innerHTML = `
    <div class="hw-top" style="margin-bottom: 0.75rem;">
      <span class="hw-brand">${item.brand}</span>
      <span class="hw-stock">${item.stock}</span>
    </div>
    <h2 id="detailTitle" style="font-size: 1.3rem; margin-bottom: 0.35rem;">${item.title}</h2>
    <div class="hw-sku" style="margin-bottom: 0.85rem;">SKU: ${item.sku}</div>
    <div class="hw-specs" style="margin-bottom: 1rem;">
      ${item.specs.map((s) => `<span class="spec-chip">${s}</span>`).join('')}
    </div>
    <p style="font-size: 0.94rem; color: var(--ink-muted); margin-bottom: 1.25rem;">${item.fullDesc}</p>
    <div style="display: flex; align-items: center; justify-content: space-between; gap: 1rem; padding-top: 1rem; border-top: 1px solid var(--border);">
      <span class="hw-price" style="font-size: 1.35rem;">${formatMoney(item.price)}</span>
      <button type="button" class="btn btn-primary" id="modalAddBtn">Agregar al carrito</button>
    </div>
  `;

  document.getElementById('modalAddBtn').addEventListener('click', () => {
    addToCart(item.id);
    closeAllModals();
  });

  detailModal.classList.remove('hidden');
  backdrop.classList.remove('hidden');
}

// Listeners
searchInput.addEventListener('input', (e) => {
  state.search = e.target.value;
  renderCatalog();
});

brandFilter.addEventListener('change', (e) => {
  state.brand = e.target.value;
  renderCatalog();
});

sortSelect.addEventListener('change', (e) => {
  state.sort = e.target.value;
  renderCatalog();
});

categoryTabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    categoryTabs.forEach((t) => {
      t.classList.remove('active');
      t.setAttribute('aria-selected', 'false');
    });
    tab.classList.add('active');
    tab.setAttribute('aria-selected', 'true');
    state.category = tab.dataset.category;
    renderCatalog();
  });
});

resetFiltersBtn.addEventListener('click', () => {
  state.category = 'all';
  state.brand = 'all';
  state.search = '';
  state.sort = 'featured';
  searchInput.value = '';
  brandFilter.value = 'all';
  sortSelect.value = 'featured';
  categoryTabs.forEach((t) => {
    const isAll = t.dataset.category === 'all';
    t.classList.toggle('active', isAll);
    t.setAttribute('aria-selected', isAll ? 'true' : 'false');
  });
  renderCatalog();
});

jumpRamBtn.addEventListener('click', () => {
  const ramTab = document.querySelector('.cat-tab[data-category="ram"]');
  if (ramTab) ramTab.click();
  document.getElementById('catalogo').scrollIntoView({ behavior: 'smooth' });
});

productGrid.addEventListener('click', (e) => {
  const btn = e.target.closest('button[data-action]');
  if (!btn) return;
  if (btn.dataset.action === 'add') addToCart(btn.dataset.id);
  else if (btn.dataset.action === 'specs') openSpecsModal(btn.dataset.id);
});

cartItemsContainer.addEventListener('click', (e) => {
  const btn = e.target.closest('button[data-cart-action]');
  if (!btn) return;
  const { cartAction, id } = btn.dataset;
  if (cartAction === 'inc') {
    const i = state.cart.find((x) => x.id === id);
    if (i) i.qty += 1;
  } else if (cartAction === 'dec') {
    const i = state.cart.find((x) => x.id === id);
    if (i) {
      i.qty -= 1;
      if (i.qty <= 0) state.cart = state.cart.filter((x) => x.id !== id);
    }
  } else if (cartAction === 'remove') {
    state.cart = state.cart.filter((x) => x.id !== id);
  }
  saveCart();
  renderCart();
});

promoForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const code = promoInput.value.trim().toUpperCase();
  if (PROMO_CODES[code]) {
    state.promoCode = code;
    promoFeedback.textContent = `Cupón ${code} aplicado (${PROMO_CODES[code] * 100}% OFF).`;
    promoFeedback.classList.remove('error');
    renderCart();
  } else {
    promoFeedback.textContent = 'Cupón inválido. Prueba con VICTOR10.';
    promoFeedback.classList.add('error');
  }
});

cartTrigger.addEventListener('click', () => {
  closeAllModals(false);
  cartDrawer.classList.add('open');
  cartDrawer.setAttribute('aria-hidden', 'false');
  backdrop.classList.remove('hidden');
});

closeCartBtn.addEventListener('click', () => closeAllModals());
closeDetailBtn.addEventListener('click', () => closeAllModals());
closeCheckoutBtn.addEventListener('click', () => closeAllModals());
backdrop.addEventListener('click', () => closeAllModals());

proceedCheckoutBtn.addEventListener('click', () => {
  if (!state.cart.length) return;
  closeAllModals(false);
  checkoutFormView.classList.remove('hidden');
  checkoutSuccessView.classList.add('hidden');
  checkoutError.classList.add('hidden');
  checkoutTotalAmount.textContent = formatMoney(getTotals().total);
  checkoutModal.classList.remove('hidden');
  backdrop.classList.remove('hidden');
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeAllModals();
});

checkoutForm.addEventListener('change', (e) => {
  if (e.target.name === 'paymentMethod') {
    cardFields.classList.toggle('hidden', e.target.value !== 'tarjeta');
  }
});

const cardNumberInput = document.getElementById('cardNumber');
cardNumberInput.addEventListener('input', (e) => {
  e.target.value = e.target.value.replace(/\D/g, '').slice(0, 16).replace(/(\d{4})(?=\d)/g, '$1 ');
});

const cardExpiryInput = document.getElementById('cardExpiry');
cardExpiryInput.addEventListener('input', (e) => {
  const d = e.target.value.replace(/\D/g, '').slice(0, 4);
  e.target.value = d.length > 2 ? `${d.slice(0, 2)}/${d.slice(2)}` : d;
});

checkoutForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('customerName').value.trim();
  const email = document.getElementById('customerEmail').value.trim();
  const phone = document.getElementById('customerPhone').value.trim();
  const method = checkoutForm.querySelector('input[name="paymentMethod"]:checked').value;

  if (!name || !email.includes('@') || !phone) {
    checkoutError.textContent = 'Completa tu nombre, correo válido y teléfono.';
    checkoutError.classList.remove('hidden');
    return;
  }

  if (
    method === 'tarjeta' &&
    (cardNumberInput.value.replace(/\D/g, '').length < 12 ||
      cardExpiryInput.value.length < 4 ||
      document.getElementById('cardCvc').value.length < 3)
  ) {
    checkoutError.textContent = 'Ingresa datos de tarjeta de prueba válidos (ej. 4242 4242 4242 4242, 12/28, 123).';
    checkoutError.classList.remove('hidden');
    return;
  }

  checkoutError.classList.add('hidden');
  const { total } = getTotals();
  const orderId = `VIC-${Math.floor(100000 + Math.random() * 900000)}`;
  const summary = state.cart
    .map((entry) => {
      const item = HARDWARE_ITEMS.find((x) => x.id === entry.id);
      return item ? `${entry.qty}x ${item.title}` : '';
    })
    .filter(Boolean)
    .join(', ');

  receiptBox.innerHTML = `
    <div><strong>Orden:</strong> #${orderId}</div>
    <div><strong>Cliente:</strong> ${name}</div>
    <div><strong>Correo:</strong> ${email}</div>
    <div><strong>Método:</strong> ${method.toUpperCase()} (Simulado)</div>
    <div><strong>Componentes:</strong> ${summary}</div>
    <div><strong>Total:</strong> ${formatMoney(total)}</div>
  `;

  state.cart = [];
  state.promoCode = null;
  promoInput.value = '';
  promoFeedback.textContent = '';
  saveCart();
  renderCart();

  checkoutFormView.classList.add('hidden');
  checkoutSuccessView.classList.remove('hidden');
});

finishOrderBtn.addEventListener('click', () => {
  checkoutForm.reset();
  cardFields.classList.remove('hidden');
  closeAllModals();
});

renderCatalog();
renderCart();
