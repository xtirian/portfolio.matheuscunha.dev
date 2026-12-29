(function () {
  const data = window.PORTFOLIO_DATA;
  let currentLang = "pt-BR";
  const langKey = () => currentLang === "pt-BR" ? "pt" : "en";
  const t = key => data.translations[currentLang][key] || key;

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, char => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[char]));
  }

  function renderStatic() {
    document.documentElement.lang = currentLang;
    document.querySelectorAll("[data-i18n]").forEach(element => {
      const key = element.dataset.i18n;
      if (key === "about.title") {
        element.innerHTML = currentLang === "pt-BR"
          ? "Engenharia de soluções.<br>Construindo possibilidades."
          : "Engineering solutions.<br>Building possibilities.";
        return;
      }
      const value = t(key);
      if (value) element.textContent = value;
    });
    document.querySelector(".hero-description").textContent = data.hero[langKey()];
    document.querySelector(".hero-role").innerHTML = currentLang === "pt-BR"
      ? "ENGENHEIRO DE SOFTWARE <i></i> DESENVOLVEDOR FULL STACK"
      : "SOFTWARE ENGINEER <i></i> FULL STACK DEVELOPER";
  }

  function renderPillars() {
    document.querySelector("#pillars").innerHTML = data.pillars.map(pillar => `
      <article class="pillar reveal">
        <span>${pillar.number}</span>
        <div><h3>${escapeHtml(pillar[langKey()].title)}</h3><p>${escapeHtml(pillar[langKey()].text)}</p></div>
      </article>`).join("");
  }

  function renderExpertise() {
    document.querySelector("#expertise-grid").innerHTML = data.expertise.map(group => `
      <article class="expertise-card reveal">
        <div class="expertise-head"><span class="expertise-icon">${group.icon}</span><span>${group.code}</span></div>
        <h3>${escapeHtml(group[langKey()])}</h3>
        <ul>${group.items.map(item => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
      </article>`).join("");
  }

  function renderExperience() {
    document.querySelector("#timeline").innerHTML = data.experience.map((item, index) => `
      <article class="timeline-item reveal">
        <div class="timeline-meta"><span>${String(index + 1).padStart(2,"0")}</span><time>${escapeHtml(item.period)}</time></div>
        <div class="timeline-main">
          <h3>${escapeHtml(item.company)}</h3>
          <p class="timeline-role">${escapeHtml(item.role[langKey()])}</p>
          <p>${escapeHtml(item.description[langKey()])}</p>
          <ul>${item.items[langKey()].map(value => `<li>${escapeHtml(value)}</li>`).join("")}</ul>
          <div class="timeline-tech">${item.tech.map(value => `<span>${escapeHtml(value)}</span>`).join("")}</div>
        </div>
      </article>`).join("");
  }

  function renderEducation() {
    document.querySelector("#education-list").innerHTML = data.education.map(item => `
      <article class="education-card reveal">
        <span class="education-mark">A</span>
        <div><h3>${escapeHtml(item.title)}</h3><p>${escapeHtml(item.institution)}</p></div>
        <span class="status">${escapeHtml(item.status[langKey()])}</span>
      </article>`).join("");
  }

  function renderCertifications() {
    document.querySelector("#certifications-list").innerHTML = data.certifications.map(item => `
      <article class="certification-item reveal">
        <span class="cert-number">${item.number}</span>
        <div>
          <p class="cert-type">${escapeHtml(item.type[langKey()])}</p>
          <h3>${escapeHtml(item.title)}</h3>
          <p>${escapeHtml(item.description[langKey()])}</p>
          ${item.url ? `<a href="${escapeHtml(item.url)}" target="_blank" rel="noreferrer">COMPROVANTE ↗</a>` : ""}
        </div>
      </article>`).join("");
  }

  function showToast(message) {
    const toast = document.querySelector("#toast");
    toast.textContent = message;
    toast.classList.add("show");
    window.clearTimeout(showToast.timer);
    showToast.timer = window.setTimeout(() => toast.classList.remove("show"), 3500);
  }

  function handleCV() {
    if (data.cvUrl) {
      const link = document.createElement("a");
      link.href = data.cvUrl;
      link.download = "";
      document.body.appendChild(link);
      link.click();
      link.remove();
    } else {
      showToast(t("cv.pending"));
    }
  }

  function setLanguage(lang) {
    currentLang = lang;
    document.querySelectorAll("[data-lang]").forEach(button => {
      const active = button.dataset.lang === lang;
      button.classList.toggle("active", active);
      button.setAttribute("aria-pressed", String(active));
    });
    renderStatic();
    renderPillars();
    renderExpertise();
    renderExperience();
    renderEducation();
    renderCertifications();
    window.ProjectUI.setLanguage(lang);
  }

  function init() {
    renderStatic();
    renderPillars();
    renderExpertise();
    renderExperience();
    renderEducation();
    renderCertifications();
    document.querySelectorAll("[data-lang]").forEach(button => {
      button.addEventListener("click", () => setLanguage(button.dataset.lang));
    });
    document.querySelector("#download-cv").addEventListener("click", handleCV);
    document.querySelector("#contact-cv").addEventListener("click", handleCV);
    document.querySelector("#year").textContent = new Date().getFullYear();
    window.Navigation.init();
    window.ProjectUI.init();
    window.Animations.init();
  }

  document.readyState === "loading"
    ? document.addEventListener("DOMContentLoaded", init)
    : init();
})();
