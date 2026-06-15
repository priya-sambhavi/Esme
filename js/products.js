/* =============================================================
   MEERA JEWELS — Product Data & Rendering
   products.js
   ============================================================= */

// ── CATEGORIES ────────────────────────────────────────────────
const CATEGORIES = [
  { id: 'all',       label: 'All Jewellery', icon: '✦' },
  { id: 'jhumkas',   label: 'Jhumkas',       icon: '◉' },
  { id: 'necklaces', label: 'Necklaces',     icon: '⌀' },
  { id: 'bangles',   label: 'Bangles',       icon: '○' },
  { id: 'rings',     label: 'Rings',         icon: '◇' },
  { id: 'chains',    label: 'Chains',        icon: '∞' },
  { id: 'earrings',  label: 'Earrings',      icon: '◈' },
  { id: 'anklets',   label: 'Anklets',       icon: '∿' },
];

function getCategoryLabel(id) {
  return (CATEGORIES.find(c => c.id === id) || { label: id }).label;
}

// ── DEFAULT PLACEHOLDER PRODUCTS (used if JSON fetch fails) ───
const DEFAULT_PRODUCTS = [
  {
    id: 'p001', name: 'Kundan Jhumka Set', category: 'jhumkas', price: 1299,
    photo: 'https://placehold.co/480x480/F3E5D8/8B1A4A?font=playfair-display&text=Kundan+Jhumkas',
    video: '', dimensions: '5 cm drop, 2.5 cm diameter',
    materials: 'Gold-plated brass, Kundan stones, Freshwater pearl drops',
    status: 'available',
    description: 'Handcrafted kundan jhumkas with delicate freshwater pearl drops.'
  },
  {
    id: 'p002', name: 'Temple Gold Jhumkas', category: 'jhumkas', price: 899,
    photo: 'https://placehold.co/480x480/F3E5D8/8B1A4A?font=playfair-display&text=Temple+Jhumkas',
    video: '', dimensions: '4 cm drop, 2 cm diameter',
    materials: 'Gold-plated brass, Temple coin motif, Coral beads',
    status: 'available', description: 'Classic South Indian temple-style jhumkas.'
  },
  {
    id: 'p003', name: 'Meenakari Chandbali', category: 'jhumkas', price: 1599,
    photo: 'https://placehold.co/480x480/F3E5D8/8B1A4A?font=playfair-display&text=Meenakari+Chandbali',
    video: '', dimensions: '6 cm drop, crescent 3.5 cm wide',
    materials: 'Sterling silver, Rajasthani meenakari enamel, Ruby-red beads',
    status: 'available', description: 'Stunning chandbali earrings with handpainted meenakari enamel.'
  },
  {
    id: 'p004', name: 'Pearl Cluster Jhumka', category: 'jhumkas', price: 749,
    photo: 'https://placehold.co/480x480/F3E5D8/8B1A4A?font=playfair-display&text=Pearl+Jhumkas',
    video: '', dimensions: '3.5 cm drop, 1.8 cm diameter',
    materials: 'Gold-plated brass, Freshwater pearls cluster',
    status: 'sold-out', description: 'Delicate jhumkas covered in a cascade of freshwater pearls.'
  },
  {
    id: 'p005', name: 'Adjustable Floral Ring', category: 'rings', price: 499,
    photo: 'https://placehold.co/480x480/E8F0F3/1A3A5C?font=playfair-display&text=Floral+Ring',
    video: '', dimensions: 'Adjustable, fits sizes 5–8',
    materials: 'Rose gold-plated brass, White CZ stones',
    status: 'available', description: 'A dainty adjustable floral ring set with cubic zirconia stones.'
  },
  {
    id: 'p006', name: 'Oxidized Tribal Band', category: 'rings', price: 649,
    photo: 'https://placehold.co/480x480/E8F0F3/1A3A5C?font=playfair-display&text=Tribal+Band',
    video: '', dimensions: '8 mm wide, sizes 6 & 7',
    materials: '92.5 Sterling silver, Oxidized finish',
    status: 'available', description: 'Bold oxidized silver band with tribal etching.'
  },
  {
    id: 'p007', name: 'Kundan Statement Ring', category: 'rings', price: 799,
    photo: 'https://placehold.co/480x480/E8F0F3/1A3A5C?font=playfair-display&text=Kundan+Ring',
    video: '', dimensions: 'Adjustable, flat top 2.5 cm × 1.8 cm',
    materials: 'Gold-plated brass, Kundan work, Green meenakari base',
    status: 'available', description: 'A bold cocktail ring featuring traditional kundan work.'
  },
  {
    id: 'p008', name: 'Gold Layered Chain', category: 'chains', price: 1899,
    photo: 'https://placehold.co/480x480/F0EBD8/4A3A1A?font=playfair-display&text=Layered+Chain',
    video: '', dimensions: 'Three layers: 16″, 18″, 20″',
    materials: 'Gold-plated brass, Delicate link chain',
    status: 'available', description: 'Effortlessly chic triple-layered chain necklace.'
  },
  {
    id: 'p009', name: 'Temple Coin Chain', category: 'chains', price: 2199,
    photo: 'https://placehold.co/480x480/F0EBD8/4A3A1A?font=playfair-display&text=Temple+Coin+Chain',
    video: '', dimensions: '18 inch chain, coins 1.5 cm diameter',
    materials: 'Gold-plated brass, Antique-finish temple coins, Rudraksha accents',
    status: 'available', description: 'A traditional temple-style chain with embossed Lakshmi coins.'
  },
  {
    id: 'p010', name: 'Gold Bangle Set (4 pcs)', category: 'bangles', price: 1499,
    photo: 'https://placehold.co/480x480/F3E8F0/5C1A4A?font=playfair-display&text=Gold+Bangles',
    video: '', dimensions: 'Inner diameter 2.4″ (fits most wrists)',
    materials: 'Gold-plated brass, Embossed floral pattern',
    status: 'available', description: 'A set of four matching gold-plated bangles with embossed floral detailing.'
  },
  {
    id: 'p011', name: 'Kundan Stone Bangle Pair', category: 'bangles', price: 999,
    photo: 'https://placehold.co/480x480/F3E8F0/5C1A4A?font=playfair-display&text=Kundan+Bangles',
    video: '', dimensions: 'Inner diameter 2.4″, 1.2 cm wide',
    materials: 'Gold-plated brass, Multicolour kundan stones',
    status: 'available', description: 'A pair of statement bangles inlaid with colourful kundan stones.'
  },
  {
    id: 'p012', name: 'Oxidized Bangle Set (6 pcs)', category: 'bangles', price: 699,
    photo: 'https://placehold.co/480x480/F3E8F0/5C1A4A?font=playfair-display&text=Oxidized+Bangles',
    video: '', dimensions: 'Inner diameter 2.4″, thin stacking bangles',
    materials: 'Brass, Oxidized silver finish, Tribal etching',
    status: 'available', description: 'Six thin oxidized bangles with tribal motif etching.'
  },
  {
    id: 'p013', name: 'Polki & Pearl Choker', category: 'necklaces', price: 3499,
    photo: 'https://placehold.co/480x480/E8F3E8/1A4A2A?font=playfair-display&text=Polki+Choker',
    video: '', dimensions: '14″ choker, 2.5 cm wide',
    materials: 'Gold-plated brass, Polki uncut stones (simulated), Freshwater pearl drops',
    status: 'available', description: 'A luxurious choker necklace with simulated polki stones and pearl drops.'
  },
  {
    id: 'p014', name: 'Peacock Pendant Set', category: 'necklaces', price: 1799,
    photo: 'https://placehold.co/480x480/E8F3E8/1A4A2A?font=playfair-display&text=Peacock+Pendant',
    video: '', dimensions: '18″ chain, pendant 4 cm × 3 cm',
    materials: 'Gold-plated brass, Meenakari peacock pendant, Blue & green enamel',
    status: 'available', description: 'A vibrant peacock pendant with hand-painted meenakari enamel.'
  },
  {
    id: 'p015', name: 'Antique Gold Haar', category: 'necklaces', price: 2799,
    photo: 'https://placehold.co/480x480/E8F3E8/1A4A2A?font=playfair-display&text=Antique+Haar',
    video: '', dimensions: '20″ length, 1.8 cm wide',
    materials: 'Antique gold-plated brass, Ruby & emerald stones (simulated), Pearl spacers',
    status: 'sold-out', description: 'A long traditional haar in antique gold finish with simulated stones.'
  }
];

