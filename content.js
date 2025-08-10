function fixGrid() {
  console.log("Fixing grid layout...");
  const gridRenderer = document.querySelector("ytd-rich-grid-renderer");
  if (gridRenderer) {
    gridRenderer.style.setProperty("--ytd-rich-grid-items-per-row", "6", "important");
  }
}
function observePageChanges() {
  const observer = new MutationObserver(() => {
    fixGrid();
  });

  observer.observe(document.body, {
    childList: true,
    subtree: true
  });
}

window.addEventListener("load", () => {
  fixGrid();
  observePageChanges();
});
