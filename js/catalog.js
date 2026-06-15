/* =============================================================
   MEERA JEWELS — Catalog Page Logic
   catalog.js  (loaded only on catalog.html)
   ============================================================= */

(function () {
  'use strict';

  let allProducts     = [];
  let activeCategory  = 'all';
  let searchQuery     = '';

  // ── Init ───────────────────────────────────────────────────
  async function init() {
    const grid = document.getElementById('product-grid');
    if (!grid) return;

    // Show skeleton while loading
    grid.innerHTML = renderSkeletons(8);

    allProducts = await loadProducts();
    cart.setProducts(allProducts);

    renderCategoryFilters();
    applyFilters();
    initSearch();
    initVideoHover();
    highlightNavLink();
  }

  // ── Category filter tabs ───────────────────────────────────
  function renderCategoryFilters() {
    const container = document.getElementById('category-filters');
    if (!container) return;

    // Only show categories that have products
    const usedCategories = new Set(allProducts.map(p => p.category));
    const visible = CATEGORIES.filter(c => c.id === 'all' || usedCategories.has(c.id));

    container.innerHTML = visible.map(cat => `
      <button
        class="filter-btn${cat.id === activeCategory ? ' active' : ''}"
        data-cat="${cat.id}"
        aria-pressed="${cat.id === activeCategory}"
        onclick="setCategory('${cat.id}')"
      >${cat.label}</button>`
    ).join('');
  }

  window.setCategory = function (categoryId) {
    activeCategory = categoryId;
    // Update button states
    document.querySelectorAll('.filter-btn').forEach(btn => {
      const isActive = btn.dataset.cat === categoryId;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-pressed', isActive);
    });
    // Scroll filters into view on mobile
    const activeBtn = document.querySelector('.filter-btn.active');
    if (activeBtn) activeBtn.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
    applyFilters();
  };

  // ── Search ─────────────────────────────────────────────────
  function initSearch() {
    const input = document.getElementById('search-input');
    if (!input) return;

    let debounceTimer;
    input.addEventListener('input', () => {
      clearTimeout(debounceTimer);
      debounceTimer = setTimeout(() => {
        searchQuery = input.value.trim().toLowerCase();
        applyFilters();
      }, 250);
    });

    // Clear button
    const clearBtn = document.getElementById('search-clear');
    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        input.value = '';
        searchQuery = '';
        clearBtn.hidden = true;
        input.focus();
        applyFilters();
      });
      input.addEventListener('input', () => {
        clearBtn.hidden = input.value.length === 0;
      });
    }
  }

  // ── Filter & render ────────────────────────────────────────
  function applyFilters() {
    const q = searchQuery;
    const filtered = allProducts.filter(p => {
      const matchCat = activeCategory === 'all' || p.category === activeCategory;
      const matchQ   = !q
        || p.name.toLowerCase().includes(q)
        || p.materials.toLowerCase().includes(q)
        || p.category.toLowerCase().includes(q)
        || (p.description || '').toLowerCase().includes(q);
      return matchCat && matchQ;
    });
    renderGrid(filtered);
    updateResultsCount(filtered.length);
  }

  function renderGrid(products) {
    const grid = document.getElementById('product-grid');
    if (!grid) return;

    if (products.length === 0) {
      grid.innerHTML = `
        <div class="no-results" role="status">
          <div class="no-results-icon">
            <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2">
              <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
              <line x1="8" y1="11" x2="14" y2="11"/>
            </svg>
          </div>
          <h3>No pieces found</h3>
          <p>Try a different search term or browse all jewellery.</p>
          <button class="no-results-btn" onclick="clearFilters()">Browse All</button>
        </div>`;
      return;
    }

    grid.innerHTML = products.map(p => renderProductCard(p)).join('');
    initVideoHover();
  }

  function updateResultsCount(count) {
    const el = document.getElementById('results-count');
    if (!el) return;
    if (searchQuery || activeCategory !== 'all') {
      el.textContent = `${count} ${count === 1 ? 'piece' : 'pieces'} found`;
      el.hidden = false;
    } else {
      el.hidden = true;
    }
  }

  window.clearFilters = function () {
    searchQuery = '';
    const input = document.getElementById('search-input');
    if (input) input.value = '';
    const clearBtn = document.getElementById('search-clear');
    if (clearBtn) clearBtn.hidden = true;
    window.setCategory('all');
  };

  // ── Video: play on hover (desktop), play inline (mobile) ───
  function initVideoHover() {
    const grid = document.getElementById('product-grid');
    if (!grid) return;

    grid.querySelectorAll('.product-media[tagName="VIDEO"], video.product-media').forEach(video => {
      // Desktop: play on hover
      video.closest('.product-card')?.addEventListener('mouseenter', () => {
        video.play().catch(() => {});
      });
      video.closest('.product-card')?.addEventListener('mouseleave', () => {
        video.pause();
        video.currentTime = 0;
      });
    });
  }

  // ── Highlight active nav link ──────────────────────────────
  function highlightNavLink() {
    document.querySelectorAll('.nav-link[href="catalog.html"]').forEach(el => {
      el.classList.add('active');
    });
  }

  // ── Bootstrap ─────────────────────────────────────────────
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
