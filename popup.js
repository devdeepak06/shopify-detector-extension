// popup.js
// Ask the active tab's content script for status
function updateUI(isShopify) {
  const dot = document.getElementById('dot');
  const text = document.getElementById('text');
  if (isShopify) {
    dot.classList.add('on');
    text.textContent = 'Built with Shopify';
  } else {
    dot.classList.remove('on');
    text.textContent = 'Not Shopify or Undetectable';
  }
}


chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
  if (!tabs || !tabs[0]) return;
  const tabId = tabs[0].id;
  chrome.tabs.sendMessage(tabId, { action: 'getStatus' }, (response) => {
    if (response && typeof response.shopify === 'boolean') {
      updateUI(response.shopify);
    } else {
      chrome.scripting.executeScript(
        {
          target: { tabId },
          func: () => { return window.__shopify_detector_result || { shopify: false }; }
        },
        (results) => {
          if (results && results[0] && results[0].result) {
            updateUI(results[0].result.shopify);
          } else {
            updateUI(false);
          }
        }
      );
    }
  });
});