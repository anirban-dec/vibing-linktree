(function () {
  const data = window.LINKTREE_DATA || { profile: {}, socials: [], links: [] };
  const profile = data.profile || {};
  const allLinks = (data.links || []).filter((item) => item.active !== false);

  const SOCIAL_ICONS = {
    instagram:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>',
    youtube:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"></path><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon></svg>',
    telegram:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>',
    globe:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>'
  };

  const ARROW_SVG =
    '<svg class="arrow-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>';

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function renderHeader() {
    const logoEl = document.getElementById("profile-logo");
    const nameEl = document.getElementById("profile-name");
    const taglineEl = document.getElementById("profile-tagline");

    if (profile.logo) logoEl.src = profile.logo;
    if (profile.name) {
      nameEl.textContent = profile.name;
      document.title = profile.name + " | Astrology Links";
    }
    if (profile.tagline) taglineEl.textContent = profile.tagline;
  }

  function renderLinks() {
    const container = document.getElementById("links-container");
    if (!allLinks.length) {
      container.innerHTML =
        '<div class="link-card"><div class="link-content"><span class="link-title">No links added yet</span></div></div>';
      return;
    }

    container.innerHTML = allLinks
      .map((item) => {
        const badgeHtml = item.badge
          ? `<span class="badge">${escapeHtml(item.badge)}</span>`
          : "";
        const star = item.featured ? "★" : "✦";
        return `
          <a class="link-card ${item.featured ? "featured" : ""}" href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer">
            <div class="link-left">
              <div class="star-bullet" aria-hidden="true">${star}</div>
              <div class="link-content">
                <div class="link-title-row">
                  <span class="link-title">${escapeHtml(item.title)}</span>
                  ${badgeHtml}
                </div>
                ${item.subtitle ? `<p class="link-subtitle">${escapeHtml(item.subtitle)}</p>` : ""}
              </div>
            </div>
            ${ARROW_SVG}
          </a>
        `;
      })
      .join("");
  }

  function renderWebsite() {
    const wrap = document.getElementById("website-section");
    const site = profile.website;
    if (!site || !site.url) {
      wrap.innerHTML = "";
      return;
    }

    const badgeHtml = site.badge
      ? `<span class="badge">${escapeHtml(site.badge)}</span>`
      : "";

    wrap.innerHTML = `
      <a class="website-card" href="${escapeHtml(site.url)}" target="_blank" rel="noopener noreferrer">
        <div class="link-left">
          <div class="website-icon" aria-hidden="true">${SOCIAL_ICONS.globe}</div>
          <div class="link-content">
            <div class="link-title-row">
              <span class="link-title">${escapeHtml(site.title || "Visit Our Official Website")}</span>
              ${badgeHtml}
            </div>
            ${site.subtitle ? `<p class="link-subtitle">${escapeHtml(site.subtitle)}</p>` : ""}
          </div>
        </div>
        ${ARROW_SVG}
      </a>
    `;
  }

  function renderSocials() {
    const socialRow = document.getElementById("social-links");
    const socials = data.socials || [];
    socialRow.innerHTML = socials
      .filter((s) => s.url)
      .map((s) => {
        const icon = SOCIAL_ICONS[s.icon] || SOCIAL_ICONS.globe;
        return `<a class="social-btn" href="${escapeHtml(s.url)}" target="_blank" rel="noopener noreferrer" aria-label="${escapeHtml(s.name)}" title="${escapeHtml(s.name)}">${icon}</a>`;
      })
      .join("");
  }

  function init() {
    document.getElementById("year").textContent = new Date().getFullYear();
    renderHeader();
    renderLinks();
    renderWebsite();
    renderSocials();
  }

  init();
})();
