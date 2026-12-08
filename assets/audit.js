/* Audit de vêtements — composant réutilisable (hauts, pantalons, etc.).

   Pour chaque vêtement, l'apprenant coche chaque point de contrôle :
   OK / défaut « trop grand » / défaut « trop petit » (/ « Sans objet » si na: true).
   Le verdict est calculé à partir de ce qui est retouchable ou non :
     - un défaut non retouchable  → « À remplacer »
     - seulement des défauts retouchables → « Retoucheur »
     - tout OK → « À garder »

   Usage :
   <div class="audit">
     <script type="application/json">
       { "storageKey": "audit-hauts-v1", "garments": 3, "placeholder": "Ex. chemise blanche",
         "checkpoints": [
           { "id": "epaules", "label": "Épaules", "help": "…",
             "big": "Trop larges", "small": "Trop étroites",
             "fixBig": false, "fixSmall": false, "na": false }
         ] }
     </script>
   </div>
   <script src="../assets/audit.js"></script>

   Les réponses sont gardées dans le navigateur (localStorage) si possible. */
(function () {
  const STYLE = `
  .audit { font-family: var(--body); margin: 1.5rem 0; }
  .audit-item { border:1px solid var(--line); border-radius:6px; padding:1rem; margin-bottom:1rem; }
  .audit-item > label { font-size:.75rem; color:var(--muted); display:block; margin-bottom:.3rem; }
  .audit-row { display:grid; grid-template-columns: 1fr; gap:.35rem; padding:.7rem 0; border-bottom:1px solid var(--line); }
  .audit-row:last-of-type { border-bottom:none; }
  .audit-row .name { font-weight:600; font-size:.85rem; }
  .audit-row .help { font-size:.75rem; color:var(--muted); }
  .audit-choices { display:flex; flex-wrap:wrap; gap:.35rem; }
  .audit-choices button { font-size:.78rem; padding:.3rem .6rem; }
  .audit-choices button[aria-pressed="true"] { border-color:var(--ink); background:var(--ink); color:var(--bg); }
  .audit-verdict { margin-top:.8rem; padding:.6rem .8rem; border-radius:5px; font-size:.85rem; line-height:1.4; background:var(--track); }
  .audit-verdict.ok { background:var(--acquired-wash); color:var(--acquired); }
  .audit-verdict.warn { background:var(--covered-wash); color:var(--covered); }
  .audit-verdict.bad { background:var(--wrong-wash); color:var(--wrong); }
  .audit-summary { font-size:.85rem; margin-top:.5rem; }
  .audit-reset { margin-top:.5rem; font-size:.75rem; }
  `;
  const style = document.createElement("style");
  style.textContent = STYLE;
  document.head.appendChild(style);

  const load = (k) => { try { return JSON.parse(localStorage.getItem(k)) || null; } catch (e) { return null; } };
  const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* stockage indisponible */ } };

  function el(tag, attrs, text) {
    const n = document.createElement(tag);
    Object.assign(n, attrs || {});
    if (text != null) n.textContent = text;
    return n;
  }

  function verdict(cfg, answers) {
    const notFixable = [], fixable = [];
    let missing = 0;
    cfg.checkpoints.forEach((c) => {
      const a = answers[c.id];
      if (!a) { missing++; return; }
      const name = c.label.replace(/\s*\(.*\)$/, "").toLowerCase();
      if (a === "big") (c.fixBig ? fixable : notFixable).push(`${name} ${c.big.toLowerCase()}`);
      if (a === "small") (c.fixSmall ? fixable : notFixable).push(`${name} ${c.small.toLowerCase()}`);
    });
    if (missing) return { cls: "", key: null, text: `Encore ${missing} point${missing > 1 ? "s" : ""} à vérifier.` };
    if (notFixable.length) return { cls: "bad", key: "replace",
      text: `À remplacer : ${notFixable.join(", ")}. Un retoucheur ne peut pas rattraper ça ; à porter en connaissance de cause en attendant.` };
    if (fixable.length) return { cls: "warn", key: "tailor",
      text: `Bon candidat pour le retoucheur : ${fixable.join(", ")}.` };
    return { cls: "ok", key: "keep", text: "À garder tel quel : la coupe est juste." };
  }

  function build(root) {
    const cfg = JSON.parse(root.querySelector('script[type="application/json"]').textContent);
    const state = load(cfg.storageKey) || { items: Array.from({ length: cfg.garments }, () => ({ name: "", answers: {} })) };
    const persist = () => save(cfg.storageKey, state);
    root.replaceChildren();

    const summary = el("p", { className: "audit-summary" });
    const verdictEls = [];

    function refreshSummary() {
      const keys = state.items.map((it) => verdict(cfg, it.answers).key);
      if (keys.some((k) => !k)) { summary.textContent = ""; return; }
      const n = (k) => keys.filter((x) => x === k).length;
      summary.textContent = `Bilan : ${n("keep")} à garder, ${n("tailor")} pour le retoucheur, ${n("replace")} à remplacer.`;
    }

    state.items.forEach((item, i) => {
      const box = el("div", { className: "audit-item" });
      const id = `${cfg.storageKey}-name-${i}`;
      box.append(el("label", { htmlFor: id }, `Vêtement ${i + 1}`));
      const name = el("input", { type: "text", id, value: item.name, placeholder: cfg.placeholder || "" });
      name.addEventListener("input", () => { item.name = name.value; persist(); });
      box.append(name);

      const v = el("div", { className: "audit-verdict", role: "status" });
      verdictEls.push(v);
      const paint = () => {
        const r = verdict(cfg, item.answers);
        v.className = `audit-verdict ${r.cls}`;
        v.textContent = r.text;
        refreshSummary();
      };

      cfg.checkpoints.forEach((c) => {
        const row = el("div", { className: "audit-row" });
        row.append(el("span", { className: "name" }, c.label), el("span", { className: "help" }, c.help));
        const choices = el("div", { className: "audit-choices", role: "group", ariaLabel: c.label });
        const opts = [["ok", "OK"], ["big", c.big], ["small", c.small]];
        if (c.na) opts.push(["na", "Sans objet"]);
        opts.forEach(([val, lab]) => {
          const b = el("button", { type: "button" }, lab);
          b.setAttribute("aria-pressed", String(item.answers[c.id] === val));
          b.addEventListener("click", () => {
            item.answers[c.id] = val;
            choices.querySelectorAll("button").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
            persist(); paint();
          });
          choices.append(b);
        });
        row.append(choices);
        box.append(row);
      });
      box.append(v);
      root.append(box);
      paint();
    });

    root.append(summary);
    const reset = el("button", { type: "button", className: "audit-reset" }, "Tout effacer");
    reset.addEventListener("click", () => {
      state.items = Array.from({ length: cfg.garments }, () => ({ name: "", answers: {} }));
      persist();
      const keep = el("script", { type: "application/json" });
      keep.textContent = JSON.stringify(cfg);
      root.replaceChildren(keep);
      build(root);
    });
    root.append(reset);
    const keep = el("script", { type: "application/json" });
    keep.textContent = JSON.stringify(cfg);
    root.append(keep);
    refreshSummary();
  }

  document.querySelectorAll(".audit").forEach(build);
})();
