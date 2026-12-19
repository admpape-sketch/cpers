document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.textContent = open ? "✕" : "☰";
    });
    nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.textContent = "☰";
    }));
  }
  document.querySelectorAll("[data-year]").forEach(el => el.textContent = new Date().getFullYear());

  const contactForm = document.getElementById("whatsapp-contact-form");
  if (contactForm) {
    contactForm.addEventListener("submit", event => {
      event.preventDefault();
      const data = new FormData(contactForm);
      const name = String(data.get("name") || "").trim();
      const email = String(data.get("email") || "").trim();
      const subject = String(data.get("subject") || "").trim();
      const message = String(data.get("message") || "").trim();
      if (!name || !message) return;
      const text = `Bonjour CPERS,\n\nNom : ${name}\nCourriel : ${email || "Non indiqué"}\nObjet : ${subject}\n\nMessage :\n${message}`;
      window.open(`https://wa.me/50934131572?text=${encodeURIComponent(text)}`, "_blank", "noopener");
    });
  }

  const tabs = document.querySelectorAll(".auth-tab");
  tabs.forEach(tab => tab.addEventListener("click", () => {
    tabs.forEach(item => item.classList.toggle("selected", item === tab));
    document.getElementById("register-form")?.classList.toggle("hidden", tab.dataset.tab !== "register");
    document.getElementById("login-form")?.classList.toggle("hidden", tab.dataset.tab !== "login");
    const msg = document.getElementById("auth-message");
    if (msg) { msg.textContent = ""; msg.classList.remove("success"); }
  }));
});
