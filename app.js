// Pendo Track Events instrumentation

// Track page load event when the DOM is ready
document.addEventListener("DOMContentLoaded", function () {
  if (typeof pendo !== "undefined") {
    pendo.track("Page Loaded", {
      page_title: document.title,
      page_url: window.location.href,
      referrer: document.referrer || "direct"
    });
  }
});
