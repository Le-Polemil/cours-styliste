/* Bouton « Copier » — composant réutilisable.
   <pre id="msg">texte</pre>
   <button type="button" data-copy="msg">Copier le message</button>
   <script src="../assets/copy.js"></script> */
(function () {
  document.querySelectorAll("button[data-copy]").forEach((b) => {
    const label = b.textContent;
    b.addEventListener("click", async () => {
      const text = document.getElementById(b.dataset.copy).innerText.trim();
      try {
        await navigator.clipboard.writeText(text);
        b.textContent = "Copié ✓";
      } catch (e) {
        b.textContent = "Sélectionne le texte et copie-le à la main";
      }
      setTimeout(() => (b.textContent = label), 2000);
    });
  });
})();
