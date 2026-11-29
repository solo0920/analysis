// 快速章節導覽的自訂 tooltip：延遲 100ms 才顯示，避免原生 title 的語言環境延遲差異。
(function () {
  "use strict";

  const DELAY = 100;
  const GAP = 8;
  const MARGIN = 8;
  let timer = 0;
  let current = null;
  let tooltip = null;

  function ensureTooltip() {
    if (tooltip) return tooltip;
    tooltip = document.createElement("div");
    tooltip.className = "quick-nav-tooltip";
    tooltip.id = "quick-nav-tooltip";
    tooltip.setAttribute("role", "tooltip");
    tooltip.hidden = true;
    document.body.appendChild(tooltip);
    return tooltip;
  }

  function hide() {
    window.clearTimeout(timer);
    timer = 0;
    current = null;
    if (!tooltip) return;
    tooltip.classList.remove("is-visible");
    tooltip.hidden = true;
  }

  function position(link, node) {
    const rect = link.getBoundingClientRect();
    const width = node.offsetWidth;
    const height = node.offsetHeight;
    let left = rect.left + rect.width / 2 - width / 2;
    left = Math.max(MARGIN, Math.min(left, window.innerWidth - width - MARGIN));
    let top = rect.bottom + GAP;
    if (top + height > window.innerHeight - MARGIN) {
      top = Math.max(MARGIN, rect.top - height - GAP);
    }
    node.style.left = Math.round(left) + "px";
    node.style.top = Math.round(top) + "px";
  }

  function show(link) {
    const text = link.getAttribute("data-tooltip");
    if (!text) return;
    const node = ensureTooltip();
    node.textContent = text;
    node.hidden = false;
    node.classList.add("is-visible");
    position(link, node);
  }

  function schedule(link) {
    if (!link || link === current) return;
    window.clearTimeout(timer);
    current = link;
    timer = window.setTimeout(function () {
      timer = 0;
      if (current !== link || !link.isConnected) return;
      show(link);
    }, DELAY);
  }

  function quickLinkFrom(event) {
    const target = event.target && event.target.closest ? event.target : null;
    return target ? target.closest(".subject-quick-nav-num[data-tooltip]") : null;
  }

  document.addEventListener("pointerover", function (event) {
    const link = quickLinkFrom(event);
    if (link) schedule(link);
  });

  document.addEventListener("pointerout", function (event) {
    const link = quickLinkFrom(event);
    if (!link) return;
    const next = event.relatedTarget;
    if (next && link.contains(next)) return;
    hide();
  });

  document.addEventListener("focusin", function (event) {
    const link = quickLinkFrom(event);
    if (link) schedule(link);
  });

  document.addEventListener("focusout", function (event) {
    if (quickLinkFrom(event)) hide();
  });

  window.addEventListener("scroll", hide, { passive: true });
  window.addEventListener("resize", hide);
})();
