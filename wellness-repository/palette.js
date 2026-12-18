/* Colour themes, ported from the Link & PDF Shelf's scheme: each palette is a main hue plus two complements,
   and every page colour is derived from them at fixed lightness, so contrast holds in all of them.
   The A–G theme colours stay fixed: they identify themes, not the look. Loaded in <head> so there's no flash. */
(function () {
  var P = window.HUB_PAL = {
    lagoon: { n: "Lagoon (original)", h: 210, c: 0.07, h2: 35, c2: 0.17, h3: 35, c3: 0.17, orig: 1, band: "#0d4550" },
    rose: { n: "Dusky rose", h: 3, c: 0.1, h2: 175, c2: 0.06, h3: 75, c3: 0.11 },
    cerulean: { n: "Cerulean", h: 232, c: 0.11, h2: 40, c2: 0.12, h3: 85, c3: 0.1 },
    cobalt: { n: "Cobalt", h: 262, c: 0.17, h2: 70, c2: 0.13, h3: 195, c3: 0.08 },
    coal: { n: "Coal", h: 255, c: 0.012, h2: 45, c2: 0.14, h3: 200, c3: 0.06, bl: 0.3 },
    fir: { n: "Fir green", h: 160, c: 0.07, h2: 40, c2: 0.12, h3: 85, c3: 0.11, bl: 0.38 },
    wine: { n: "Wine red", h: 15, c: 0.14, h2: 190, c2: 0.07, h3: 80, c3: 0.11, bl: 0.36 },
    pink: { n: "Millennial pink", h: 15, c: 0.07, h2: 150, c2: 0.06, h3: 75, c3: 0.1, light: 1 },
    amber: { n: "Amber", h: 72, c: 0.15, h2: 275, c2: 0.13, h3: 195, c3: 0.08, light: 1 },
    citron: { n: "Citron", h: 108, c: 0.16, h2: 330, c2: 0.11, h3: 230, c3: 0.09, light: 1 },
    aqua: { n: "Aquamarine", h: 180, c: 0.1, h2: 30, c2: 0.12, h3: 295, c3: 0.1, light: 1 },
    indigo: { n: "Indigo", h: 280, c: 0.15, h2: 82, c2: 0.13, h3: 0, c3: 0.1, bl: 0.36 },
    mango: { n: "Green mango", h: 128, c: 0.16, h2: 55, c2: 0.15, h3: 350, c3: 0.12, light: 1 },
    bronze: { n: "Bronze", h: 62, c: 0.09, h2: 205, c2: 0.07, h3: 30, c3: 0.1, bl: 0.44 },
    blaze: { n: "Blaze orange", h: 44, c: 0.2, h2: 230, c2: 0.1, h3: 85, c3: 0.11, light: 1, band: "#FA6607" },
    violet: { n: "Violet Beauregard", h: 305, c: 0.15, h2: 95, c2: 0.12, h3: 195, c3: 0.08, bl: 0.38 }
  };
  Object.keys(P).forEach(function (k) { // two-colour versions: the main colour and its first complement only
    var p = P[k]; if (p.orig) return; var d = {}; for (var x in p) d[x] = p[x];
    d.h3 = p.h2; d.c3 = p.c2; d.duo = 1; d.n = p.n + " duo"; P[k + "-duo"] = d;
  });
  var NAMES = ["--bg", "--card", "--soft", "--ink", "--mute", "--line", "--band", "--bandink", "--acc", "--hi"];
  function o(l, cc, hh) { return "oklch(" + l + " " + (+cc.toFixed(4)) + " " + hh + ")"; }
  function ld(a, b) { return "light-dark(" + a + "," + b + ")"; }
  window.hubPalette = function (k) {
    var key = P[k] ? k : "lagoon", p = P[key], st = document.documentElement.style;
    var h = p.h, c = p.c, h2 = p.h2, c2 = p.c2, h3 = p.h3, c3 = p.c3, lt = !!p.light, bl = p.bl || 0.42, bx = p.band;
    var bd = bx || (lt ? o(0.87, c * 0.75, h) : o(bl, c * 0.95, h));
    var ac = Math.min(0.19, c2 * 1.5 + 0.02);
    var v = p.orig ? {} : {
      "--bg": ld(o(0.985, 0.006, h), o(0.17, 0.015, h)), "--card": ld("#fff", o(0.21, 0.018, h)),
      "--soft": ld(o(0.955, 0.016, h), o(0.235, 0.024, h)), "--ink": ld(o(0.24, 0.03, h), o(0.94, 0.012, h)),
      "--mute": ld(o(0.47, 0.03, h), o(0.77, 0.025, h)), "--line": ld(o(0.89, 0.02, h), o(0.35, 0.03, h)),
      "--band": ld(bd, o(0.3, Math.min(c, 0.12) * 0.7, h)),
      "--bandink": lt ? ld(o(bx ? 0.2 : 0.24, 0.04, h), "#fff") : "#fff",
      "--acc": lt ? ld(o(0.58, ac, h2), o(0.78, ac * 0.85, h2)) : ld(o(0.72, ac, h2), o(0.78, ac * 0.85, h2)),
      "--hi": ld(o(0.62, c3 + 0.02, h3), o(0.82, c3, h3))
    };
    NAMES.forEach(function (n) { if (v[n]) st.setProperty(n, v[n]); else st.removeProperty(n); });
    document.documentElement.dataset.palette = key;
    return { key: key, name: p.n, band: bd, acc: o(0.66, ac, h2), hi: o(0.72, c3, h3), light: lt, duo: !!p.duo, orig: !!p.orig };
  };
  function get(k) { try { return JSON.parse(localStorage.getItem("mwd.v1." + k)); } catch (e) { return null; } }
  var m = get("mode"); if (m === "light" || m === "dark") document.documentElement.dataset.hubTheme = m;
  try { hubPalette(get("palette") || "lagoon"); } catch (e) { hubPalette("lagoon"); }

  /* picker and dark-mode button, once the page is there */
  function ui() {
    var grid = document.getElementById("palGrid"), btn = document.getElementById("modeBtn"), pick = document.getElementById("palPick");
    if (!grid || !btn) return;
    function set(k, v) { try { localStorage.setItem("mwd.v1." + k, JSON.stringify(v)); } catch (e) { } }
    var groups = [["Dark header", function (p) { return !p.light && !p.duo; }], ["Light header", function (p) { return p.light && !p.duo; }], ["Two-colour versions", function (p) { return p.duo; }]];
    function draw() {
      var cur = document.documentElement.dataset.palette, html = "";
      groups.forEach(function (g) {
        html += '<p class="palh">' + g[0] + "</p>";
        Object.keys(P).forEach(function (k) {
          if (!g[1](P[k])) return;
          var s = hubPaletteSwatch(k);
          html += '<button type="button" data-pal="' + k + '" aria-pressed="' + (k === cur) + '"><span class="sw" style="background:' + s.band + '"><i style="background:' + s.acc + '"></i>' + (s.duo ? "" : '<i style="background:' + s.hi + '"></i>') + "</span>" + P[k].n.replace(/[&<>"]/g, "") + "</button>";
        });
      });
      grid.innerHTML = html;
    }
    grid.addEventListener("click", function (e) {
      var b = e.target.closest("[data-pal]"); if (!b) return;
      hubPalette(b.dataset.pal); set("palette", b.dataset.pal); draw();
    });
    document.addEventListener("click", function (e) { if (pick.open && !pick.contains(e.target)) pick.open = false; });
    pick.addEventListener("keydown", function (e) { if (e.key === "Escape" && pick.open) { pick.open = false; pick.querySelector("summary").focus(); } });
    function isDark() { var d = document.documentElement.dataset, t = d.hubTheme || d.theme; return t === "dark" || t === "light" ? t === "dark" : matchMedia("(prefers-color-scheme: dark)").matches; }
    function sync() { var d = isDark(); btn.setAttribute("aria-pressed", String(d)); btn.classList.toggle("isdark", d); btn.lastChild.textContent = d ? "Light mode" : "Dark mode"; }
    btn.addEventListener("click", function () { var t = isDark() ? "light" : "dark"; document.documentElement.dataset.hubTheme = t; set("mode", t); sync(); });
    draw(); sync();
  }
  window.hubPaletteSwatch = function (k) { // swatch colours without touching the page
    var p = P[k], lt = !!p.light, ac = Math.min(0.19, p.c2 * 1.5 + 0.02);
    if (p.orig) return { band: p.band, acc: "#ff6a4d", hi: "#ff6a4d", duo: true };
    return { band: p.band || (lt ? o(0.87, p.c * 0.75, p.h) : o(p.bl || 0.42, p.c * 0.95, p.h)), acc: o(0.66, ac, p.h2), hi: o(0.72, p.c3, p.h3), duo: !!p.duo };
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", ui); else ui();
})();
