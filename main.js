// Adds interaction to the pre-built pages (colour swatches, cart, filters,
// slider, gallery). Product content itself is plain HTML for Google.
(function () {
  var BASE = window.ZBASE || "";
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }
  function find(asin) { return PRODUCTS.filter(function (x) { return x.asin === asin; })[0]; }
  function imgSrc(p) { return /^https?:\/\//.test(p.image) ? p.image : BASE + "images/products/" + p.image; }

  /* ---------- Colour swatches: update everything bound inside the same scope ---------- */
  function bound(scope, name) {
    return $$('[data-bind="' + name + '"]', scope).filter(function (n) { return n.closest(".pick-scope") === scope; });
  }
  $$(".sw").forEach(function (sw) {
    sw.addEventListener("click", function (e) {
      e.preventDefault();
      var scope = sw.closest(".pick-scope"), d = sw.dataset;
      $$(".sw", sw.parentNode).forEach(function (x) { x.classList.toggle("on", x === sw); });
      bound(scope, "img").forEach(function (n) { n.src = d.img; n.alt = n.alt.replace(/ in .*$/, "") + " in " + d.color; });
      bound(scope, "price").forEach(function (n) { n.textContent = d.price; });
      bound(scope, "color").forEach(function (n) { n.textContent = d.color; });
      bound(scope, "buy").forEach(function (n) { n.href = d.url; });
      bound(scope, "add").forEach(function (n) { n.dataset.asin = d.asin; });
      // Amazon rating of the chosen colour (hidden when none was typed in)
      var has = !!(d.rating && d.reviews);
      bound(scope, "rating").forEach(function (n) { n.hidden = !has; n.href = d.rurl; });
      bound(scope, "rurl").forEach(function (n) { n.href = d.rurl; });
      bound(scope, "r-num").forEach(function (n) { n.textContent = d.rating; });
      bound(scope, "r-count").forEach(function (n) { n.textContent = d.reviews; });
      $$(".stars", scope).forEach(function (n) { if (n.closest(".pick-scope") === scope) n.style.setProperty("--r", d.rating || 0); });
      var band = $(".rv-band", scope); if (band) band.hidden = !has;
      var t = $(".pg-thumb", scope);
      if (t) { t.dataset.full = d.img; t.querySelector("img").src = d.img; $$(".pg-thumb", scope).forEach(function (x) { x.classList.toggle("on", x === t); }); }
    });
  });

  /* ---------- Product page thumbnails ---------- */
  $$(".pg-thumb").forEach(function (t) {
    t.addEventListener("click", function () {
      var scope = t.closest(".pick-scope");
      bound(scope, "img").forEach(function (n) { n.src = t.dataset.full; });
      $$(".pg-thumb", scope).forEach(function (x) { x.classList.toggle("on", x === t); });
    });
  });

  /* ---------- Cart: kept in this browser, checked out on Amazon ---------- */
  var Cart = (function () {
    var KEY = "zoriva_cart", items = {};
    try { items = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { items = {}; }
    function save() { try { localStorage.setItem(KEY, JSON.stringify(items)); } catch (e) {} draw(); }
    function count() { var n = 0; for (var k in items) n += items[k]; return n; }
    function checkoutUrl() {
      var q = [], i = 1;
      for (var k in items) { q.push("ASIN." + i + "=" + encodeURIComponent(k) + "&Quantity." + i + "=" + items[k]); i++; }
      return AMAZON_DOMAIN + "/gp/aws/cart/add.html?" + q.join("&");
    }
    function draw() {
      var c = $("#cart-count"); c.textContent = count(); c.style.display = count() ? "" : "none";
      var list = $("#cart-items"); list.innerHTML = "";
      var sub = 0;
      Object.keys(items).forEach(function (asin) {
        var p = find(asin); if (!p) { delete items[asin]; return; }
        var qty = items[asin]; sub += (parseFloat(p.price) || 0) * qty;
        var row = el("div", "ci");
        var im = el("div", "ci-img"), img = el("img"); img.src = imgSrc(p); img.alt = p.name; im.appendChild(img); row.appendChild(im);
        var info = el("div", "ci-info");
        info.appendChild(el("p", "ci-name", p.name + (p.color ? " · " + p.color : "")));
        info.appendChild(el("p", "ci-price", p.price ? CURRENCY + p.price : ""));
        var qb = el("div", "ci-qty");
        var minus = el("button", null, "−"), plus = el("button", null, "+"), rm = el("button", "ci-rm", "Remove");
        minus.setAttribute("aria-label", "Decrease quantity"); plus.setAttribute("aria-label", "Increase quantity");
        minus.onclick = function () { items[asin] > 1 ? items[asin]-- : delete items[asin]; save(); };
        plus.onclick = function () { items[asin] = Math.min(items[asin] + 1, 10); save(); };
        rm.onclick = function () { delete items[asin]; save(); };
        qb.appendChild(minus); qb.appendChild(el("span", null, String(qty))); qb.appendChild(plus); qb.appendChild(rm);
        info.appendChild(qb); row.appendChild(info); list.appendChild(row);
      });
      if (!count()) list.appendChild(el("p", "ci-empty", "Your cart is empty."));
      $("#cart-subtotal").textContent = CURRENCY + sub.toFixed(2);
      var co = $("#cart-checkout");
      co.href = count() ? checkoutUrl() : "#";
      co.classList.toggle("disabled", !count());
    }
    function open() { document.body.classList.add("cart-open"); $("#cart-overlay").hidden = false; $("#cart").setAttribute("aria-hidden", "false"); }
    function close() { document.body.classList.remove("cart-open"); $("#cart-overlay").hidden = true; $("#cart").setAttribute("aria-hidden", "true"); }
    var tt;
    function toast(msg) {
      var t = $("#toast"); t.textContent = msg + " ";
      var a = el("button", "toast-link", "View cart"); a.onclick = open; t.appendChild(a);
      t.classList.add("show"); clearTimeout(tt); tt = setTimeout(function () { t.classList.remove("show"); }, 2800);
    }
    function add(asin) {
      items[asin] = Math.min((items[asin] || 0) + 1, 10); save();
      var p = find(asin); toast((p ? p.name.replace("ZORIVA ", "") + (p.color ? " (" + p.color + ")" : "") : "Item") + " added.");
    }
    $("#cart-btn").onclick = open;
    $("#cart-close").onclick = close;
    $("#cart-overlay").onclick = close;
    $("#cart-checkout").addEventListener("click", function (e) { if (!count()) e.preventDefault(); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") close(); });
    draw();
    return { add: add };
  })();
  $$('[data-bind="add"]').forEach(function (b) { b.addEventListener("click", function () { Cart.add(b.dataset.asin); }); });

  /* ---------- Landing page: filters + slider ---------- */
  var track = $("#product-grid");
  if (track) {
    var slide = function (dir) { track.scrollBy({ left: dir * track.clientWidth * 0.8, behavior: "smooth" }); };
    $(".sl-prev").onclick = function () { slide(-1); };
    $(".sl-next").onclick = function () { slide(1); };
    var select = function (c) {
      $$("#filters .chip").forEach(function (x) { x.classList.toggle("on", x.textContent === c); });
      $$(".pcard", track).forEach(function (card) { card.hidden = !(c === "All" || card.dataset.cat === c); });
      track.scrollLeft = 0;
    };
    $$("#filters .chip").forEach(function (b) { b.onclick = function () { select(b.textContent); }; });
    $$(".coll").forEach(function (m) { m.addEventListener("click", function () { select(m.dataset.cat); }); });
  }

  /* ---------- Detail images: lightbox ---------- */
  var lb = $("#lightbox"), lbImg = lb && lb.querySelector("img");
  if (lb) {
    $$(".g-item-open").forEach(function (g) {
      g.addEventListener("click", function () {
        lbImg.src = g.dataset.full; lbImg.alt = g.querySelector("img").alt;
        lb.hidden = false; document.body.style.overflow = "hidden";
      });
    });
    var closeLb = function () { lb.hidden = true; document.body.style.overflow = ""; };
    lb.addEventListener("click", function (e) { if (e.target !== lbImg) closeLb(); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !lb.hidden) closeLb(); });
  }

  /* ---------- Sticky buy bar (product pages, mobile) ---------- */
  var sticky = $(".sticky-buy"), cta = $(".pdp-cta");
  if (sticky && cta && "IntersectionObserver" in window) {
    new IntersectionObserver(function (es) {
      sticky.classList.toggle("show", !es[0].isIntersecting && es[0].boundingClientRect.top < 0);
    }).observe(cta);
  }


  /* ---------- Live ratings: re-read ratings.json so a new file updates every page ---------- */
  function fmt(n) { n = String(n || "").replace(/,/g, ""); return n ? Number(n).toLocaleString("en-US") : ""; }
  if (window.fetch) {
    fetch(BASE + "ratings.json", { cache: "no-cache" }).then(function (r) { return r.ok ? r.json() : null; }).then(function (j) {
      if (!j || !j.ratings) return;
      var R = j.ratings;
      function get(asin) { var x = R[asin]; return x && x.rating && Number(x.reviews) > 0 ? x : null; }
      $$(".sw[data-asin]").forEach(function (sw) {
        var x = get(sw.dataset.asin);
        sw.dataset.rating = x ? x.rating : ""; sw.dataset.reviews = x ? fmt(x.reviews) : "";
      });
      $$(".r-asof").forEach(function (n) { if (j.as_of) n.textContent = j.as_of; });
      $$('.rating[data-asin], .rv-band[data-asin]').forEach(function (n) {
        var x = get(n.dataset.asin); n.hidden = !x; if (!x) return;
        $$('[data-bind="r-num"]', n).forEach(function (e) { e.textContent = x.rating; });
        $$('[data-bind="r-count"]', n).forEach(function (e) { e.textContent = fmt(x.reviews); });
        $$(".stars", n).forEach(function (e) { e.style.setProperty("--r", x.rating); });
        if (n.classList.contains("rating")) n.setAttribute("aria-label", "Rated " + x.rating + " out of 5 from " + fmt(x.reviews) + " Amazon ratings. Read the reviews on Amazon.");
      });
    }).catch(function () {});
  }

  /* ---------- Header + reveal ---------- */
  var header = $("#header");
  var onScroll = function () { header.classList.toggle("scrolled", window.scrollY > 30); };
  window.addEventListener("scroll", onScroll, { passive: true }); onScroll();
  $$(".nav a").forEach(function (a) { a.addEventListener("click", function () { document.body.classList.remove("nav-open"); }); });
  var io = "IntersectionObserver" in window ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
  }, { threshold: 0.12 }) : null;
  $$(".reveal").forEach(function (n) { if (io) io.observe(n); else n.classList.add("in"); });
})();
