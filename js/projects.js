window.ProjectUI = (() => {
  const data = window.PORTFOLIO_DATA;
  let currentLang = "pt-BR";
  let closeButton;

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, char => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[char]));
  }
  function t(key) { return data.translations[currentLang][key] || key; }

  function render() {
    const lang = currentLang === "pt-BR" ? "pt" : "en";
    document.querySelector("#projects-list").innerHTML = data.projects.map(project => {
      const copy = project[lang];
      return `<article class="project-card ${project.featured ? "project-featured" : ""} reveal" data-project="${project.id}">
        <button type="button" class="project-visual" aria-label="${escapeHtml(t("project.details"))}: ${escapeHtml(project.name)}">
          <img class="project-frame" src="assets/icons/orokin-frame.svg?v=3" alt="" aria-hidden="true">
          <span class="project-mock mock-${project.mockup}">
            <span class="mock-window"><i></i><i></i><i></i></span>
            <span class="mock-header"></span>
            <span class="mock-sidebar"></span>
            <span class="mock-content"><b></b><b></b><b></b></span>
          </span>
          <span class="visual-index">PROJECT / ${project.number}</span>
        </button>
        <div class="project-copy">
          <div class="project-kicker"><span>PROJECT / ${project.number}</span><span>${project.featured ? "FLAGSHIP" : "CASE STUDY"}</span></div>
          <h3>${escapeHtml(project.name)}</h3>
          <p class="project-subtitle">${escapeHtml(copy.subtitle)}</p>
          <p>${escapeHtml(copy.context)}</p>
          <ul class="project-tags">${project.tech.map(item => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
          <button type="button" class="text-link" data-open-project="${project.id}">${escapeHtml(t("project.details"))}<span>↗</span></button>
        </div>
      </article>`;
    }).join("");
    document.querySelectorAll("[data-open-project], .project-visual").forEach(button => {
      const card = button.closest("[data-project]");
      button.addEventListener("click", () => open(card.dataset.project));
    });
  }

  function open(id) {
    const project = data.projects.find(item => item.id === id);
    if (!project) return;
    const lang = currentLang === "pt-BR" ? "pt" : "en";
    const copy = project[lang];
    document.querySelector("#modal-content").innerHTML = `
      <p class="modal-index">PROJECT / ${project.number}</p>
      <h2 id="modal-title">${escapeHtml(project.name)}</h2>
      <p class="modal-subtitle">${escapeHtml(copy.subtitle)}</p>
      <div class="modal-grid">
        <section><h3>${escapeHtml(t("project.context"))}</h3><p>${escapeHtml(copy.context)}</p></section>
        <section><h3>${escapeHtml(t("project.problem"))}</h3><p>${escapeHtml(copy.problem)}</p></section>
        <section><h3>${escapeHtml(t("project.role"))}</h3><p>${escapeHtml(copy.role)}</p></section>
        <section><h3>${escapeHtml(t("project.results"))}</h3><p>${escapeHtml(copy.results)}</p></section>
        <section class="modal-wide"><h3>${escapeHtml(t("project.features"))}</h3><ul>${copy.features.map(item => `<li>${escapeHtml(item)}</li>`).join("")}</ul></section>
        <section class="modal-wide"><h3>${escapeHtml(t("project.architecture"))}</h3><p>${escapeHtml(copy.architecture)}</p></section>
      </div>
      ${project.links.length ? `<div class="modal-links">${project.links.map(link => `<a href="${escapeHtml(link.url)}" target="_blank" rel="noreferrer">${escapeHtml(link.label)} <span>↗</span></a>`).join("")}</div>` : ""}`;
    const modal = document.querySelector("#project-modal");
    modal.showModal();
    closeButton.focus();
  }

  function init() {
    closeButton = document.querySelector(".modal-close");
    closeButton.addEventListener("click", () => document.querySelector("#project-modal").close());
    document.querySelector("#project-modal").addEventListener("click", event => {
      if (event.target === event.currentTarget) event.currentTarget.close();
    });
    render();
  }
  function setLanguage(lang) { currentLang = lang; render(); }
  return {init, render, setLanguage};
})();
