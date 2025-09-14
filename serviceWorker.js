chrome.runtime.onMessage.addListener((message, sender) => {
  if (!sender || !sender.tab) return;
  const tabId = sender.tab.id;

  if (message && typeof message.shopify === 'boolean') {
    const path = message.shopify ? {
      '48': 'icons/icon-shopify-48.png'
    } : {
      '48': 'icons/icon-default-48.png'
    };

    chrome.action.setIcon({ tabId, path }, () => {
      if (chrome.runtime.lastError) {
        console.warn(chrome.runtime.lastError.message);
      }
    });
  }
});