// ── LOAD PRODUCTS ─────────────────────────────────────────────
// Tries to load from CMS-managed JSON; falls back to hardcoded defaults.
async function loadProducts() {
  try {
    const res = await fetch('/data/products.json', { cache: 'no-cache' });
    if (!res.ok) throw new Error('fetch failed');
    const data = await res.json();
    if (Array.isArray(data.products) && data.products.length > 0) {
      return data.products;
    }
    throw new Error('empty');
  } catch {
    return DEFAULT_PRODUCTS;
  }
}

// ── RENDER PRODUCT CARD HTML ──────────────────────────────────
function renderProductCard(product) {
  const isSoldOut = product.status === 'sold-out';
  const catLabel  = getCategoryLabel(product.category);
  const priceStr  = '₹' + Number(product.price).toLocaleString('en-IN');

  const mediaEl = product.video
    ? `<video
         src="${escapeAttr(product.video)}"
         poster="${escapeAttr(product.photo)}"
         muted loop playsinline
         class="product-media"
         aria-label="${escapeAttr(product.name)}"
       ></video>`
    : `<img
         src="${escapeAttr(product.photo)}"
         alt="${escapeAttr(product.name)}"
         class="product-media"
         loading="lazy"
       >`;

  return `
<article class="product-card${isSoldOut ? ' sold-out' : ''}" data-id="${escapeAttr(product.id)}">
  <div class="product-media-wrap">
    ${mediaEl}
    ${isSoldOut ? '<div class="sold-out-badge">Sold Out</div>' : ''}
    <span class="category-badge">${escapeHtml(catLabel)}</span>
  </div>
  <div class="product-info">
    <h3 class="product-name">${escapeHtml(product.name)}</h3>
    <p class="product-materials">${escapeHtml(product.materials)}</p>
    <p class="product-dimensions">${escapeHtml(product.dimensions)}</p>
    <div class="product-footer">
      <span class="product-price">${priceStr}</span>
      <button
        class="add-to-cart-btn${isSoldOut ? ' disabled' : ''}"
        onclick="handleAddToCart('${escapeAttr(product.id)}')"
        ${isSoldOut ? 'disabled aria-disabled="true"' : ''}
        aria-label="Add ${escapeAttr(product.name)} to cart"
      >${isSoldOut ? 'Sold Out' : 'Add to Cart'}</button>
    </div>
  </div>
</article>`;
}

// ── SKELETON LOADER HTML ──────────────────────────────────────
function renderSkeletons(count = 8) {
  return Array.from({ length: count }, () => `
<div class="product-card skeleton-card" aria-hidden="true">
  <div class="product-media-wrap skeleton-media"></div>
  <div class="product-info">
    <div class="skeleton-line" style="width:75%;height:14px;margin-bottom:8px"></div>
    <div class="skeleton-line" style="width:55%;height:10px;margin-bottom:6px"></div>
    <div class="skeleton-line" style="width:40%;height:10px"></div>
    <div class="product-footer" style="margin-top:16px">
      <div class="skeleton-line" style="width:30%;height:16px"></div>
      <div class="skeleton-line" style="width:80px;height:30px;border-radius:999px"></div>
    </div>
  </div>
</div>`).join('');
}

// ── ESCAPING HELPERS ──────────────────────────────────────────
function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
function escapeAttr(str) {
  return String(str).replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}
