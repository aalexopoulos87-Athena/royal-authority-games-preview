(function(){
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav");
  if (toggle && nav){
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }
  document.querySelectorAll("form[data-preview]").forEach((form) => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const status = form.querySelector(".form-status");
      if (status){
        status.hidden = false;
        status.dataset.ok = "1";
        status.textContent = "Thanks — this example site does not send messages yet. Email info@royalauthoritygames.com and we will get back to you.";
      }
      form.reset();
    });
  });
  const roll = document.querySelector("[data-roll-game]");
  if (roll){
    roll.addEventListener("click", () => {
      const cards = Array.from(document.querySelectorAll("article.game-card[id]"));
      if (!cards.length) return;
      const pick = cards[Math.floor(Math.random() * cards.length)];
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      pick.scrollIntoView({behavior: reduce ? "auto" : "smooth", block: "center"});
      cards.forEach((c) => c.classList.remove("is-rolled"));
      pick.classList.add("is-rolled");
      window.setTimeout(() => pick.classList.remove("is-rolled"), 1800);
    });
  }
})();
