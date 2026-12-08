/* Quiz à feedback immédiat — composant réutilisable.

   Usage :
   <div class="quiz" data-title="Rappel">
     <script type="application/json">
       [{ "q": "Question ?", "options": ["A", "B", "C"], "answer": 1,
          "why": "Explication affichée après la réponse." }]
     </script>
   </div>
   <script src="../assets/quiz.js"></script>

   L'ordre des options est celui écrit dans les données (pas de mélange) :
   c'est à l'auteur de varier la position de la bonne réponse. */
(function () {
  const STYLE = `
  .quiz { margin: 1.5rem 0; font-family: var(--sans); }
  .quiz-head { display:flex; justify-content:space-between; align-items:baseline; margin-bottom:.6rem; }
  .quiz-title { font-size:.85rem; font-weight:600; text-transform:uppercase; letter-spacing:.04em; }
  .quiz-score { font-size:.8rem; color:var(--muted); }
  .quiz-q { border-top:1px solid var(--rule); padding:1rem 0; }
  .quiz-q p.quiz-stem { font-family:var(--serif); font-size:1.05rem; margin:0 0 .7rem; }
  .quiz-opts { display:grid; gap:.4rem; }
  .quiz-opts button { width:100%; }
  .quiz-opts button.correct { border-color:var(--ok); background:var(--ok-bg); color:var(--ok); }
  .quiz-opts button.wrong { border-color:var(--bad); background:var(--bad-bg); color:var(--bad); }
  .quiz-why { font-size:.82rem; line-height:1.45; margin:.7rem 0 0; padding-left:.7rem; border-left:2px solid var(--rule); }
  .quiz-why strong.ok { color:var(--ok); } .quiz-why strong.bad { color:var(--bad); }
  .quiz-end { font-size:.9rem; padding-top:.8rem; border-top:1px solid var(--rule); display:flex; gap:1rem; align-items:center; }
  `;
  const style = document.createElement("style");
  style.textContent = STYLE;
  document.head.appendChild(style);

  function el(tag, attrs, text) {
    const n = document.createElement(tag);
    Object.assign(n, attrs || {});
    if (text != null) n.textContent = text;
    return n;
  }

  function build(root) {
    const data = JSON.parse(root.querySelector('script[type="application/json"]').textContent);
    const title = root.dataset.title || "Quiz";
    root.replaceChildren();

    const head = el("div", { className: "quiz-head" });
    head.append(el("span", { className: "quiz-title" }, title));
    const score = el("span", { className: "quiz-score" });
    head.append(score);
    root.append(head);

    let answered = 0, correct = 0;
    const update = () => { score.textContent = `${correct} / ${answered} sur ${data.length}`; };
    update();

    const end = el("div", { className: "quiz-end" });
    end.hidden = true;

    data.forEach((item, qi) => {
      const box = el("div", { className: "quiz-q" });
      box.append(el("p", { className: "quiz-stem" }, `${qi + 1}. ${item.q}`));
      const opts = el("div", { className: "quiz-opts", role: "group" });
      const why = el("p", { className: "quiz-why" });
      why.hidden = true;
      item.options.forEach((label, oi) => {
        const b = el("button", { type: "button" }, label);
        b.addEventListener("click", () => {
          const buttons = opts.querySelectorAll("button");
          buttons.forEach((x) => (x.disabled = true));
          buttons[item.answer].classList.add("correct");
          const good = oi === item.answer;
          if (!good) b.classList.add("wrong");
          answered++; if (good) correct++;
          update();
          why.replaceChildren(
            el("strong", { className: good ? "ok" : "bad" }, good ? "Juste. " : "Pas tout à fait. "),
            document.createTextNode(item.why || "")
          );
          why.hidden = false;
          if (answered === data.length) showEnd();
        });
        opts.append(b);
      });
      box.append(opts, why);
      root.append(box);
    });

    function showEnd() {
      const ratio = correct / data.length;
      const msg = ratio === 1 ? "Sans faute. Reviens le refaire dans quelques jours pour ancrer."
        : ratio >= 0.6 ? "Bien. Relis les explications des erreurs, puis refais-le demain."
        : "Normal au premier passage : relis la leçon, puis refais le quiz demain.";
      end.replaceChildren(el("span", {}, msg));
      const again = el("button", { type: "button" }, "Recommencer");
      again.addEventListener("click", () => build(root));
      end.append(again);
      end.hidden = false;
    }
    root.append(end);

    // Conserver les données pour « Recommencer »
    const keep = el("script", { type: "application/json" });
    keep.textContent = JSON.stringify(data);
    root.append(keep);
  }

  document.querySelectorAll(".quiz").forEach(build);
})();
