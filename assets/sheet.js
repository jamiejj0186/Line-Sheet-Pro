/* LineSheetPro — line sheet renderer.
   Turns brand + terms + products into US Letter pages of HTML that print exactly
   as they look on screen: 4 products per page (6 in compact mode).
   Three designer templates (editorial / minimalist / boutique) share the markup
   and are switched with a class on .paper.
   Used by both the landing page sample and the builder app. */

window.LSP = (function () {
  "use strict";

  var PER_PAGE = 4;
  var PER_PAGE_COMPACT = 6;

  /* Template catalogue — the order shown in the pickers and landing switch. */
  var TEMPLATES = [
    { id: "editorial",  name: "Editorial",  plan: "free", blurb: "Warm serif · olive boutique" },
    { id: "minimalist", name: "Minimalist", plan: "pro",  blurb: "Swiss grid · pure white" },
    { id: "boutique",   name: "Boutique",   plan: "pro",  blurb: "Cream frame · colour band" }
  ];

  function templateName(id) {
    for (var i = 0; i < TEMPLATES.length; i++) if (TEMPLATES[i].id === id) return TEMPLATES[i].name;
    return TEMPLATES[0].name;
  }

  function templateExists(id) {
    for (var i = 0; i < TEMPLATES.length; i++) if (TEMPLATES[i].id === id) return true;
    return false;
  }

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  function num(v) {
    if (v === null || v === undefined) return NaN;
    var s = String(v).replace(/[^0-9.\-]/g, "");
    if (!s) return NaN;
    return parseFloat(s);
  }

  function money(v) {
    var n = num(v);
    if (isNaN(n)) return String(v == null ? "" : v);
    return "$" + n.toFixed(2);
  }

  function safeSrc(u) {
    var v = String(u == null ? "" : u);
    return (/^data:image\//.test(v) || /^https?:\/\//.test(v)) ? esc(v) : "";
  }

  /* Retail margin = what the shop keeps, as a percent of MSRP. */
  function marginPct(ws, msrp) {
    var a = num(ws), b = num(msrp);
    if (isNaN(a) || isNaN(b) || b <= 0 || a > b) return null;
    return Math.round(((b - a) / b) * 100);
  }

  /* Buyer's dollars per unit. */
  function marginUsd(ws, msrp) {
    var a = num(ws), b = num(msrp);
    if (isNaN(a) || isNaN(b) || b <= 0) return null;
    return b - a;
  }

  function caseUnits(v) {
    var s = String(v == null ? "" : v).trim();
    if (!s) return "";
    return /^\d+$/.test(s) ? s + " units" : s;
  }

  /* A full case at wholesale — the number a buyer actually writes the PO for. */
  function caseTotal(ws, moq) {
    var a = num(ws), c = parseFloat(String(moq == null ? "" : moq).replace(/[^0-9.]/g, ""));
    if (isNaN(a) || isNaN(c) || c <= 0) return null;
    return a * c;
  }

  function dateLabel(d) {
    var dt = d instanceof Date ? d : new Date();
    return dt.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
  }

  function perPage(compact) { return compact ? PER_PAGE_COMPACT : PER_PAGE; }

  var noImg = '<div class="noimg"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="1.6"/><path d="M4 18l5-4 4 3 3-2 4 3"/></svg></div>';

  function cardHTML(p, index) {
    var photo = p.photo ? safeSrc(p.photo) : "";
    var units = caseUnits(p.moq);
    var total = caseTotal(p.ws, p.moq);
    var sub = [];
    if (p.sku) sub.push("SKU " + esc(p.sku));
    if (units) sub.push("Case of " + esc(units.replace(" units", "")));
    if (total !== null) sub.push(money(total) + " / case");

    return '' +
      '<article class="p-card">' +
        '<div class="p-media">' +
          (photo ? '<img src="' + photo + '" alt="' + esc(p.name) + '">' : noImg) +
          '<span class="p-no">' + String(index + 1).padStart(2, "0") + '</span>' +
        '</div>' +
        '<div class="p-body">' +
          '<h3 class="p-title">' + esc(p.name || "Untitled product") + '</h3>' +
          (sub.length ? '<div class="p-sub">' + sub.join(" · ") + '</div>' : "") +
          (p.note ? '<p class="p-note">' + esc(p.note) + '</p>' : "") +
          '<div class="p-prices">' +
            '<div><span class="k">Wholesale</span><b>' + money(p.ws) + '</b></div>' +
            '<div><span class="k">MSRP</span><b>' + money(p.msrp) + '</b></div>' +
            '<div><span class="k">Case pack</span><b class="unit">' + (units || "—") + '</b></div>' +
          '</div>' +
        '</div>' +
      '</article>';
  }

  function renderPage(o) {
    var brand = o.brand || {};
    var terms = o.terms || {};
    var items = o.products || [];
    var compact = !!o.compact;
    var tpl = templateExists(o.template) ? o.template : "editorial";
    var pageTotal = o.pageTotal || 1;
    var pageIndex = o.pageIndex || 0;
    var startNo = pageIndex * perPage(compact);

    var brandBlock =
      '<div class="p-brand">' +
        (brand.logo && safeSrc(brand.logo) ? '<img class="p-logo" src="' + safeSrc(brand.logo) + '" alt="">' : "") +
        '<div>' +
          '<h2 class="p-name">' + esc(brand.name || "Your brand") + '</h2>' +
          (brand.tagline ? '<p class="p-tag">' + esc(brand.tagline) + '</p>' : "") +
        '</div>' +
      '</div>';

    var contacts = [];
    if (brand.website) contacts.push('<div class="p-contact">' + esc(brand.website) + '</div>');
    if (brand.email) contacts.push('<div class="p-contact">' + esc(brand.email) + '</div>');

    var metaBlock =
      '<div class="p-meta">' +
        '<div class="p-kicker">Wholesale Line Sheet</div>' +
        contacts.join("") +
      '</div>';

    var termCells = [
      ["Min. first order", terms.first],
      ["Min. reorder", terms.reorder],
      ["Lead time", terms.lead],
      ["Payment terms", terms.pay]
    ].filter(function (t) { return t[1] && String(t[1]).trim(); })
     .map(function (t) {
       return '<div class="p-term"><span class="k">' + t[0] + '</span><b>' + esc(t[1]) + '</b></div>';
     }).join("");

    var grid = items.length
      ? items.map(function (p, i) { return cardHTML(p, startNo + i); }).join("")
      : '<div class="p-empty">No products yet — add your first one in the builder.</div>';

    var fob = o.fob ? esc(o.fob) : "FOB Los Angeles, CA";
    var pageLabel = pageTotal > 1
      ? '<div class="pg">Page ' + (pageIndex + 1) + ' of ' + pageTotal + '</div>'
      : "";

    var watermark = o.watermark
      ? '<div class="p-mark"><b>Made with LineSheetPro</b> · getlinesheetpro.com</div>'
      : "";

    return '' +
      '<section class="paper tpl-' + tpl + (compact ? " is-compact" : "") + '" style="--accent:' + esc(brand.accent || "#6E7A5F") + '" data-template="' + tpl + '" aria-label="Wholesale line sheet page ' + (pageIndex + 1) + '">' +
        '<header class="p-head">' + brandBlock + metaBlock + '</header>' +
        (termCells ? '<div class="p-terms">' + termCells + '</div>' : '<div style="height:20px"></div>') +
        '<div class="p-grid">' + grid + '</div>' +
        '<footer class="p-foot">' +
          '<div>All prices in USD, wholesale only · ' + fob + '<br>Prices current as of ' + esc(o.dateLabel || dateLabel()) + '.</div>' +
          '<div class="r">' + (brand.website ? esc(brand.website) : '') + pageLabel + (brand.email ? '<br>' + esc(brand.email) : '') + '</div>' +
        '</footer>' +
        watermark +
      '</section>';
  }

  function renderPages(o) {
    var items = o.products || [];
    var size = perPage(o.compact);
    var chunks = [];
    for (var i = 0; i < Math.max(items.length, 1); i += size) chunks.push(items.slice(i, i + size));
    return chunks.map(function (chunk, i) {
      return renderPage(Object.assign({}, o, { products: chunk, pageIndex: i, pageTotal: chunks.length }));
    });
  }

  return {
    esc: esc, num: num, money: money, marginPct: marginPct, marginUsd: marginUsd,
    caseUnits: caseUnits, caseTotal: caseTotal, dateLabel: dateLabel,
    perPage: perPage, cardHTML: cardHTML, renderPage: renderPage, renderPages: renderPages,
    TEMPLATES: TEMPLATES, templateName: templateName, templateExists: templateExists
  };
})();
