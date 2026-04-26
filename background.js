async function fetchAsBase64(url, headers = {}) {
  const res = await fetch(url, { headers });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const buf = await res.arrayBuffer();
  const bytes = new Uint8Array(buf);
  let bin = '';
  const CHUNK = 8192;
  for (let i = 0; i < bytes.length; i += CHUNK) {
    bin += String.fromCharCode(...bytes.subarray(i, i + CHUNK));
  }
  const ct = res.headers.get('content-type') || 'application/octet-stream';
  return { base64: `data:${ct};base64,${btoa(bin)}`, contentType: ct };
}

chrome.runtime.onMessage.addListener((msg, _sender, sendResponse) => {
  if (msg.type === 'FETCH_VIDEO') {
    (async () => {
      try {
        const { base64, contentType } = await fetchAsBase64(msg.url, {
          'Referer': 'https://www.tiktok.com/',
          'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36',
        });
        sendResponse({ data: base64, contentType });
      } catch (err) {
        console.warn('[Haul BG] FETCH_VIDEO failed —', err.message);
        sendResponse({ error: err.message });
      }
    })();
    return true;
  }

  if (msg.type !== 'FETCH_THUMB') return;

  const { videoId, authorId } = msg;
  const oEmbedUrl = `https://www.tiktok.com/oembed?url=https://www.tiktok.com/@${encodeURIComponent(authorId)}/video/${encodeURIComponent(videoId)}`;

  (async () => {
    try {
      const oEmbedRes = await fetch(oEmbedUrl);
      if (!oEmbedRes.ok) throw new Error(`oEmbed HTTP ${oEmbedRes.status}`);
      const json = await oEmbedRes.json();
      const thumbUrl = json.thumbnail_url;
      if (!thumbUrl) throw new Error('no thumbnail_url in oEmbed response');
      const { base64 } = await fetchAsBase64(thumbUrl);
      sendResponse({ data: base64 });
    } catch (err) {
      console.warn('[Haul BG] FETCH_THUMB failed —', err.message);
      sendResponse({ error: err.message });
    }
  })();

  return true;
});
