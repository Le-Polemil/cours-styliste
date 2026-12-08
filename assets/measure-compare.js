/* Comparateur de mesures à plat : vêtement étalon vs annonce — composant réutilisable.

   L'apprenant saisit une fois les mesures de son vêtement étalon (gardées dans le
   navigateur), puis celles d'une annonce. Chaque mesure est comparée avec une
   tolérance ; les mesures « critical » bloquent l'achat si elles sont hors tolérance.

   Usage :
   <div class="measure-compare">
     <script type="application/json">
       { "storageKey": "etalon-haut-v1",
         "measures": [
           { "id": "epaules", "label": "Épaules", "tol": 1, "critical": true,
             "help": "Couture à couture, côté dos" }
         ] }
     </script>
   </div>
   <script src="../assets/measure-compare.js"></script> */
(function () {
  const STYLE = `
  .measure-compare { font-family: var(--body); margin: 1.5rem 0; }
  .mc-table { width:100%; border-collapse:collapse; font-size:.82rem; }
  .mc-table th, .mc-table td { padding:.45rem .4rem .45rem 0; border-bottom:1px solid var(--line); vertical-align:middle; }
  .mc-table td.lab small { display:block; color:var(--muted); font-size:.7rem; }
  .mc-table input { width:4.6rem; font-family:var(--body); font-size:.9rem; color:var(--ink); background:var(--bg);
    border:1px solid var(--line); border-radius:5px; padding:.35rem .4rem; }
  .mc-res { font-size:.75rem; white-space:nowrap; }
  .mc-res.ok { color:var(--acquired); } .mc-res.warn { color:var(--covered); } .mc-res.bad { color:var(--wrong); }
  .mc-verdict { margin-top:.8rem; padding:.7rem .9rem; border-radius:5px; font-size:.88rem; line-height:1.4; background:var(--track); }
  .mc-verdict.ok { background:var(--acquired-wash); color:var(--acquired); }
  .mc-verdict.warn { background:var(--covered-wash); color:var(--covered); }
  .mc-verdict.bad { background:var(--wrong-wash); color:var(--wrong); }
  .mc-actions { margin-top:.5rem; display:flex; gap:.5rem; }
  .mc-actions button { font-size:.75rem; }
  `;
  const style = document.createElement("style");
  style.textContent = STYLE;
  document.head.appendChild(style);

  const load = (k) => { try { return JSON.parse(localStorage.getItem(k)) || {}; } catch (e) { return {}; } };
  const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* stockage indisponible */ } };
  const num = (v) => { const n = parseFloat(String(v).replace(",", ".")); return Number.isFinite(n) ? n : null; };
  const fmt = (n) => (Math.round(n * 10) / 10).toString().replace(".", ",");

  function el(tag, attrs, text) {
    const n = document.createElement(tag);
    Object.assign(n, attrs || {});
    if (text != null) n.textContent = text;
    return n;
  }

  function build(root) {
    const cfg = JSON.parse(root.querySelector('script[type="application/json"]').textContent);
    const ref = load(cfg.storageKey);
    const listing = {};
    root.replaceChildren();

    const table = el("table", { className: "mc-table" });
    const thead = el("thead");
    const hr = el("tr");
    ["Mesure", "Ton étalon (cm)", "Annonce (cm)", "Écart"].forEach((h) => hr.append(el("th", {}, h)));
    thead.append(hr);
    table.append(thead);
    const tbody = el("tbody");
    table.append(tbody);
    const verdictEl = el("div", { className: "mc-verdict", role: "status" });
    const resCells = {};

    cfg.measures.forEach((m) => {
      const tr = el("tr");
      const lab = el("td", { className: "lab" });
      lab.append(el("strong", {}, m.label + (m.critical ? " ★" : "")), el("small", {}, m.help || ""));
      const refIn = el("input", { type: "text", inputMode: "decimal", value: ref[m.id] ?? "", ariaLabel: `${m.label}, étalon` });
      const lisIn = el("input", { type: "text", inputMode: "decimal", value: "", ariaLabel: `${m.label}, annonce` });
      refIn.addEventListener("input", () => { ref[m.id] = refIn.value; save(cfg.storageKey, ref); paint(); });
      lisIn.addEventListener("input", () => { listing[m.id] = lisIn.value; paint(); });
      const td1 = el("td"); td1.append(refIn);
      const td2 = el("td"); td2.append(lisIn);
      const res = el("td", { className: "mc-res" });
      resCells[m.id] = res;
      tr.append(lab, td1, td2, res);
      tbody.append(tr);
    });

    function paint() {
      const blockers = [], risks = [], askFor = [];
      let compared = 0;
      cfg.measures.forEach((m) => {
        const r = num(ref[m.id]), l = num(listing[m.id]);
        const cell = resCells[m.id];
        if (r == null || l == null) {
          cell.className = "mc-res"; cell.textContent = "";
          if (r != null && l == null && m.critical) askFor.push(m.label.toLowerCase());
          return;
        }
        compared++;
        const d = l - r;
        if (Math.abs(d) <= m.tol) {
          cell.className = "mc-res ok";
          cell.textContent = `${d >= 0 ? "+" : "−"}${fmt(Math.abs(d))} ✓`;
          return;
        }
        const what = `${m.label.toLowerCase()} ${d > 0 ? "+" : "−"}${fmt(Math.abs(d))} cm`;
        (m.critical ? blockers : risks).push(what);
        cell.className = `mc-res ${m.critical ? "bad" : "warn"}`;
        cell.textContent = `${d > 0 ? "+" : "−"}${fmt(Math.abs(d))} ✗`;
      });

      if (askFor.length) {
        verdictEl.className = "mc-verdict";
        verdictEl.textContent = `Il manque la mesure clé : ${askFor.join(", ")}. Demande-la au vendeur avant d'acheter.`;
      } else if (!compared) {
        verdictEl.className = "mc-verdict";
        verdictEl.textContent = "Saisis les mesures de ton étalon, puis celles de l'annonce.";
      } else if (blockers.length) {
        verdictEl.className = "mc-verdict bad";
        verdictEl.textContent = `Passe ton chemin : ${blockers.join(", ")} par rapport à ton étalon.${risks.length ? " Et aussi : " + risks.join(", ") + "." : ""}`;
      } else if (risks.length) {
        verdictEl.className = "mc-verdict warn";
        verdictEl.textContent = `Risqué : ${risks.join(", ")} par rapport à ton étalon. Achète seulement si tu acceptes cet écart.`;
      } else {
        verdictEl.className = "mc-verdict ok";
        verdictEl.textContent = "Feu vert : tout est dans la tolérance. Vérifie quand même l'état et la matière sur les photos.";
      }
    }

    root.append(table, verdictEl);
    const actions = el("div", { className: "mc-actions" });
    const clear = el("button", { type: "button" }, "Vider l'annonce");
    clear.addEventListener("click", () => {
      Object.keys(listing).forEach((k) => delete listing[k]);
      tbody.querySelectorAll("tr").forEach((tr) => { tr.querySelectorAll("input")[1].value = ""; });
      paint();
    });
    actions.append(clear);
    root.append(actions);
    paint();
  }

  document.querySelectorAll(".measure-compare").forEach(build);
})();
