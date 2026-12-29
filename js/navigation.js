window.Navigation = (() => {
  let observer;
  function init() {
    const toggle = document.querySelector(".menu-toggle");
    const nav = document.querySelector(".nav");
    toggle.addEventListener("click", () => {
      const open = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!open));
      nav.classList.toggle("open", !open);
      document.body.classList.toggle("menu-open", !open);
    });
    nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
      toggle.setAttribute("aria-expanded","false");
      nav.classList.remove("open");
      document.body.classList.remove("menu-open");
    }));
    observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        nav.querySelectorAll("a").forEach(link => {
          link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
        });
      });
    }, {rootMargin:"-35% 0px -55%", threshold:0});
    document.querySelectorAll("main section[id]").forEach(section => observer.observe(section));
  }
  return {init};
})();
