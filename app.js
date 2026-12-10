(function () {
  "use strict";
  var D = window.HR_DATA;
  var out = document.getElementById("result");
  var statusEl = document.getElementById("status");
  var current = null; // { type: "t"|"n", seed: number, data: object }

  // Seeded PRNG (mulberry32): the same seed always gives the same sequence.
  function mulberry32(a) {
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function pick(r, list) { return list[Math.floor(r() * list.length)]; }
  function pickN(r, list, n) {
    var copy = list.slice(), res = [];
    for (var i = 0; i < n && copy.length; i++) res.push(copy.splice(Math.floor(r() * copy.length), 1)[0]);
    return res;
  }
  function randInt(r, min, max) { return min + Math.floor(r() * (max - min + 1)); }
  function newSeed() { return Math.floor(Math.random() * 4294967295) >>> 0; }

  // Prices are stored in copper pieces; show as gp / sp / cp.
  function formatPrice(cp) {
    var gp = Math.floor(cp / 100), sp = Math.floor((cp % 100) / 10), c = cp % 10;
    var parts = [];
    if (gp) parts.push(gp + " gp");
    if (sp) parts.push(sp + " sp");
    if (c) parts.push(c + " cp");
    return parts.join(" ") || "free";
  }

  function makeNpc(r) {
    return {
      name: pick(r, D.givenNames) + " " + pick(r, D.surnames),
      ancestry: pick(r, D.ancestries),
      trait: pick(r, D.traits),
      motive: pick(r, D.motives),
      secret: pick(r, D.secrets)
    };
  }

  function makeTavernName(r) {
    var p = pick(r, D.tavernPatterns);
    var nouns = pickN(r, D.tavernNouns, 2);
    return p.replace("{adj}", pick(r, D.tavernAdjectives))
      .replace("{noun2}", nouns[1])
      .replace("{noun}", nouns[0])
      .replace("{surname}", pick(r, D.surnames));
  }

  function makeTavern(r) {
    var name = makeTavernName(r);
    var vibe = pick(r, D.tavernVibes);
    var owner = makeNpc(r);
    var items = pickN(r, D.dishes, 2).concat(pickN(r, D.drinks, 1)).map(function (it) {
      return { name: it[0], price: formatPrice(randInt(r, it[1], it[2])) };
    });
    return { name: name, vibe: vibe, owner: owner, menu: items, rumors: pickN(r, D.rumors, 2) };
  }

  // Full scene: tavern uses the seed itself (so #s=N shows the same tavern as #t=N), the rest use seed+1..3.
  var SCENE = ["t", "n", "l", "e"];

  function generate(type, seed) {
    if (type === "s") {
      var s = {};
      SCENE.forEach(function (p, i) { s[p] = generate(p, (seed + i) >>> 0); });
      return s;
    }
    var r = mulberry32(seed);
    if (type === "e") return window.HR_ENC.make(r, { pick: pick });
    if (type === "l") return window.HR_LOOT.make(r, { pick: pick, pickN: pickN, randInt: randInt, formatPrice: formatPrice });
    return type === "t" ? makeTavern(r) : makeNpc(r);
  }

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function npcHtml(n, heading) {
    return '<dl class="npc">' +
      (heading ? "<dt>Name</dt><dd>" + esc(n.name) + "</dd>" : "") +
      "<dt>Ancestry</dt><dd>" + esc(n.ancestry) + "</dd>" +
      "<dt>Trait</dt><dd>" + esc(n.trait) + "</dd>" +
      "<dt>Motive</dt><dd>" + esc(n.motive) + "</dd>" +
      '<dt>Secret</dt><dd class="secret">' + esc(n.secret) + "</dd></dl>";
  }

  function partHtml(type, d) {
    var h;
    if (type === "t") {
      h = '<p class="kind">Tavern</p><h2>' + esc(d.name) + "</h2>" +
        '<p class="vibe">' + esc(d.vibe) + "</p>" +
        "<h3>Owner: " + esc(d.owner.name) + "</h3>" + npcHtml(d.owner, false) +
        '<h3>On the menu</h3><ul class="menu">' + d.menu.map(function (m) {
          return "<li><span>" + esc(m.name) + "</span><span class=\"price\">" + esc(m.price) + "</span></li>";
        }).join("") + "</ul>" +
        '<h3>Rumors overheard</h3><ul class="rumors">' + d.rumors.map(function (x) {
          return "<li>" + esc(x) + "</li>";
        }).join("") + "</ul>";
    } else if (type === "e") {
      h = window.HR_ENC.html(d, esc);
    } else if (type === "l") {
      h = '<p class="kind">Loot</p><h2>' + esc(d.container) + "</h2>" +
        '<h3>Inside</h3><ul class="menu">' +
        "<li><span>Coins</span><span class=\"price\">" + esc(d.coins) + "</span></li>" +
        "<li><span>" + esc(d.valuable.name) + "</span><span class=\"price\">worth " + esc(d.valuable.price) + "</span></li>" +
        d.trinkets.map(function (x) { return "<li><span>" + esc(x) + "</span><span class=\"price\">trinket</span></li>"; }).join("") +
        "</ul>" +
        (d.curio ? '<h3>Something curious</h3><p>' + esc(d.curio) + "</p>" : "");
    } else {
      h = '<p class="kind">NPC</p><h2>' + esc(d.name) + "</h2>" + npcHtml(d, false);
    }
    return h;
  }

  function render() {
    var d = current.data, h;
    if (current.type === "s") {
      h = '<p class="kind">Full scene</p>' + SCENE.map(function (p, i) {
        return (i ? '<hr class="scene-sep">' : "") + partHtml(p, d[p]);
      }).join("");
    } else {
      h = partHtml(current.type, d);
    }
    h += '<p class="seed">Seed ' + current.seed + " &middot; hearthroll</p>";
    out.innerHTML = h;
    out.hidden = false;
    document.getElementById("result-actions").hidden = false;
  }

  function show(type, seed, push) {
    current = { type: type, seed: seed, data: generate(type, seed) };
    var hash = "#" + type + "=" + seed;
    if (location.hash !== hash) {
      try { history[push ? "pushState" : "replaceState"](null, "", hash); }
      catch (e) { location.hash = hash; }
    }
    render();
  }

  function fromHash() {
    var m = /^#([tnles])=(\d{1,10})$/.exec(location.hash);
    if (!m) return false;
    show(m[1], Number(m[2]) >>> 0, false);
    return true;
  }

  function partText(type, d) {
    var lines;
    if (type === "t") {
      lines = [d.name, d.vibe, "", "Owner: " + d.owner.name + " (" + d.owner.ancestry + ")",
        "Trait: " + d.owner.trait, "Motive: " + d.owner.motive, "Secret: " + d.owner.secret, "", "Menu:"]
        .concat(d.menu.map(function (m) { return "- " + m.name + ": " + m.price; }))
        .concat(["", "Rumors:"], d.rumors.map(function (x) { return "- " + x; }));
    } else if (type === "e") {
      lines = [window.HR_ENC.text(d)];
    } else if (type === "l") {
      lines = [d.container, "Coins: " + d.coins, d.valuable.name + " (worth " + d.valuable.price + ")"]
        .concat(d.trinkets.map(function (x) { return "- " + x; }))
        .concat(d.curio ? ["Curious item: " + d.curio] : []);
    } else {
      lines = [d.name + " (" + d.ancestry + ")", "Trait: " + d.trait, "Motive: " + d.motive, "Secret: " + d.secret];
    }
    return lines.join("\n");
  }

  function asText() {
    var d = current.data;
    if (current.type === "s") {
      return SCENE.map(function (p) { return partText(p, d[p]); }).join("\n\n---\n\n");
    }
    return partText(current.type, d);
  }

  function flash(msg) {
    statusEl.textContent = msg;
    clearTimeout(flash.t);
    flash.t = setTimeout(function () { statusEl.textContent = ""; }, 2500);
  }

  function copy(text, okMsg) {
    function fallback() {
      var ta = document.createElement("textarea");
      ta.value = text; ta.setAttribute("readonly", ""); ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select();
      var ok = false;
      try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
      document.body.removeChild(ta);
      flash(ok ? okMsg : "Copy failed. Select the text and copy it manually.");
    }
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(function () { flash(okMsg); }, fallback);
    } else { fallback(); }
  }

  document.getElementById("gen-tavern").addEventListener("click", function () { show("t", newSeed(), true); });
  document.getElementById("gen-npc").addEventListener("click", function () { show("n", newSeed(), true); });
  document.getElementById("gen-loot").addEventListener("click", function () { show("l", newSeed(), true); });
  document.getElementById("gen-enc").addEventListener("click", function () { show("e", newSeed(), true); });
  var genScene = document.getElementById("gen-scene");
  if (genScene) genScene.addEventListener("click", function () { show("s", newSeed(), true); });
  document.getElementById("reroll").addEventListener("click", function () { show(current.type, newSeed(), true); });
  document.getElementById("copy-link").addEventListener("click", function () { copy(location.href, "Link copied."); });
  document.getElementById("copy-text").addEventListener("click", function () { copy(asText(), "Text copied."); });
  document.getElementById("print").addEventListener("click", function () { window.print(); });
  window.addEventListener("hashchange", fromHash);
  window.addEventListener("popstate", fromHash);

  if (!fromHash()) show("t", newSeed(), false);

  // Exposed for testing only.
  window.Hearthroll = { generate: generate };
})();
