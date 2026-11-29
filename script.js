// ============================================================================
// EXOS GLOBAL (exosglobal.in) — Navigation, Interactive Diagrams & Inquiry Form
// ============================================================================
const EXOS_CONFIG = {
  supportEmail: "support@exosglobal.in",
  supportPhone: "+91 7996753319"
};

document.addEventListener("DOMContentLoaded", () => {
  // Mobile navigation drawer toggle
  const menuBtn = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", () => {
      navLinks.classList.toggle("open");
    });
    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => navLinks.classList.remove("open"));
    });
  }

  // Interactive technical diagram tabs on the OCuLink Datasheet page
  const tabs = document.querySelectorAll(".diagram-tab");
  const panes = document.querySelectorAll(".diagram-pane");
  if (tabs.length && panes.length) {
    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        const key = tab.dataset.tab;
        tabs.forEach((t) => {
          const isMatch = t === tab;
          t.classList.toggle("active", isMatch);
          t.setAttribute("aria-selected", isMatch ? "true" : "false");
        });
        panes.forEach((p) => {
          p.classList.toggle("active", p.dataset.pane === key);
        });
      });
    });
  }

  // Static mailto inquiry form (zero backend needed on GitHub Pages)
  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("cName").value.trim();
      const email = document.getElementById("cEmail").value.trim();
      const topic = document.getElementById("cTopic").value;
      const msg = document.getElementById("cMsg").value.trim();
      const subject = encodeURIComponent(`[EXOS GLOBAL] ${topic} — ${name}`);
      const body = encodeURIComponent(
        `Name / Organization: ${name}\nEmail: ${email}\nCategory: ${topic}\n\nMessage:\n${msg}`
      );
      window.location.href = `mailto:${EXOS_CONFIG.supportEmail}?subject=${subject}&body=${body}`;
    });
  }
});
