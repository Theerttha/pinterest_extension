// Get the current auto-scroll state from storage
chrome.storage.local.get("autoScrollRunning", ({ autoScrollRunning }) => {
  if (!autoScrollRunning) {
    // Start scrolling
    window.autoScrollInterval = setInterval(() => {
      window.scrollBy(0, 2);
    }, 20);

    chrome.storage.local.set({ autoScrollRunning: true });
  } else {
    // Stop scrolling
    clearInterval(window.autoScrollInterval);
    chrome.storage.local.set({ autoScrollRunning: false });
  }
});
