const entrance = document.querySelector(".entrance");
if (entrance.showModal && (!location.hash || location.hash === "#top")) {
  entrance.showModal();
  entrance.querySelector(".unlock").addEventListener("click", async () => {
    entrance.classList.add("opening");
    document.body.classList.add("welcome");
    // With reduced motion there are no animations, so the invitation opens immediately.
    const swing = entrance.querySelector(".door").getAnimations();
    await Promise.allSettled(swing.map(animation => animation.finished));
    entrance.close();
  }, { once: true });
}

const gathering = Date.parse(document.getElementById("gathering").dateTime);
const clock = document.getElementById("remaining");
const digits = clock.querySelectorAll("b");

function tick() {
  const ms = gathering - Date.now();
  if (ms <= 0) {
    clock.hidden = true;
    document.getElementById("welcome").hidden = false;
    return;
  }

  const seconds = Math.ceil(ms / 1000);
  const values = [
    Math.floor(seconds / 86400),
    Math.floor(seconds / 3600) % 24,
    Math.floor(seconds / 60) % 60,
    seconds % 60
  ];
  digits.forEach((digit, index) => {
    digit.textContent = String(values[index]).padStart(2, "0");
  });
  clock.hidden = false;
  setTimeout(tick, ms % 1000 || 1000);
}

tick();

const links = document.querySelectorAll("nav a:not(.initials)");
const highlight = new IntersectionObserver(entries => {
  for (const entry of entries) {
    if (!entry.isIntersecting) continue;
    links.forEach(link => {
      if (link.hash === `#${entry.target.id}`) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    });
  }
}, { rootMargin: "-45% 0px -50% 0px" });
document.querySelectorAll("main section[id]").forEach(section => highlight.observe(section));

if (matchMedia("(prefers-reduced-motion: no-preference)").matches) {
  const reveal = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add("shown");
      reveal.unobserve(entry.target);
    }
  }, { rootMargin: "0px 0px -8% 0px" });
  const groups = [".letter, .countdown", ".program > :not(ol)", ".program li", ".venue > *", ".contacts > :not(.phone-list)", ".phone-list a", ".family > *"];
  for (const group of groups) {
    document.querySelectorAll(group).forEach((element, index) => {
      element.classList.add("reveal");
      element.style.transitionDelay = `${index * 110}ms`;
      reveal.observe(element);
    });
  }
}
