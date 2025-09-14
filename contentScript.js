// contentScript.js
(function () {
  function detectShopify() {
    try {
      // 1. window.Shopify object
      if (typeof window.Shopify !== 'undefined') return true;

      // 2. meta tags
      const metaGen = document.querySelector('meta[name="generator"]');
      if (metaGen && /shopify/i.test(metaGen.content)) return true;
      if (document.querySelector('meta[name="shopify-digital-wallet"]')) return true;

      // 3. script src includes Shopify CDN
      const scripts = Array.from(document.scripts || []).map(s => s.src || '').join(' ');
      if (/cdn\.shopify\.com/.test(scripts)) return true;

      // 4. common Shopify global variables
      if (typeof window.ShopifyAnalytics !== 'undefined') return true;

      return false;
    } catch (e) {
      return false;
    }
  }
  const isShopify = detectShopify();
  // Expose a quick property for popup to query directly
  window.__shopify_detector_result = { shopify: isShopify };

  // Respond to runtime messages from popup/background
  chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    if (message && message.action === 'getStatus') {
      sendResponse({ shopify: isShopify });
    }
  });

  /// If Shopify — inject banner and notify background to change icon
  if (isShopify) {
    // Create banner
    const banner = document.createElement('div');
    banner.id = 'shopify-detector-banner';
    banner.innerHTML = `
        <div class="shopify-detector-inner">
        <strong>Built with Shopify</strong>
        <button id="shopify-detector-close" aria-label="Close">✕</button>
        </div>`;

    // Insert at top of body
    document.documentElement.prepend(banner);

    // Allow user to close the banner and remember that decision for this page load
    document.getElementById('shopify-detector-close').addEventListener('click', (e) => {
      banner.remove();
    });

    // Let the background/service worker change the extension icon for the active tab
    try {
      chrome.runtime.sendMessage({ shopify: true });
    } catch (err) {
      // ignore
    }
  } else {
    // Notify background so icon can be updated if needed
    try {
      chrome.runtime.sendMessage({ shopify: false });
    } catch (err) {
      // ignore
    }
  }
})();