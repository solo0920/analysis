// 全站 hover tooltip：元素可用 data-tooltip（快速章節導覽）或原生 title；
// 兩者都在滑入 100ms 後以同一個自訂 tooltip 顯示，避免瀏覽器原生 title 的延遲不一致。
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

  function restoreTitle(link) {
    if (!link || link.getAttribute("data-tooltip-source") !== "title") return;
    const text = link.getAttribute("data-tooltip");
    if (text) link.setAttribute("title", text);
    link.removeAttribute("data-tooltip");
    link.removeAttribute("data-tooltip-source");
  }

  function prepareLink(link) {
    if (!link) return false;
    if (link.hasAttribute("data-tooltip")) return true;
    const title = link.getAttribute("title");
    if (!title) return false;
    link.setAttribute("data-tooltip", title);
    link.setAttribute("data-tooltip-source", "title");
    link.removeAttribute("title");
    return true;
  }

  function hide(restore) {
    window.clearTimeout(timer);
    timer = 0;
    if (restore) restoreTitle(current);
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
    restoreTitle(current);
    window.clearTimeout(timer);
    current = link;
    if (tooltip) {
      tooltip.classList.remove("is-visible");
      tooltip.hidden = true;
    }
    timer = window.setTimeout(function () {
      timer = 0;
      if (current !== link || !link.isConnected) return;
      show(link);
    }, DELAY);
  }

  function tooltipLinkFrom(event) {
    const target = event.target && event.target.closest ? event.target : null;
    return target ? target.closest("[data-tooltip], [title]") : null;
  }

  function canHover(event) {
    return !event.pointerType || event.pointerType === "mouse" || event.pointerType === "pen";
  }

  document.addEventListener("pointerover", function (event) {
    if (!canHover(event)) return;
    const link = tooltipLinkFrom(event);
    if (!link || !prepareLink(link)) return;
    schedule(link);
  });

  document.addEventListener("pointerout", function (event) {
    const link = tooltipLinkFrom(event);
    if (!link) return;
    const next = event.relatedTarget;
    if (next && link.contains(next)) return;
    restoreTitle(link);
    if (link === current) hide(false);
  });

  document.addEventListener("focusin", function (event) {
    const target = event.target && event.target.closest ? event.target : null;
    const link = target ? target.closest("[data-tooltip]") : null;
    if (link && link.matches(":focus-visible")) schedule(link);
  });

  document.addEventListener("pointerdown", function () {
    hide(true);
  }, true);

  document.addEventListener("focusout", function (event) {
    const target = event.target && event.target.closest ? event.target : null;
    const link = target ? target.closest("[data-tooltip]") : null;
    if (!link) return;
    restoreTitle(link);
    if (link === current) hide(false);
  });

  window.addEventListener("scroll", function () {
    hide(false);
  }, { passive: true });
  window.addEventListener("resize", function () {
    hide(false);
  });
  window.addEventListener("hashchange", function () {
    hide(true);
  });
})();
