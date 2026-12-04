(() => {
  "use strict";
  const $ = (selector) => document.querySelector(selector);
  const mobilePanel = $("#mobilePanel");
  const mobilePanelTitle = $("#mobilePanelTitle");
  const mobilePanelContent = $("#mobilePanelContent");
  const toast = $("#toast");
  let toastTimer;
  let activeMobilePanel = "scene";

  const panelTemplates = {
    scene: () => '<div class="empty-panel"><span class="empty-icon">▦</span><strong>Vue de scène</strong><p>La zone centrale est prête à accueillir les outils de création dans les prochaines phases.</p></div>',
    hierarchy: () => '<div class="empty-panel"><span class="empty-icon">◇</span><strong>Aucun objet</strong><p>Les objets de ta scène apparaîtront ici lorsque le système de scènes sera développé.</p></div>',
    inspector: () => '<div class="empty-panel"><span class="empty-icon">◎</span><strong>Aucune sélection</strong><p>Sélectionne un objet pour afficher ses propriétés. L'inspecteur complet arrive avec l'éditeur de scènes.</p></div>',
    resources: () => '<div class="resource-empty"><span>▧</span><div><strong>Bibliothèque vide</strong><p>Les images, sons, scripts et autres ressources seront rangés ici.</p></div></div>',
    console: () => '<div class="resource-empty"><span>⌘</span><div><strong>Console initialisée</strong><p>Aucun message pour le moment. Les outils de diagnostic arriveront avec le runtime.</p></div></div>'
  };
  const panelTitles = {scene:"Scène",hierarchy:"Hiérarchie",inspector:"Inspecteur",resources:"Ressources",console:"Console"};

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove("show"), 2400);
  }

  function openMobilePanel(name) {
    if (!panelTemplates[name]) return;
    activeMobilePanel = name;
    mobilePanelTitle.textContent = panelTitles[name];
    mobilePanelContent.innerHTML = panelTemplates[name]();
    mobilePanel.hidden = name === "scene";
    document.querySelectorAll(".mobile-nav-item").forEach((button) => {
      const active = button.dataset.panel === name;
      button.classList.toggle("active", active);
      if (active) button.setAttribute("aria-current", "page");
      else button.removeAttribute("aria-current");
    });
  }

  document.querySelectorAll(".mobile-nav-item").forEach((button) => {
    button.addEventListener("click", () => openMobilePanel(button.dataset.panel));
  });
  $("#closePanelButton").addEventListener("click", () => openMobilePanel("scene"));

  document.querySelectorAll(".drawer-tab").forEach((button) => {
    button.addEventListener("click", () => {
      document.querySelectorAll(".drawer-tab").forEach((tab) => {
        const active = tab === button;
        tab.classList.toggle("active", active);
        tab.setAttribute("aria-selected", String(active));
      });
      const name = button.dataset.drawer;
      const content = $("#drawerContent");
      if (name === "resources") content.innerHTML = '<div class="resource-empty"><span>▧</span><div><strong>Bibliothèque vide</strong><p>Les ressources du projet seront affichées ici.</p></div></div>';
      if (name === "console") content.innerHTML = '<div class="resource-empty"><span>⌘</span><div><strong>Console initialisée</strong><p>Aucun message pour le moment.</p></div></div>';
      if (name === "timeline") content.innerHTML = "<div class=\"resource-empty\"><span>◷</span><div><strong>Chronologie indisponible</strong><p>L'éditeur d'animation sera ajouté dans une prochaine phase.</p></div></div>";
    });
  });

  $("#themeButton").addEventListener("click", () => {
    const next = document.documentElement.dataset.theme === "light" ? "dark" : "light";
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem("mobgame-theme", next); } catch (_) {}
    showToast(next === "light" ? "Thème clair activé" : "Thème sombre activé");
  });
  try {
    const savedTheme = localStorage.getItem("mobgame-theme");
    if (savedTheme === "light" || savedTheme === "dark") document.documentElement.dataset.theme = savedTheme;
  } catch (_) {}

  $("#menuButton").addEventListener("click", () => {
    const menu = $("#menuPopover");
    menu.hidden = !menu.hidden;
    $("#menuButton").setAttribute("aria-expanded", String(!menu.hidden));
  });
  document.addEventListener("click", (event) => {
    if (!event.target.closest("#menuPopover") && !event.target.closest("#menuButton")) {
      $("#menuPopover").hidden = true;
      $("#menuButton").setAttribute("aria-expanded", "false");
    }
  });
  $("#aboutButton").addEventListener("click", () => {
    $("#menuPopover").hidden = true;
    showToast("MOBGAME-BUIT PRO — moteur de création en développement.");
  });
  $("#docsButton").addEventListener("click", () => window.open("https://github.com/k-strauss/MOBGAME-BUIT-PRO", "_blank", "noopener,noreferrer"));
  $("#layoutButton").addEventListener("click", () => {
    document.documentElement.dataset.theme = "dark";
    try { localStorage.removeItem("mobgame-theme"); } catch (_) {}
    openMobilePanel("scene");
    showToast("Affichage réinitialisé");
  });

  $("#fitButton").addEventListener("click", () => showToast("Aperçu ajusté à la zone disponible"));
  $("#fullscreenButton").addEventListener("click", async () => {
    const target = $("#stageArea");
    try {
      if (!document.fullscreenElement && target.requestFullscreen) await target.requestFullscreen();
      else if (document.exitFullscreen) await document.exitFullscreen();
    } catch (_) {
      showToast("Le plein écran n'est pas disponible dans ce navigateur");
    }
  });

  function updateViewportLabel() {
    const label = $("#viewportSize");
    const width = window.innerWidth;
    label.textContent = width <= 680 ? "Mode mobile" : width <= 1000 ? "Mode tablette" : "Mode bureau";
    if (width > 680 && !mobilePanel.hidden) mobilePanel.hidden = true;
  }
  window.addEventListener("resize", updateViewportLabel, {passive:true});
  window.addEventListener("orientationchange", updateViewportLabel, {passive:true});
  updateViewportLabel();

  // Prevent browser gestures from hijacking taps on editor controls while preserving page zoom.
  document.querySelectorAll("button").forEach((button) => {
    button.style.touchAction = "manipulation";
  });
  openMobilePanel("scene");
})();
