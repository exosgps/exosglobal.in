// ============================================================================
// EXOS GLOBAL (exosglobal.in) — Navigation, Interactive Diagrams & Inquiry Form
// ============================================================================
const EXOS_CONFIG = {
  supportEmail: "support@exosglobal.in",
  supportPhone: "+91 7996753319"
};

document.addEventListener("DOMContentLoaded", () => {
  // Accessible mobile navigation drawer toggle
  const menuBtn = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  if (menuBtn && navLinks) {
    menuBtn.setAttribute("aria-expanded", "false");
    menuBtn.setAttribute("aria-controls", "navLinks");
    menuBtn.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });
    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuBtn.setAttribute("aria-expanded", "false");
      });
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && navLinks.classList.contains("open")) {
        navLinks.classList.remove("open");
        menuBtn.setAttribute("aria-expanded", "false");
        menuBtn.focus();
      }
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

  // Accessible static inquiry form with mailto launch + 1-click copy fallback
  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    const feedback = document.getElementById("formFeedback");
    const copyBtn = document.getElementById("copyInquiryBtn");

    const buildPayload = () => {
      const name = (document.getElementById("cName")?.value || "").trim();
      const email = (document.getElementById("cEmail")?.value || "").trim();
      const topic = document.getElementById("cTopic")?.value || "General Technical Inquiry";
      const msg = (document.getElementById("cMsg")?.value || "").trim();
      const subject = `[EXOS GLOBAL] ${topic}${name ? " — " + name : ""}`;
      const body = `Name / Organization: ${name}\nEmail: ${email}\nCategory: ${topic}\n\nMessage:\n${msg}`;
      return { name, email, topic, msg, subject, body };
    };

    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const { subject, body } = buildPayload();
      const mailtoUrl = `mailto:${EXOS_CONFIG.supportEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      window.location.href = mailtoUrl;
      if (feedback) {
        feedback.textContent = `Opening your email client addressed to ${EXOS_CONFIG.supportEmail}. If no email app opens automatically, click "Copy Inquiry Text" and send it directly to ${EXOS_CONFIG.supportEmail}.`;
        feedback.classList.add("visible");
      }
    });

    if (copyBtn) {
      copyBtn.addEventListener("click", () => {
        const { subject, body } = buildPayload();
        const text = `To: ${EXOS_CONFIG.supportEmail}\nSubject: ${subject}\n\n${body}`;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(() => {
            if (feedback) {
              feedback.textContent = `Inquiry details copied to clipboard. Paste into your email client and send to ${EXOS_CONFIG.supportEmail}.`;
              feedback.classList.add("visible");
            }
          });
        }
      });
    }
  }
});
