(() => {
  if (window.__tiktokIntelligenceLoaded) return;
  window.__tiktokIntelligenceLoaded = true;

  const text = (selector) => document.querySelector(selector)?.textContent?.trim() ?? "";
  const collectVisibleVideo = () => {
    const match = location.pathname.match(/@([^/]+)\/video\/(\d+)/);
    if (!match) return null;
    const videoId = match[2];
    const caption = text('[data-e2e="browse-video-desc"]') || text('[data-e2e="video-desc"]');
    const creator = match[1];
    const counts = {
      likes: text('[data-e2e="like-count"]'),
      comments: text('[data-e2e="comment-count"]'),
      shares: text('[data-e2e="share-count"]')
    };
    return {
      source: "tiktok-web-visible-page",
      creatorUsernameFromUrl: creator,
      videoId,
      videoUrl: location.href,
      caption,
      counts,
      collectedAt: new Date().toISOString()
    };
  };

  const button = document.createElement("button");
  button.type = "button";
  button.textContent = "Save to TikTok Intelligence";
  Object.assign(button.style, {
    position: "fixed", zIndex: "2147483647", right: "18px", bottom: "18px",
    padding: "11px 15px", border: "0", borderRadius: "9px",
    background: "#f04468", color: "white", font: "600 12px sans-serif",
    boxShadow: "0 4px 18px #0005", cursor: "pointer"
  });
  button.addEventListener("click", async () => {
    const record = collectVisibleVideo();
    if (!record) {
      button.textContent = "Open a video page first";
      setTimeout(() => button.textContent = "Save to TikTok Intelligence", 1800);
      return;
    }
    const { savedVideos = [] } = await chrome.storage.local.get("savedVideos");
    const next = [record, ...savedVideos.filter(v => v.videoId !== record.videoId)].slice(0, 500);
    await chrome.storage.local.set({ savedVideos: next });
    button.textContent = "Saved locally ✓";
    setTimeout(() => button.textContent = "Save to TikTok Intelligence", 1800);
  });
  document.documentElement.appendChild(button);
})();
