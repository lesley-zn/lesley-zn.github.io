/* 作品集案例页 · 细交互
   只做两件事：顶部阅读进度、滚动进场。全部渐进增强，脚本不执行时页面不变。 */
(function () {
  "use strict";

  // ---------- 阅读进度 ----------
  var bar = document.createElement("div");
  bar.className = "read-bar";
  bar.setAttribute("aria-hidden", "true");
  bar.innerHTML = "<i></i>";
  document.body.appendChild(bar);
  var fill = bar.firstChild;
  var doc = document.documentElement;

  function paint() {
    var max = doc.scrollHeight - doc.clientHeight;
    var top = window.pageYOffset || doc.scrollTop || 0;
    var p = max > 4 ? top / max : 0;
    fill.style.width = (p > 1 ? 1 : p) * 100 + "%";
  }

  window.addEventListener("scroll", paint, { passive: true });
  window.addEventListener("resize", paint);
  paint();

  // ---------- 滚动进场 ----------
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    var sel = [
      ".ch-head",
      ".shot",
      ".notes",
      ".roles",
      ".tree",
      ".reason-row",
      ".spec",
      ".comp",
      ".twin",
      ".demo-card",
      ".lede-meta",
      ".closing h2",
      ".closing p"
    ].join(",");

    var items = [].slice.call(document.querySelectorAll(sel));
    items.forEach(function (el) { el.classList.add("reveal"); });

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -6% 0px", threshold: 0.06 });

    items.forEach(function (el) { io.observe(el); });

    // 进入视口之前已经可见的首屏内容，立即显示，避免闪一下
    window.setTimeout(function () {
      items.forEach(function (el) {
        var r = el.getBoundingClientRect();
        if (r.top < window.innerHeight * 0.9) el.classList.add("is-in");
      });
    }, 60);
  }
})();
