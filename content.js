(function () {
  'use strict';
  if (document.getElementById('haul-tab')) return;

  // ── Fonts ─────────────────────────────────────────────────────────────────
  const fontLink = document.createElement('link');
  fontLink.rel = 'stylesheet';
  fontLink.href = 'https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700&family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500;9..40,600&display=swap';
  document.head.appendChild(fontLink);

  // ── CSS ───────────────────────────────────────────────────────────────────
  const styleEl = document.createElement('style');
  styleEl.id = 'haul-styles';
  styleEl.textContent = `
    /* ── Shared tokens ──────────────────────────────────────────────── */
    #haul-tab, #haul-sidebar {
      --plum:       #2D1B22;
      --rose:       #C4869A;
      --rose-soft:  #F7EEF1;
      --rose-mid:   #EDCFD8;
      --blush:      #FAF3F5;
      --white:      #FFFFFF;
      --ink:        #1A1118;
      --ink-60:     #7C6C74;
      --ink-30:     #BDB0B5;
      --border:     #F0E4E8;
      --border-md:  #E2D0D6;
      --shadow:     rgba(45,27,34,0.07);
    }

    /* ── Tab ────────────────────────────────────────────────────────── */
    #haul-tab {
      all: initial;
      font-family: 'DM Sans', sans-serif !important;
      position: fixed !important;
      right: 0 !important;
      top: 50% !important;
      transform: translateY(-50%) !important;
      z-index: 2147483646 !important;
      cursor: pointer !important;
      background: var(--plum) !important;
      border-radius: 12px 0 0 12px !important;
      padding: 20px 10px !important;
      display: flex !important;
      align-items: center !important;
      justify-content: center !important;
      transition: right 0.44s cubic-bezier(0.4,0,0.2,1), background 0.2s !important;
      box-shadow: -3px 0 18px rgba(45,27,34,0.22) !important;
      user-select: none !important;
    }
    #haul-tab:hover { background: #3D2530 !important; }
    #haul-tab.is-open { right: 360px !important; }

    .ht-inner {
      display: flex !important;
      flex-direction: column !important;
      align-items: center !important;
      gap: 10px !important;
      writing-mode: vertical-lr !important;
      transform: rotate(180deg) !important;
    }
    .ht-sparkle {
      color: #E8A8BE !important;
      display: block !important;
      flex-shrink: 0 !important;
    }
    .ht-label {
      font-family: 'Playfair Display', Georgia, serif !important;
      font-size: 13px !important;
      font-weight: 700 !important;
      letter-spacing: 0.2em !important;
      color: #FDF8FA !important;
      text-transform: uppercase !important;
      line-height: 1 !important;
    }

    /* ── Sidebar shell ──────────────────────────────────────────────── */
    #haul-sidebar {
      all: initial;
      font-family: 'DM Sans', -apple-system, sans-serif !important;
      position: fixed !important;
      top: 0 !important; right: 0 !important; bottom: 0 !important;
      width: 360px !important;
      z-index: 2147483647 !important;
      transform: translateX(100%) !important;
      transition: transform 0.44s cubic-bezier(0.4,0,0.2,1) !important;
      background: var(--white) !important;
      box-shadow: -16px 0 56px rgba(45,27,34,0.12), -1px 0 0 var(--border) !important;
      display: flex !important;
      flex-direction: column !important;
    }
    #haul-sidebar.is-open { transform: translateX(0) !important; }
    #haul-sidebar * {
      box-sizing: border-box !important;
      font-family: 'DM Sans', -apple-system, sans-serif !important;
    }
    .hs-inner {
      display: flex !important;
      flex-direction: column !important;
      height: 100% !important;
      overflow: hidden !important;
    }

    /* ── Header ─────────────────────────────────────────────────────── */
    .hs-header {
      display: flex !important;
      align-items: center !important;
      justify-content: space-between !important;
      padding: 18px 18px 14px !important;
      flex-shrink: 0 !important;
      background: var(--white) !important;
      border-bottom: 1.5px solid transparent !important;
      border-image: linear-gradient(90deg, var(--rose-mid), var(--rose) 60%, var(--rose-soft)) 1 !important;
    }
    .hs-logo { display: flex !important; flex-direction: column !important; gap: 2px !important; }
    .hs-logo-name {
      font-family: 'Playfair Display', Georgia, serif !important;
      font-size: 24px !important;
      font-weight: 700 !important;
      letter-spacing: 0.1em !important;
      color: var(--ink) !important;
      line-height: 1 !important;
      text-transform: uppercase !important;
      display: block !important;
    }
    .hs-logo-tag {
      font-size: 10px !important;
      font-weight: 400 !important;
      color: var(--rose) !important;
      letter-spacing: 0.06em !important;
      text-transform: uppercase !important;
      display: block !important;
    }
    .hs-close {
      all: unset !important;
      width: 30px !important; height: 30px !important;
      border-radius: 50% !important;
      border: 1px solid var(--border-md) !important;
      cursor: pointer !important;
      display: flex !important;
      align-items: center !important;
      justify-content: center !important;
      color: var(--ink-60) !important;
      transition: all 0.15s !important;
      flex-shrink: 0 !important;
    }
    .hs-close:hover { background: var(--ink) !important; color: #FDF8FA !important; border-color: var(--ink) !important; }

    /* ── Product banner ─────────────────────────────────────────────── */
    .hs-product {
      padding: 12px 18px !important;
      border-bottom: 1px solid var(--border) !important;
      background: var(--blush) !important;
      flex-shrink: 0 !important;
      display: flex !important;
      flex-direction: column !important;
      gap: 2px !important;
      min-height: 1px !important;
    }
    .hs-product-brand {
      font-size: 9.5px !important;
      font-weight: 600 !important;
      letter-spacing: 0.1em !important;
      text-transform: uppercase !important;
      color: var(--rose) !important;
      display: block !important;
    }
    .hs-product-name {
      font-size: 12.5px !important;
      font-weight: 500 !important;
      color: var(--ink) !important;
      white-space: nowrap !important;
      overflow: hidden !important;
      text-overflow: ellipsis !important;
      display: block !important;
    }
    .hs-product:empty { display: none !important; }

    /* ── Filter chips ───────────────────────────────────────────────── */
    .hs-filters {
      display: flex !important;
      gap: 6px !important;
      padding: 10px 18px !important;
      border-bottom: 1px solid var(--border) !important;
      flex-shrink: 0 !important;
      overflow-x: auto !important;
      scrollbar-width: none !important;
    }
    .hs-filters::-webkit-scrollbar { display: none !important; }
    .hs-chip {
      all: unset !important;
      display: inline-flex !important;
      align-items: center !important;
      gap: 4px !important;
      padding: 5px 11px !important;
      border-radius: 20px !important;
      border: 1px solid var(--border-md) !important;
      background: var(--white) !important;
      font-size: 11px !important;
      font-weight: 500 !important;
      color: var(--ink-60) !important;
      cursor: pointer !important;
      white-space: nowrap !important;
      transition: all 0.17s !important;
      flex-shrink: 0 !important;
    }
    .hs-chip:hover { border-color: var(--rose) !important; color: var(--rose) !important; }
    .hs-chip.active {
      background: var(--plum) !important;
      border-color: var(--plum) !important;
      color: #FDF8FA !important;
    }

    /* ── Body / scroll ──────────────────────────────────────────────── */
    .hs-body {
      flex: 1 !important;
      overflow-y: auto !important;
      padding: 14px 12px 32px !important;
      scrollbar-width: thin !important;
      scrollbar-color: var(--rose-mid) transparent !important;
    }
    .hs-body::-webkit-scrollbar { width: 3px !important; }
    .hs-body::-webkit-scrollbar-thumb { background: var(--rose-mid) !important; border-radius: 4px !important; }

    /* ── Result count ───────────────────────────────────────────────── */
    .hs-count {
      font-size: 10.5px !important;
      color: var(--ink-30) !important;
      letter-spacing: 0.04em !important;
      text-transform: uppercase !important;
      margin-bottom: 10px !important;
      display: block !important;
    }

    /* ── Loading skeletons ──────────────────────────────────────────── */
    .hs-skeleton-grid {
      display: grid !important;
      grid-template-columns: 1fr 1fr !important;
      gap: 10px !important;
    }
    .hs-skel-card {
      border-radius: 14px !important;
      overflow: hidden !important;
      border: 1px solid var(--border) !important;
      background: var(--white) !important;
    }
    .hs-skel-thumb {
      aspect-ratio: 9/16 !important;
      background: linear-gradient(90deg, #F5E8EC 0%, #FDF0F3 50%, #F5E8EC 100%) !important;
      background-size: 200% 100% !important;
      animation: haul-shimmer 1.6s ease-in-out infinite !important;
    }
    .hs-skel-line {
      margin: 9px 10px 0 !important;
      height: 9px !important;
      border-radius: 5px !important;
      background: linear-gradient(90deg, #F5E8EC 0%, #FDF0F3 50%, #F5E8EC 100%) !important;
      background-size: 200% 100% !important;
      animation: haul-shimmer 1.6s ease-in-out infinite !important;
    }
    .hs-skel-line-short { width: 60% !important; margin-top: 6px !important; margin-bottom: 10px !important; }
    @keyframes haul-shimmer {
      0%   { background-position: 200% 0; }
      100% { background-position: -200% 0; }
    }

    /* ── States ─────────────────────────────────────────────────────── */
    .hs-state {
      display: flex !important;
      flex-direction: column !important;
      align-items: center !important;
      padding: 48px 20px !important;
      text-align: center !important;
    }
    .hs-state.hidden { display: none !important; }
    .hs-state p {
      font-size: 13px !important;
      color: var(--ink-60) !important;
      line-height: 1.55 !important;
      margin: 0 !important;
    }
    .hs-err-icon { color: var(--rose) !important; margin-bottom: 14px !important; }
    .hs-retry {
      all: unset !important;
      margin-top: 14px !important;
      padding: 8px 20px !important;
      border-radius: 20px !important;
      background: var(--plum) !important;
      color: #FDF8FA !important;
      font-size: 12px !important;
      font-weight: 500 !important;
      cursor: pointer !important;
      letter-spacing: 0.02em !important;
      transition: background 0.15s !important;
    }
    .hs-retry:hover { background: #3D2530 !important; }

    /* ── Grid ───────────────────────────────────────────────────────── */
    .hs-grid {
      display: grid !important;
      grid-template-columns: 1fr 1fr !important;
      gap: 10px !important;
    }

    /* ── Card ───────────────────────────────────────────────────────── */
    .hs-card {
      background: var(--white) !important;
      border-radius: 14px !important;
      overflow: hidden !important;
      cursor: pointer !important;
      border: 1px solid var(--border) !important;
      transition: transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s !important;
      display: block !important;
    }
    .hs-card:hover {
      transform: translateY(-3px) !important;
      box-shadow: 0 10px 28px var(--shadow) !important;
      border-color: var(--border-md) !important;
    }

    /* ── Thumbnail ──────────────────────────────────────────────────── */
    .hs-thumb {
      position: relative !important;
      aspect-ratio: 9/16 !important;
      background: var(--rose-soft) !important;
      overflow: hidden !important;
    }
    .hs-thumb img {
      width: 100% !important;
      height: 100% !important;
      object-fit: cover !important;
      display: block !important;
      transition: transform 0.3s ease !important;
    }
    .hs-card:hover .hs-thumb img { transform: scale(1.04) !important; }
    .hs-thumb-ph {
      width: 100% !important;
      height: 100% !important;
      background: linear-gradient(160deg, #F7EEF1 0%, #EDD4DC 100%) !important;
      display: flex !important;
      flex-direction: column !important;
      align-items: center !important;
      justify-content: center !important;
      padding: 12px !important;
      gap: 8px !important;
    }
    .hs-thumb-ph-icon { color: var(--rose-mid) !important; flex-shrink: 0 !important; }
    .hs-thumb-ph-title {
      font-size: 10px !important;
      color: var(--ink-60) !important;
      text-align: center !important;
      line-height: 1.4 !important;
      display: -webkit-box !important;
      -webkit-line-clamp: 3 !important;
      -webkit-box-orient: vertical !important;
      overflow: hidden !important;
    }

    /* Hover overlay */
    .hs-thumb-overlay {
      position: absolute !important;
      inset: 0 !important;
      background: rgba(45,27,34,0.28) !important;
      display: flex !important;
      align-items: center !important;
      justify-content: center !important;
      opacity: 0 !important;
      transition: opacity 0.18s !important;
    }
    .hs-card:hover .hs-thumb-overlay { opacity: 1 !important; }
    .hs-play-btn {
      width: 44px !important; height: 44px !important;
      background: rgba(253,248,250,0.95) !important;
      border-radius: 50% !important;
      display: flex !important;
      align-items: center !important;
      justify-content: center !important;
      color: var(--plum) !important;
      padding-left: 2px !important;
      box-shadow: 0 2px 14px rgba(45,27,34,0.2) !important;
    }

    /* Badges */
    .hs-views {
      position: absolute !important;
      bottom: 7px !important; right: 7px !important;
      background: rgba(26,17,24,0.65) !important;
      color: #fff !important;
      font-size: 9.5px !important;
      font-weight: 500 !important;
      padding: 2px 7px !important;
      border-radius: 20px !important;
      backdrop-filter: blur(3px) !important;
      letter-spacing: 0.02em !important;
      line-height: 1.6 !important;
    }
    .hs-fav-btn {
      position: absolute !important;
      top: 7px !important; left: 7px !important;
      width: 26px !important; height: 26px !important;
      background: rgba(253,248,250,0.88) !important;
      border: none !important;
      border-radius: 50% !important;
      cursor: pointer !important;
      display: flex !important;
      align-items: center !important;
      justify-content: center !important;
      opacity: 0 !important;
      transition: opacity 0.15s, transform 0.15s !important;
      padding: 0 !important;
      color: var(--ink-30) !important;
      backdrop-filter: blur(4px) !important;
    }
    .hs-card:hover .hs-fav-btn { opacity: 1 !important; }
    .hs-fav-btn.saved { opacity: 1 !important; color: #E05578 !important; }
    .hs-fav-btn:hover { transform: scale(1.15) !important; }

    /* ── Card meta ──────────────────────────────────────────────────── */
    .hs-meta { padding: 9px 10px 11px !important; }
    .hs-title {
      font-size: 11px !important;
      font-weight: 400 !important;
      line-height: 1.45 !important;
      color: var(--ink) !important;
      display: -webkit-box !important;
      -webkit-line-clamp: 2 !important;
      -webkit-box-orient: vertical !important;
      overflow: hidden !important;
      margin: 0 0 4px !important;
    }
    .hs-author-row {
      display: flex !important;
      align-items: center !important;
      justify-content: space-between !important;
      gap: 4px !important;
    }
    .hs-author {
      font-size: 10px !important;
      color: var(--rose) !important;
      font-weight: 500 !important;
      white-space: nowrap !important;
      overflow: hidden !important;
      text-overflow: ellipsis !important;
      flex: 1 !important;
    }
    .hs-time {
      font-size: 9.5px !important;
      color: var(--ink-30) !important;
      flex-shrink: 0 !important;
    }

    /* ── Saved tab state ────────────────────────────────────────────── */
    .hs-saved-empty {
      display: flex !important;
      flex-direction: column !important;
      align-items: center !important;
      padding: 48px 20px !important;
      text-align: center !important;
      gap: 8px !important;
    }
    .hs-saved-empty svg { color: var(--rose-mid) !important; }
    .hs-saved-empty p {
      font-size: 12.5px !important;
      color: var(--ink-60) !important;
      line-height: 1.5 !important;
      margin: 0 !important;
    }
  `;
  document.head.appendChild(styleEl);

  // ── Utilities ─────────────────────────────────────────────────────────────
  function esc(s) {
    return String(s || '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
  }

  function fmtViews(n) {
    n = Number(n) || 0;
    if (n >= 1e6) return `${(n/1e6).toFixed(1)}M`;
    if (n >= 1e3) return `${(n/1e3).toFixed(0)}K`;
    return String(n);
  }

  function relTime(unix) {
    if (!unix) return '';
    const s = Math.floor(Date.now() / 1000) - unix;
    if (s < 60)      return 'just now';
    if (s < 3600)    return `${Math.floor(s/60)}m ago`;
    if (s < 86400)   return `${Math.floor(s/3600)}h ago`;
    if (s < 2592000) return `${Math.floor(s/86400)}d ago`;
    if (s < 31536000) return `${Math.floor(s/2592000)}mo ago`;
    return `${Math.floor(s/31536000)}y ago`;
  }

  // ── Favourites ────────────────────────────────────────────────────────────
  const FAV_KEY = 'haul_favs';
  function getFavs() { try { return JSON.parse(localStorage.getItem(FAV_KEY)) || []; } catch { return []; } }
  function isFav(id) { return getFavs().includes(String(id)); }
  function toggleFav(id) {
    id = String(id);
    const favs = getFavs();
    const idx = favs.indexOf(id);
    if (idx >= 0) favs.splice(idx, 1); else favs.push(id);
    localStorage.setItem(FAV_KEY, JSON.stringify(favs));
    return idx < 0;
  }

  // ── Filter config ──────────────────────────────────────────────────────────
  const FILTERS = [
    { key: 'honest review', label: 'Honest Review', icon: '💬' },
    { key: 'dupe',          label: 'Dupe',          icon: '💡' },
  ];
  let activeFilter = 'honest review';

  // ── Build DOM ─────────────────────────────────────────────────────────────
  const tab = document.createElement('div');
  tab.id = 'haul-tab';
  tab.setAttribute('role', 'button');
  tab.setAttribute('tabindex', '0');
  tab.setAttribute('aria-label', 'Open Haul reviews');
  tab.innerHTML = `
    <div class="ht-inner">
      <svg class="ht-sparkle" viewBox="0 0 12 12" width="11" height="11" fill="none" aria-hidden="true">
        <path d="M6 1L7.3 4.7L11 6L7.3 7.3L6 11L4.7 7.3L1 6L4.7 4.7Z" fill="currentColor"/>
      </svg>
      <span class="ht-label">HAUL</span>
    </div>
  `;

  const sidebar = document.createElement('div');
  sidebar.id = 'haul-sidebar';
  sidebar.setAttribute('role', 'complementary');
  sidebar.setAttribute('aria-label', 'Haul TikTok reviews panel');
  sidebar.innerHTML = `
    <div class="hs-inner">

      <header class="hs-header">
        <div class="hs-logo">
          <span class="hs-logo-name">HAUL</span>
          <span class="hs-logo-tag">TikTok reviews</span>
        </div>
        <button class="hs-close" aria-label="Close">
          <svg viewBox="0 0 14 14" width="13" height="13" fill="none" aria-hidden="true">
            <path d="M1 1L13 13M13 1L1 13" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
          </svg>
        </button>
      </header>

      <div class="hs-product" id="hs-product">
        <span class="hs-product-brand" id="hs-brand"></span>
        <span class="hs-product-name" id="hs-name"></span>
      </div>

      <div class="hs-filters" id="hs-filters">
        ${FILTERS.map(f => `
          <button class="hs-chip${f.key === activeFilter ? ' active' : ''}" data-filter="${esc(f.key)}">
            ${f.icon} ${f.label}
          </button>
        `).join('')}
      </div>

      <div class="hs-body" id="hs-body">

        <div id="hs-loading" class="hs-state">
          <div class="hs-skeleton-grid" style="width:100%">
            ${[1,2,3,4,5,6].map(() => `
              <div class="hs-skel-card">
                <div class="hs-skel-thumb"></div>
                <div class="hs-skel-line"></div>
                <div class="hs-skel-line hs-skel-line-short"></div>
              </div>
            `).join('')}
          </div>
        </div>

        <div id="hs-error" class="hs-state hidden">
          <svg class="hs-err-icon" viewBox="0 0 24 24" width="32" height="32" fill="none" aria-hidden="true">
            <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="1.5"/>
            <path d="M12 7v6M12 16.5v.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
          </svg>
          <p id="hs-error-msg">Something went wrong.</p>
          <button class="hs-retry" id="hs-retry">Try again</button>
        </div>

        <div id="hs-results" class="hs-state hidden" style="padding:0;align-items:stretch;">
          <span class="hs-count" id="hs-count"></span>
          <div class="hs-grid" id="hs-grid"></div>
        </div>

      </div>
    </div>
  `;

  document.body.appendChild(tab);
  document.body.appendChild(sidebar);

  // ── State helpers ──────────────────────────────────────────────────────────
  function showState(id) {
    ['hs-loading', 'hs-error', 'hs-results'].forEach(s => {
      const el = document.getElementById(s);
      if (el) el.classList.toggle('hidden', s !== id);
    });
  }

  // ── Open / close ───────────────────────────────────────────────────────────
  let isOpen = false;

  function openSidebar() {
    isOpen = true;
    tab.classList.add('is-open');
    sidebar.classList.add('is-open');
    tab.setAttribute('aria-expanded', 'true');
  }
  function closeSidebar() {
    isOpen = false;
    tab.classList.remove('is-open');
    sidebar.classList.remove('is-open');
    tab.setAttribute('aria-expanded', 'false');
  }

  tab.addEventListener('click', () => isOpen ? closeSidebar() : openSidebar());
  tab.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); isOpen ? closeSidebar() : openSidebar(); }
  });
  sidebar.querySelector('.hs-close').addEventListener('click', closeSidebar);

  // ── Filter chips ───────────────────────────────────────────────────────────
  let currentQuery = '';

  sidebar.querySelector('#hs-filters').addEventListener('click', e => {
    const chip = e.target.closest('.hs-chip');
    if (!chip) return;
    const key = chip.dataset.filter;
    if (key === activeFilter) return;
    activeFilter = key;
    sidebar.querySelectorAll('.hs-chip').forEach(c => c.classList.toggle('active', c.dataset.filter === key));
    if (currentQuery) loadVideos(currentQuery, key);
  });


  // ── Seeded gradient placeholder — deterministic from video_id ────────────────
  function seededGradient(videoId) {
    let h = 0;
    const s = String(videoId);
    for (let i = 0; i < s.length; i++) h = (Math.imul(31, h) + s.charCodeAt(i)) | 0;
    const abs   = Math.abs(h);
    const hue   = 325 + (abs % 50);                  // 325–375 → dusty rose / blush / mauve
    const hue2  = ((hue + 20) % 360);
    const angle = 125 + ((abs >> 4) % 70);           // 125–195°
    const l1    = 76 + ((abs >> 8)  % 14);           // 76–90 lightness
    const l2    = 68 + ((abs >> 12) % 14);           // 68–82 lightness
    return `linear-gradient(${angle}deg, hsl(${hue},40%,${l1}%) 0%, hsl(${hue2},30%,${l2}%) 100%)`;
  }

  // ── Thumbnail loader — oEmbed API via BG worker, gradient fallback ───────────
  function loadThumb(img, v, views) {
    const showGradient = () => {
      const thumb = img.closest('.hs-thumb');
      if (!thumb) return;
      img.remove();
      thumb.style.background = seededGradient(v.video_id);
    };
    const authorId = v.author?.unique_id;
    if (!authorId || !v.video_id) { showGradient(); return; }
    try {
      chrome.runtime.sendMessage(
        { type: 'FETCH_THUMB', videoId: v.video_id, authorId },
        response => {
          if (chrome.runtime.lastError || !response?.data) { showGradient(); return; }
          img.src = response.data;
        }
      );
    } catch (_) { showGradient(); }
  }

  // ── Build card ─────────────────────────────────────────────────────────────
  function makeCard(v) {
    const card = document.createElement('div');
    card.className = 'hs-card';
    card.dataset.videoId = v.video_id;

    const views  = fmtViews(v.play_count);
    const saved  = isFav(v.video_id);
    const time   = relTime(v.create_time);
    const handle = v.author?.unique_id ? `@${esc(v.author.unique_id)}` : '';

    card.innerHTML = `
      <div class="hs-thumb">
        <img alt=""/>
        <div class="hs-thumb-overlay">
          <div class="hs-play-btn">
            <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
              <path d="M8 5v14l11-7z" fill="currentColor"/>
            </svg>
          </div>
        </div>
        <span class="hs-views">${views}</span>
        <button class="hs-fav-btn${saved ? ' saved' : ''}" data-id="${v.video_id}" aria-label="${saved ? 'Unsave' : 'Save'} video">
          <svg viewBox="0 0 16 16" width="13" height="13" fill="${saved ? 'currentColor' : 'none'}">
            <path d="M8 13.5C4 10.5 2 8 2 6a3.5 3.5 0 017 0 3.5 3.5 0 017 0c0 2-2 4.5-6 7.5z" stroke="currentColor" stroke-width="1.3"/>
          </svg>
        </button>
      </div>
      <div class="hs-meta">
        <p class="hs-title">${esc(v.title)}</p>
        <div class="hs-author-row">
          <span class="hs-author">${handle}</span>
        </div>
      </div>
    `;

    // Load thumbnail via service worker (tries origin_cover → cover, then gradient fallback)
    loadThumb(card.querySelector('.hs-thumb img'), v, views);

    // Fav button (on card, without propagation to open)
    card.querySelector('.hs-fav-btn').addEventListener('click', e => {
      e.stopPropagation();
      const btn = e.currentTarget;
      const nowFav = toggleFav(v.video_id);
      btn.classList.toggle('saved', nowFav);
      btn.setAttribute('aria-label', nowFav ? 'Unsave video' : 'Save video');
      btn.querySelector('path').setAttribute('fill', nowFav ? 'currentColor' : 'none');
    });

    wireCard(card, v);
    return card;
  }

  function wireCard(card, v) {
    const data = v || card._videoData;
    if (data) card._videoData = data;
    card.addEventListener('click', () => {
      const d = card._videoData;
      const username = d?.author?.unique_id || '';
      window.open(`https://www.tiktok.com/@${username}/video/${d.video_id}`, '_blank', 'noopener,noreferrer');
    });
  }

  // ── Product extraction ─────────────────────────────────────────────────────
  function extractProduct() {
    const brandEl = document.querySelector('[data-comp="BrandName"] a, [class*="BrandName"] a');
    const nameEl  = document.querySelector('h1[data-comp="DisplayName"], [data-at="product_name"]');
    let brand = brandEl?.textContent?.trim();
    let name  = nameEl?.textContent?.trim();
    if (!brand || !name) {
      const ld = document.querySelector('script[type="application/ld+json"]');
      if (ld) {
        try {
          const d = JSON.parse(ld.textContent);
          brand = brand || d.brand?.name || (typeof d.brand === 'string' ? d.brand : null);
          name  = name  || d.name;
        } catch (_) {}
      }
    }
    if (!brand || !name) {
      const parts = document.title.split(' - ').map(s => s.trim());
      name  = name  || parts[0];
      brand = brand || parts[1];
    }
    return { brand: brand || '', name: name || '' };
  }

  // ── Fetch ──────────────────────────────────────────────────────────────────
  const AD_PATTERNS = [
    /#ad\b/, /#sponsored\b/, /#partner\b/, /#gifted\b/, /#collab\b/,
    /paid partnership/i, /discount code/i, /use code/i, /link in bio/i,
  ];

  function isAd(video) {
    const text = (video.title || video.desc || '').toLowerCase();
    return AD_PATTERNS.some(p => p.test(text));
  }

  const REVIEW_TAGS = [/#review\b/, /#honest/, /#honesttiktok/, /#beautytok/, /#skincaretok/, /#makeupreview/, /#productreview/, /honest review/i];
  const DUPE_TAGS   = [/#dupe\b/, /#dupealert/, /#dupetok/, /\bdupe\b/i];

  function hasAnyTag(text, patterns) {
    return patterns.some(p => p.test(text));
  }

  function isRelevantReview(v) {
    const text = (v.title || v.desc || '') + ' ' + (v.hashtags?.map(h => '#' + h.name).join(' ') ?? '');
    return hasAnyTag(text, REVIEW_TAGS);
  }

  function isRelevantDupe(v, productTerms) {
    const text = (v.title || v.desc || '') + ' ' + (v.hashtags?.map(h => '#' + h.name).join(' ') ?? '');
    if (!hasAnyTag(text, DUPE_TAGS)) return false;
    return productTerms.some(term => text.toLowerCase().includes(term.toLowerCase()));
  }

  async function fetchVideos(query, filter, productTerms) {
    const url = `https://www.tikwm.com/api/feed/search?keywords=${encodeURIComponent(query)}&count=50&cursor=0&web=1&hd=1&sort_type=1`;
    const res = await fetch(url);
    if (!res.ok) throw new Error(`${res.status}`);
    const raw = (await res.json())?.data?.videos ?? [];

    const now = Math.floor(Date.now() / 1000);
    const THIRTY_DAYS = 30 * 24 * 3600;

    const filtered = raw
      .filter(v => !isAd(v))
      .filter(v => {
        if (filter === 'honest review') return isRelevantReview(v);
        if (filter === 'dupe') return isRelevantDupe(v, productTerms);
        return true;
      });

    return filtered
      .sort((a, b) => {
        const aRecent = (now - (a.create_time ?? 0)) < THIRTY_DAYS ? 1 : 0;
        const bRecent = (now - (b.create_time ?? 0)) < THIRTY_DAYS ? 1 : 0;
        if (bRecent !== aRecent) return bRecent - aRecent;
        return (b.play_count ?? 0) - (a.play_count ?? 0);
      })
      .slice(0, 8);
  }

  // ── Load videos (query = base product string, filter = modifier) ────────────
  async function loadVideos(baseQuery, filter) {
    showState('hs-loading');
    const fullQuery = `${baseQuery} ${filter}`;
    const productTerms = baseQuery.split(' ').filter(Boolean);
    try {
      const videos = await fetchVideos(fullQuery, filter, productTerms);
      if (!videos.length) {
        document.getElementById('hs-error-msg').textContent = `No ${filter} videos found for this product.`;
        showState('hs-error');
        return;
      }
      const grid = document.getElementById('hs-grid');
      grid.innerHTML = '';
      videos.forEach(v => grid.appendChild(makeCard(v)));
      document.getElementById('hs-count').textContent = `${videos.length} videos`;
      showState('hs-results');
    } catch (_) {
      document.getElementById('hs-error-msg').textContent = 'Could not load videos. Check your connection.';
      showState('hs-error');
    }
  }

  // ── Retry button ───────────────────────────────────────────────────────────
  document.getElementById('hs-retry').addEventListener('click', () => {
    if (currentQuery) loadVideos(currentQuery, activeFilter);
  });

  // ── Load product into sidebar ──────────────────────────────────────────────
  function loadProduct(brand, name) {
    document.getElementById('hs-brand').textContent = brand;
    document.getElementById('hs-name').textContent  = name;
    // Reset filter chip to Reviews
    activeFilter = 'honest review';
    sidebar.querySelectorAll('.hs-chip').forEach(c => c.classList.toggle('active', c.dataset.filter === 'review'));
    currentQuery = `${brand} ${name}`.trim();
    loadVideos(currentQuery, activeFilter);
  }

  // ── Dynamic product detection (Sephora is a SPA) ──────────────────────────
  let currentProductKey = '';
  let navTimer = null;

  function checkForProductChange() {
    if (!window.location.href.includes('/product/')) return;
    const { brand, name } = extractProduct();
    if (!brand && !name) return;
    const key = `${brand}|${name}`.toLowerCase();
    if (key === currentProductKey) return;
    currentProductKey = key;
    loadProduct(brand, name);
  }

  function scheduleNavCheck() {
    clearTimeout(navTimer);
    // Wait for React/DOM to settle after navigation
    navTimer = setTimeout(checkForProductChange, 600);
  }

  // Intercept history API (covers pushState-based SPA navigation)
  const _push = history.pushState.bind(history);
  history.pushState = function (...args) { _push(...args); scheduleNavCheck(); };

  const _replace = history.replaceState.bind(history);
  history.replaceState = function (...args) { _replace(...args); scheduleNavCheck(); };

  window.addEventListener('popstate', scheduleNavCheck);

  // MutationObserver on <title> as a secondary signal
  const titleEl = document.querySelector('title');
  if (titleEl) {
    new MutationObserver(scheduleNavCheck).observe(titleEl, { childList: true });
  }

  // ── Init ───────────────────────────────────────────────────────────────────
  const { brand, name } = extractProduct();

  if (brand || name) {
    currentProductKey = `${brand}|${name}`.toLowerCase();
    loadProduct(brand, name);
  } else {
    document.getElementById('hs-error-msg').textContent = 'Could not detect this product. Try reloading.';
    showState('hs-error');
  }

})();
