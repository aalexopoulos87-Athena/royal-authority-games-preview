(function(){
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav");
  if (toggle && nav){
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }
  document.querySelectorAll("form[data-mailto]").forEach((form) => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const data = new FormData(form);
      const get = (k) => String(data.get(k) || "").trim();
      const subject = "Website enquiry from " + get("name");
      const body = get("message") + "\n\nName: " + get("name") + "\nEmail: " + get("email") + "\nI am " + get("role");
      const status = form.querySelector(".form-status");
      if (status){
        status.hidden = false;
        status.dataset.ok = "1";
        status.textContent = "Your email app should open with the message ready. Press send there. If nothing opens, write to info@royalauthoritygames.com.";
      }
      window.location.href = "mailto:info@royalauthoritygames.com?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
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

  const POSE_REPLAY_MS = 30000;
  const poseReduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  function playPose(el){
    el.classList.remove("is-animating");
    void el.offsetWidth;
    el.classList.add("is-animating");
  }
  if (!poseReduce.matches){
    document.querySelectorAll(".mascot-dice, .mascot-tcg, .mascot-flip, .mascot-chase").forEach((el) => {
      let intervalId = null;
      let resumeId = null;
      let nextAt = 0;
      let armed = false;

      function startInterval(){
        window.clearInterval(intervalId);
        window.clearTimeout(resumeId);
        intervalId = null;
        resumeId = null;
        nextAt = Date.now() + POSE_REPLAY_MS;
        intervalId = window.setInterval(() => {
          playPose(el);
          nextAt = Date.now() + POSE_REPLAY_MS;
        }, POSE_REPLAY_MS);
      }

      el.addEventListener("animationend", (evt) => {
        if (!evt.animationName || evt.animationName.indexOf("mascot-pose-") !== 0) return;
        if (evt.animationName === "mascot-pose-glint" || evt.animationName === "mascot-pose-puff") return;
        el.classList.remove("is-animating");
      });

      document.addEventListener("visibilitychange", () => {
        if (!armed) return;
        if (document.hidden){
          const remaining = Math.max(0, nextAt - Date.now());
          window.clearInterval(intervalId);
          window.clearTimeout(resumeId);
          intervalId = null;
          resumeId = null;
          el.dataset.poseRemaining = String(remaining);
        } else {
          const remaining = Number(el.dataset.poseRemaining || 0);
          window.clearTimeout(resumeId);
          resumeId = window.setTimeout(() => {
            if (document.hidden) return;
            playPose(el);
            startInterval();
          }, remaining);
        }
      });

      const io = new IntersectionObserver((entries, obs) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        obs.unobserve(el);
        playPose(el);
        armed = true;
        startInterval();
      }, { threshold: 0.25, rootMargin: "0px 0px 0px 0px" });
      io.observe(el);
    });
  }
})();
