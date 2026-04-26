const $ = id => document.getElementById(id);

function show(stateId) {
  ['state-loading', 'state-error', 'state-idle', 'state-results'].forEach(id => {
    $(id).classList.toggle('hidden', id !== stateId);
  });
}

function formatViews(n) {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}K`;
  return String(n);
}

function makePlaceholder(v) {
  return `
    <div class="thumb-placeholder">
      <div class="play-icon-static">
        <svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
      </div>
      <span class="views-badge">${formatViews(v.play_count ?? 0)}</span>
    </div>
    <div class="video-meta">
      <p class="video-title">${v.title || ''}</p>
    </div>
  `;
}

function makeThumbCard(v) {
  const thumb = `https://www.tikwm.com/video/cover/${v.video_id}.jpg`;
  const views = formatViews(v.play_count ?? 0);

  return `
    <div class="thumb-wrap">
      <img
        src="${thumb}"
        alt=""
        loading="lazy"
        onerror="this.parentElement.outerHTML='<div class=\\"thumb-placeholder\\"><div class=\\"play-icon-static\\"><svg viewBox=\\"0 0 24 24\\"><path d=\\"M8 5v14l11-7z\\"/></svg></div><span class=\\"views-badge\\">${views}</span></div>'"
      />
      <div class="play-icon">
        <svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
      </div>
      <span class="views-badge">${views}</span>
    </div>
    <div class="video-meta">
      <p class="video-title">${v.title || ''}</p>
    </div>
  `;
}

function bindCardClick(card) {
  const v = card._videoData;
  const username = v.author?.unique_id ?? v.author?.id ?? '';
  const url = `https://www.tiktok.com/@${username}/video/${v.video_id}`;
  card.addEventListener('click', () => chrome.tabs.create({ url }));
}

function renderVideos(videos, query) {
  $('product-label').textContent = `Showing results for "${query}"`;
  const grid = $('video-grid');
  grid.innerHTML = '';

  videos.forEach(v => {
    const card = document.createElement('div');
    card.className = 'video-card';
    card._videoData = v;
    card.innerHTML = makeThumbCard(v);
    bindCardClick(card);
    grid.appendChild(card);
  });

  show('state-results');
}

async function fetchTikTokVideos(query) {
  const url = `https://www.tikwm.com/api/feed/search?keywords=${encodeURIComponent(query)}&count=8&cursor=0&web=1&hd=1`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`tikwm ${res.status}`);
  const json = await res.json();
  return json?.data?.videos ?? [];
}

async function init() {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  const isSephora = tab?.url?.includes('sephora.com/product/');

  if (!isSephora) {
    show('state-idle');
    return;
  }

  show('state-loading');

  let product;
  try {
    [product] = await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      func: () => {
        const brandEl = document.querySelector('[data-comp="BrandName"] a, [class*="BrandName"] a');
        const nameEl = document.querySelector('h1[data-comp="DisplayName"], [data-at="product_name"]');

        let brand = brandEl?.textContent?.trim();
        let name = nameEl?.textContent?.trim();

        if (!brand || !name) {
          const jsonLd = document.querySelector('script[type="application/ld+json"]');
          if (jsonLd) {
            try {
              const data = JSON.parse(jsonLd.textContent);
              brand = brand || data.brand?.name || (typeof data.brand === 'string' ? data.brand : undefined);
              name = name || data.name;
            } catch (_) {}
          }
        }

        if (!brand || !name) {
          const parts = document.title.split(' - ').map(s => s.trim());
          name = name || parts[0];
          brand = brand || parts[1];
        }

        return { brand, name };
      }
    });
  } catch (err) {
    $('error-msg').textContent = 'Could not read page. Try reloading the product page.';
    show('state-error');
    return;
  }

  const { brand, name } = product.result;

  if (!brand && !name) {
    $('error-msg').textContent = 'Could not detect product. Try reloading the page.';
    show('state-error');
    return;
  }

  const query = `${brand ?? ''} ${name ?? ''} review`.trim();

  try {
    const videos = await fetchTikTokVideos(query);
    if (!videos.length) {
      $('error-msg').textContent = `No TikTok results found for "${query}".`;
      show('state-error');
      return;
    }
    renderVideos(videos, query);
  } catch (err) {
    $('error-msg').textContent = 'Failed to fetch TikTok results. Check your connection.';
    show('state-error');
  }
}

init();
