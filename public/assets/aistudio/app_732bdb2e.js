/* ==========================================================================
   CONCEPT HOUSE — Catalog, Product Detail View, Persistent Wishbox & Snowfall
   ========================================================================== */

(() => {
  'use strict';

  const STORAGE_KEY = 'concepthouse_wishbox_v1';
  const WHATSAPP_NUMBER = '919319407451';

  // ------------------------------------------------------------------------
  // 1. Subtle December Snowflakes Canvas
  // ------------------------------------------------------------------------
  const canvas = document.getElementById('snow-canvas');
  const ctx = canvas.getContext('2d');
  const snowToggle = document.getElementById('snow-toggle');

  let snowEnabled = true;
  let snowflakes = [];
  let animFrameId = null;

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  function createFlakes(count = 32) {
    snowflakes = Array.from({ length: count }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 2.2 + 0.9,
      speedY: Math.random() * 0.65 + 0.3,
      speedX: (Math.random() - 0.5) * 0.3,
      opacity: Math.random() * 0.35 + 0.18,
      wobble: Math.random() * Math.PI * 2,
      tint: Math.random() > 0.3 ? '186, 230, 253' : '255, 255, 255'
    }));
  }

  function drawSnow() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    if (!snowEnabled) return;

    for (const f of snowflakes) {
      f.wobble += 0.012;
      f.y += f.speedY;
      f.x += f.speedX + Math.sin(f.wobble) * 0.25;

      if (f.y > canvas.height + 6) {
        f.y = -6;
        f.x = Math.random() * canvas.width;
      }
      if (f.x > canvas.width + 6) f.x = -6;
      if (f.x < -6) f.x = canvas.width + 6;

      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${f.tint}, ${f.opacity})`;
      ctx.fill();
    }

    animFrameId = requestAnimationFrame(drawSnow);
  }

  resizeCanvas();
  createFlakes();
  drawSnow();

  window.addEventListener('resize', () => {
    resizeCanvas();
    createFlakes();
  });

  snowToggle.addEventListener('click', () => {
    snowEnabled = !snowEnabled;
    snowToggle.setAttribute('aria-pressed', String(snowEnabled));
    snowToggle.textContent = snowEnabled ? 'Snowfall: On' : 'Snowfall: Off';
    if (snowEnabled) {
      drawSnow();
    } else {
      if (animFrameId) cancelAnimationFrame(animFrameId);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  });

  // ------------------------------------------------------------------------
  // 2. Animated Children-at-Play Showcase Switcher
  // ------------------------------------------------------------------------
  const sceneOrder = ['blocks', 'rocket', 'train', 'bot'];
  let activeSceneIdx = 0;
  const scenes = document.querySelectorAll('.toy-scene');
  const sceneTabs = document.querySelectorAll('.scene-tab');
  const cycleBtn = document.getElementById('stage-cycle-btn');
  let sceneTimer = null;

  function showScene(sceneName) {
    activeSceneIdx = Math.max(0, sceneOrder.indexOf(sceneName));
    scenes.forEach((el) => el.classList.toggle('active', el.dataset.scene === sceneName));
    sceneTabs.forEach((tab) => tab.classList.toggle('active', tab.dataset.target === sceneName));
  }

  function startSceneAutoCycle() {
    if (sceneTimer) clearInterval(sceneTimer);
    sceneTimer = setInterval(() => {
      activeSceneIdx = (activeSceneIdx + 1) % sceneOrder.length;
      showScene(sceneOrder[activeSceneIdx]);
    }, 5000);
  }

  sceneTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      showScene(tab.dataset.target);
      startSceneAutoCycle();
    });
  });

  cycleBtn.addEventListener('click', () => {
    activeSceneIdx = (activeSceneIdx + 1) % sceneOrder.length;
    showScene(sceneOrder[activeSceneIdx]);
    startSceneAutoCycle();
  });

  startSceneAutoCycle();

  // ------------------------------------------------------------------------
  // 3. Mobile Nav & Active Section Highlighting
  // ------------------------------------------------------------------------
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mainNav = document.getElementById('main-nav');
  const navLinks = document.querySelectorAll('.nav-link');

  mobileMenuBtn.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('open');
    mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
  });

  mainNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      mainNav.classList.remove('open');
      mobileMenuBtn.setAttribute('aria-expanded', 'false');
    });
  });

  const sections = ['home', 'products', 'about', 'contact'].map((id) => document.getElementById(id));
  window.addEventListener('scroll', () => {
    const scrollPos = window.scrollY + 130;
    let current = 'home';
    for (const sec of sections) {
      if (sec && sec.offsetTop <= scrollPos) {
        current = sec.id;
      }
    }
    navLinks.forEach((l) => l.classList.toggle('active', l.dataset.section === current));
  });

  // ------------------------------------------------------------------------
  // 4. Handmade Toy Catalog Data
  // ------------------------------------------------------------------------
  const toys = [
    {
      id: 'colorstack-blocks',
      name: 'ColorStack House Blocks',
      category: 'building',
      categoryLabel: 'Building & STEM',
      age: '2-4',
      ageLabel: '2–4 yrs',
      price: 799,
      availability: 'In Stock',
      availClass: 'avail-in-stock',
      image: 'assets/products/colorstack-blocks.jpg',
      desc: 'Handcrafted beechwood building blocks painted in matte primary red, blue, and yellow, topped with our signature red roof piece.',
      benefits: [
        'Strengthens fine motor grip and hand-eye coordination',
        'Introduces early geometry, balance, and symmetry',
        'Encourages open-ended architectural storytelling'
      ],
      materials: 'Seasoned Indian Beechwood, Water-Based Matte Paints',
      dimensions: '24 cm × 18 cm × 7 cm (36 pieces + cotton pouch)',
      safety: 'Hand-sanded rounded corners • Non-toxic child-safe finish'
    },
    {
      id: 'skydart-rocket',
      name: 'SkyDart Wonder Rocket',
      category: 'building',
      categoryLabel: 'Building & STEM',
      age: '5-7',
      ageLabel: '5–7 yrs',
      price: 1199,
      availability: 'Handmade • 2–3 Days',
      availClass: 'avail-limited',
      image: 'assets/products/skydart-rocket.jpg',
      desc: 'Hand-turned wooden rocket with detachable nose cone, recessed blue porthole, and balanced yellow fins for space pretend play.',
      benefits: [
        'Sparks curiosity in space science and aerodynamics',
        'Builds imaginative storytelling and role-play confidence',
        'Tactile assembly trains finger dexterity'
      ],
      materials: 'Turned Hardwood, Child-Safe Acrylic & Beeswax Finish',
      dimensions: '22 cm tall × 11 cm base diameter',
      safety: 'Splinter-free finish • Zero sharp edges'
    },
    {
      id: 'track-express',
      name: 'Choo-Choo Track Express',
      category: 'wooden',
      categoryLabel: 'Wooden Classics',
      age: '2-4',
      ageLabel: '2–4 yrs',
      price: 1349,
      availability: 'In Stock',
      availClass: 'avail-in-stock',
      image: 'assets/products/track-express.jpg',
      desc: 'Artisan wooden locomotive and matching cargo carriage in vivid primary tones with interlocking natural wood track curves.',
      benefits: [
        'Develops gross motor rhythm and bilateral hand use',
        'Teaches cause-and-effect and track sequencing',
        'Inspires screen-free collaborative floor play'
      ],
      materials: 'Solid Beechwood, Smooth-Roll Hardwood Axles',
      dimensions: '14 track pieces + 2 train cars (loop diameter 62 cm)',
      safety: 'Firmly anchored wheels • Non-toxic water-based colors'
    },
    {
      id: 'snowglobe-puzzle',
      name: 'Winter Snowflake Logic Cube',
      category: 'christmas',
      categoryLabel: 'Christmas Editions',
      age: '5-7',
      ageLabel: '5–7 yrs',
      price: 649,
      availability: 'Limited Festive Batch',
      availClass: 'avail-limited',
      image: 'assets/products/snowglobe-puzzle.jpg',
      desc: 'December special! Interlocking icy-blue snowflake & geometric wooden tile puzzle designed for cozy winter problem solving.',
      benefits: [
        'Sharpens visual pattern recognition and memory',
        'Builds patience and logical trial-and-error thinking',
        'Compact travel-friendly wooden tray for family play'
      ],
      materials: 'Birch Ply Tray, Hand-Painted Hardwood Tiles',
      dimensions: '19 cm × 19 cm × 2.5 cm',
      safety: 'Large chunky tiles • Smooth water-resistant seal'
    },
    {
      id: 'maze-lab',
      name: 'Curious Mind Marble Maze',
      category: 'puzzles',
      categoryLabel: 'Puzzles & Logic',
      age: '8-12',
      ageLabel: '8–12 yrs',
      price: 949,
      availability: 'Handmade • 2–3 Days',
      availClass: 'avail-limited',
      image: 'assets/products/maze-lab.jpg',
      desc: 'Handcrafted wooden tabletop labyrinth with colorful primary bridges where young engineers tilt and guide marbles to the goal.',
      benefits: [
        'Trains steady wrist control, focus, and spatial planning',
        'Introduces gravity, momentum, and angle estimation',
        'Great independent or sibling challenge'
      ],
      materials: 'Natural Hardwood Frame, Painted Wooden Bridges, 4 Glass Marbles',
      dimensions: '28 cm × 24 cm × 5 cm',
      safety: 'Recommended ages 8+ (contains standard marbles)'
    },
    {
      id: 'santa-workshop-box',
      name: 'Christmas Wonder Gift Box',
      category: 'christmas',
      categoryLabel: 'Christmas Editions',
      age: '2-4',
      ageLabel: '2–4 yrs',
      price: 1599,
      availability: 'Limited Festive Batch',
      availClass: 'avail-limited',
      image: 'assets/products/santa-workshop-box.jpg',
      desc: 'Curated wooden keepsake crate packed with primary mini blocks, a miniature pull-along sleigh, and festive gift ribbon.',
      benefits: [
        'Combines sorting, stacking, and active pull-along play',
        'Reusable wooden crate doubles as bedroom toy storage',
        'Ready-to-gift December edition for birthdays & Christmas'
      ],
      materials: 'Pinewood Keepsake Crate, Beechwood Toys, Cotton Pull Cord',
      dimensions: '26 cm × 20 cm × 12 cm',
      safety: 'Non-toxic child-safe paints • Tested for toddlers'
    }
  ];

  // ------------------------------------------------------------------------
  // 5. Persistent Wishbox State
  // ------------------------------------------------------------------------
  const wishbox = new Map();

  function loadWishbox() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') {
        Object.entries(parsed).forEach(([id, qty]) => {
          const validToy = toys.some((t) => t.id === id);
          const count = Number(qty);
          if (validToy && Number.isInteger(count) && count > 0) {
            wishbox.set(id, count);
          }
        });
      }
    } catch {
      // Ignore storage read errors in restricted environments
    }
  }

  function saveWishbox() {
    try {
      const obj = Object.fromEntries(wishbox.entries());
      localStorage.setItem(STORAGE_KEY, JSON.stringify(obj));
    } catch {
      // Ignore storage write errors
    }
  }

  loadWishbox();

  // ------------------------------------------------------------------------
  // 6. Products Rendering & Filtering
  // ------------------------------------------------------------------------
  const productsGrid = document.getElementById('products-grid');
  const categoryBtns = document.querySelectorAll('.filter-btn');
  const ageFilter = document.getElementById('age-filter');
  const searchInput = document.getElementById('product-search');
  let activeCat = 'all';

  function formatINR(amount) {
    return `₹${Number(amount).toLocaleString('en-IN')}`;
  }

  function renderProducts() {
    const ageVal = ageFilter.value;
    const query = searchInput.value.trim().toLowerCase();

    const filtered = toys.filter((toy) => {
      const catMatch = activeCat === 'all' || toy.category === activeCat;
      const ageMatch = ageVal === 'all' || toy.age === ageVal;
      const textMatch =
        !query ||
        toy.name.toLowerCase().includes(query) ||
        toy.desc.toLowerCase().includes(query) ||
        toy.benefits.some((b) => b.toLowerCase().includes(query));
      return catMatch && ageMatch && textMatch;
    });

    if (filtered.length === 0) {
      productsGrid.innerHTML = `
        <div style="grid-column: 1/-1; text-align:center; padding: 3rem 1rem; color: var(--text-muted);">
          No handmade toys matched your filter. Try clearing the search or choosing <strong>All Toys</strong>.
        </div>`;
      return;
    }

    productsGrid.innerHTML = filtered
      .map((toy) => {
        const qtyInWishbox = wishbox.get(toy.id) || 0;
        const addLabel = qtyInWishbox > 0 ? `In Wishbox (${qtyInWishbox}) +` : 'Add to Wishbox';
        return `
          <article class="product-card">
            <button type="button" class="product-photo-btn quick-view-btn" data-id="${toy.id}" aria-label="View details for ${toy.name}">
              <img src="${toy.image}" alt="${toy.name} handmade wooden toy" class="product-photo" loading="lazy" />
            </button>
            <div class="product-body">
              <div class="product-badges">
                <span class="age-pill">Ages ${toy.ageLabel}</span>
                <span class="avail-pill ${toy.availClass}">${toy.availability}</span>
              </div>
              <div class="product-header-row">
                <h3 class="product-title">
                  <button type="button" class="product-title-btn quick-view-btn" data-id="${toy.id}">${toy.name}</button>
                </h3>
                <span class="product-price">${formatINR(toy.price)}</span>
              </div>
              <p class="product-desc">${toy.desc}</p>
              <ul class="product-benefits">
                ${toy.benefits.slice(0, 2).map((b) => `<li>${b}</li>`).join('')}
              </ul>
              <div class="product-actions">
                <button type="button" class="btn btn-sm btn-ghost quick-view-btn" data-id="${toy.id}">Details</button>
                <button type="button" class="btn btn-sm btn-primary add-wish-btn" data-id="${toy.id}">${addLabel}</button>
              </div>
            </div>
          </article>`;
      })
      .join('');
  }

  categoryBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeCat = btn.dataset.cat;
      categoryBtns.forEach((b) => b.classList.toggle('active', b === btn));
      renderProducts();
    });
  });

  ageFilter.addEventListener('change', renderProducts);
  searchInput.addEventListener('input', renderProducts);

  // ------------------------------------------------------------------------
  // 7. Wishbox Drawer, Product Detail Modal & Itemized WhatsApp Inquiry
  // ------------------------------------------------------------------------
  const wishboxBtn = document.getElementById('wishbox-btn');
  const wishboxDrawer = document.getElementById('wishbox-drawer');
  const closeDrawerBtn = document.getElementById('close-drawer');
  const drawerBackdrop = document.getElementById('drawer-backdrop');
  const wishboxItemsEl = document.getElementById('wishbox-items');
  const wishboxCountEl = document.getElementById('wishbox-count');
  const wishboxSubtitleEl = document.getElementById('wishbox-subtitle');
  const wishboxItemCountEl = document.getElementById('wishbox-item-count');
  const wishboxTotalEl = document.getElementById('wishbox-total');
  const wishboxWhatsappBtn = document.getElementById('wishbox-whatsapp-btn');
  const wishboxCopyBtn = document.getElementById('wishbox-copy-btn');
  const wishboxClearBtn = document.getElementById('wishbox-clear-btn');

  const toyModal = document.getElementById('toy-modal');
  const modalContent = document.getElementById('modal-content');
  const closeModalBtn = document.getElementById('close-modal');
  const modalBackdrop = document.getElementById('modal-backdrop');
  const toastEl = document.getElementById('toast');

  let toastTimer = null;
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2500);
  }

  function addToWishbox(id, qty = 1) {
    wishbox.set(id, (wishbox.get(id) || 0) + qty);
    saveWishbox();
    updateWishboxUI();
    renderProducts();
  }

  function setWishboxQty(id, newQty) {
    if (newQty <= 0) {
      wishbox.delete(id);
    } else {
      wishbox.set(id, newQty);
    }
    saveWishbox();
    updateWishboxUI();
    renderProducts();
  }

  function buildItemizedText() {
    if (wishbox.size === 0) return '';
    const lines = ['Hello CONCEPT HOUSE (@concepthouse.in)! I would like to inquire about these handmade toys:', ''];
    let idx = 1;
    let totalItems = 0;
    let totalAmount = 0;

    wishbox.forEach((qty, id) => {
      const toy = toys.find((t) => t.id === id);
      if (!toy) return;
      const lineTotal = toy.price * qty;
      totalItems += qty;
      totalAmount += lineTotal;
      lines.push(`${idx}. ${toy.name} (x${qty}) — ${formatINR(toy.price)} each = ${formatINR(lineTotal)}`);
      idx += 1;
    });

    lines.push('');
    lines.push(`Total Items: ${totalItems}`);
    lines.push(`Estimated Total: ${formatINR(totalAmount)}`);
    return lines.join('\n');
  }

  function updateWishboxUI() {
    let totalCount = 0;
    let totalAmount = 0;
    const rows = [];

    wishbox.forEach((qty, id) => {
      const toy = toys.find((t) => t.id === id);
      if (!toy) return;
      totalCount += qty;
      const lineTotal = toy.price * qty;
      totalAmount += lineTotal;
      rows.push(`
        <div class="wish-item">
          <img src="${toy.image}" alt="${toy.name}" class="wish-thumb" />
          <div class="wish-info">
            <strong>${toy.name}</strong>
            <div class="wish-unit-price">${formatINR(toy.price)} each</div>
            <div class="wish-line-total">${formatINR(lineTotal)}</div>
          </div>
          <div class="wish-qty-controls">
            <button type="button" class="qty-btn qty-dec" data-id="${toy.id}" aria-label="Decrease quantity of ${toy.name}">−</button>
            <span class="qty-val">${qty}</span>
            <button type="button" class="qty-btn qty-inc" data-id="${toy.id}" aria-label="Increase quantity of ${toy.name}">+</button>
          </div>
          <button type="button" class="remove-icon-btn remove-wish-btn" data-id="${toy.id}" aria-label="Remove ${toy.name}">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true">
              <polyline points="3 6 5 6 21 6"/>
              <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>
              <path d="M10 11v6M14 11v6"/>
            </svg>
          </button>
        </div>
      `);
    });

    wishboxCountEl.textContent = String(totalCount);
    wishboxItemCountEl.textContent = String(totalCount);
    wishboxSubtitleEl.textContent = `${totalCount} ${totalCount === 1 ? 'item' : 'items'} selected`;
    wishboxTotalEl.textContent = formatINR(totalAmount);

    wishboxItemsEl.innerHTML =
      rows.length > 0
        ? rows.join('')
        : '<p style="color:var(--text-muted); text-align:center; margin-top:2.5rem;">Your Toy Wishbox is empty. Add handmade toys from <strong>OUR PRODUCTS</strong> to build an itemized inquiry.</p>';
  }

  function openDrawer() {
    wishboxDrawer.classList.add('open');
    wishboxDrawer.setAttribute('aria-hidden', 'false');
  }

  function closeDrawer() {
    wishboxDrawer.classList.remove('open');
    wishboxDrawer.setAttribute('aria-hidden', 'true');
  }

  function openProductDetail(toyId) {
    const toy = toys.find((t) => t.id === toyId);
    if (!toy) return;
    let detailQty = 1;

    modalContent.innerHTML = `
      <div class="detail-grid">
        <div class="detail-photo-wrap">
          <img src="${toy.image}" alt="${toy.name}" class="detail-photo" />
        </div>
        <div class="detail-info">
          <div class="product-badges">
            <span class="age-pill">${toy.categoryLabel} &bull; Ages ${toy.ageLabel}</span>
            <span class="avail-pill ${toy.availClass}">${toy.availability}</span>
          </div>
          <h2 id="modal-title">${toy.name}</h2>
          <p class="detail-price">${formatINR(toy.price)}</p>
          <p class="detail-desc">${toy.desc}</p>

          <h4 class="detail-benefits-title">Learning &amp; Play Benefits</h4>
          <ul class="detail-benefits-list">
            ${toy.benefits.map((b) => `<li>${b}</li>`).join('')}
          </ul>

          <div class="detail-specs">
            <p><strong>Materials:</strong> ${toy.materials}</p>
            <p><strong>Size / Contents:</strong> ${toy.dimensions}</p>
            <p><strong>Safety:</strong> ${toy.safety}</p>
          </div>

          <div class="detail-action-bar">
            <div class="detail-qty-box">
              <button type="button" class="qty-btn" id="detail-dec" aria-label="Decrease quantity">−</button>
              <span class="qty-val" id="detail-qty-val">1</span>
              <button type="button" class="qty-btn" id="detail-inc" aria-label="Increase quantity">+</button>
            </div>
            <button type="button" class="btn btn-primary" id="detail-add-btn">Add to Wishbox</button>
            <a href="https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(`Hi CONCEPT HOUSE! I'd like to inquire about "${toy.name}" (${formatINR(toy.price)}).`)}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary">
              Ask on WhatsApp
            </a>
          </div>
        </div>
      </div>
    `;

    const qtyDisplay = document.getElementById('detail-qty-val');
    document.getElementById('detail-dec').addEventListener('click', () => {
      if (detailQty > 1) {
        detailQty -= 1;
        qtyDisplay.textContent = String(detailQty);
      }
    });
    document.getElementById('detail-inc').addEventListener('click', () => {
      detailQty += 1;
      qtyDisplay.textContent = String(detailQty);
    });
    document.getElementById('detail-add-btn').addEventListener('click', () => {
      addToWishbox(toy.id, detailQty);
      closeModal();
      showToast(`Added ${detailQty} × ${toy.name} to Wishbox`);
    });

    toyModal.classList.add('open');
    toyModal.setAttribute('aria-hidden', 'false');
  }

  function closeModal() {
    toyModal.classList.remove('open');
    toyModal.setAttribute('aria-hidden', 'true');
  }

  productsGrid.addEventListener('click', (e) => {
    const quickBtn = e.target.closest('.quick-view-btn');
    const addBtn = e.target.closest('.add-wish-btn');
    if (quickBtn) {
      openProductDetail(quickBtn.dataset.id);
    } else if (addBtn) {
      const id = addBtn.dataset.id;
      const toy = toys.find((t) => t.id === id);
      addToWishbox(id, 1);
      showToast(`Added ${toy ? toy.name : 'toy'} to Wishbox`);
    }
  });

  wishboxItemsEl.addEventListener('click', (e) => {
    const decBtn = e.target.closest('.qty-dec');
    const incBtn = e.target.closest('.qty-inc');
    const rmBtn = e.target.closest('.remove-wish-btn');
    if (decBtn) {
      const id = decBtn.dataset.id;
      setWishboxQty(id, (wishbox.get(id) || 1) - 1);
    } else if (incBtn) {
      const id = incBtn.dataset.id;
      setWishboxQty(id, (wishbox.get(id) || 0) + 1);
    } else if (rmBtn) {
      setWishboxQty(rmBtn.dataset.id, 0);
    }
  });

  wishboxBtn.addEventListener('click', openDrawer);
  closeDrawerBtn.addEventListener('click', closeDrawer);
  drawerBackdrop.addEventListener('click', closeDrawer);
  closeModalBtn.addEventListener('click', closeModal);
  modalBackdrop.addEventListener('click', closeModal);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeModal();
      closeDrawer();
    }
  });

  wishboxWhatsappBtn.addEventListener('click', () => {
    const text = buildItemizedText();
    if (!text) {
      showToast('Add at least one toy to your Wishbox first!');
      return;
    }
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  });

  wishboxCopyBtn.addEventListener('click', async () => {
    const text = buildItemizedText();
    if (!text) {
      showToast('Your Wishbox is empty.');
      return;
    }
    try {
      await navigator.clipboard.writeText(text);
      showToast('Itemized Wishbox list copied!');
    } catch {
      showToast('Unable to copy automatically.');
    }
  });

  wishboxClearBtn.addEventListener('click', () => {
    if (wishbox.size === 0) return;
    wishbox.clear();
    saveWishbox();
    updateWishboxUI();
    renderProducts();
    showToast('Wishbox cleared.');
  });

  renderProducts();
  updateWishboxUI();

  // ------------------------------------------------------------------------
  // 8. Contact Form, Copy Buttons & WhatsApp Action
  // ------------------------------------------------------------------------
  document.querySelectorAll('.copy-btn').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const text = btn.dataset.copy;
      try {
        await navigator.clipboard.writeText(text);
        showToast(`Copied ${text}`);
      } catch {
        showToast(text);
      }
    });
  });

  const contactForm = document.getElementById('contact-form');
  const feedback = document.getElementById('form-feedback');
  const whatsappBtn = document.getElementById('whatsapp-send-btn');

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('c-name').value.trim();
    const phone = document.getElementById('c-phone').value.trim();
    const msg = document.getElementById('c-message').value.trim();

    if (!name || !phone || !msg) {
      feedback.className = 'form-feedback err';
      feedback.textContent = 'Please fill in your name, phone number, and message.';
      return;
    }

    feedback.className = 'form-feedback ok';
    feedback.textContent = `Thank you, ${name}! Click "Send via WhatsApp" for an instant reply on +91 9319407451, or DM @concepthouse.in.`;
    showToast('Inquiry details ready!');
  });

  whatsappBtn.addEventListener('click', () => {
    const name = document.getElementById('c-name').value.trim() || 'Customer';
    const interest = document.getElementById('c-interest').value;
    const age = document.getElementById('c-age').value;
    const msg = document.getElementById('c-message').value.trim() || 'Hello! I would like to inquire about CONCEPT HOUSE handmade toys.';
    const fullText = `Hi CONCEPT HOUSE (@concepthouse.in)!\nName: ${name}\nInterest: ${interest}\nChild Age: ${age}\nMessage: ${msg}`;
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(fullText)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  });
})();
