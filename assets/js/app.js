(() => {
  "use strict";

  const config = window.SEMSARIGOLD_CONFIG || {};
  const toLatinDigits = (value) => String(value || "")
    .replace(/[۰-۹]/g, (digit) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(digit)))
    .replace(/[٠-٩]/g, (digit) => String("٠١٢٣٤٥٦٧٨٩".indexOf(digit)));
  const phone = toLatinDigits(config.phone).replace(/[^0-9+]/g, "");
  const hasPhone = Boolean(phone);

  document.querySelectorAll("[data-phone-link]").forEach((link) => {
    if (!hasPhone) {
      link.hidden = true;
      return;
    }
    link.href = "tel:" + phone;
    link.hidden = false;
    if (link.dataset.phoneLabel === "true") {
      link.textContent = (config.phone || phone) + "  ↗";
    }
    link.setAttribute("aria-label", "تماس تلفنی با سمساری طلایی");
  });

  document.querySelectorAll("[data-phone-missing]").forEach((node) => {
    node.hidden = hasPhone;
  });

  document.querySelectorAll("[data-phone-display]").forEach((node) => {
    node.textContent = hasPhone ? (config.phone || phone) : "شماره تماس در انتظار ثبت";
  });

  document.querySelectorAll("[data-business-name]").forEach((node) => {
    node.textContent = config.businessName || "سمساری طلایی";
  });

  const yearNode = document.getElementById("current-year");
  if (yearNode) {
    yearNode.textContent = new Intl.DateTimeFormat("fa-IR", { year: "numeric" }).format(new Date());
  }

  const navToggle = document.querySelector(".nav-toggle");
  const nav = document.getElementById("primary-nav");
  if (navToggle && nav) {
    navToggle.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
      navToggle.setAttribute("aria-label", isOpen ? "بستن منو" : "باز کردن منو");
    });
    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        nav.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Progressive reveal: content remains visible if IntersectionObserver is unavailable.
  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });
    revealItems.forEach((item) => revealObserver.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  }


  // Motion layer: reading progress and a restrained pointer light on desktop.
  const progress = document.createElement("div");
  progress.className = "sg-scroll-progress";
  progress.setAttribute("aria-hidden", "true");
  progress.innerHTML = "<span></span>";
  document.body.appendChild(progress);
  const progressBar = progress.firstElementChild;
  let progressTick = false;
  const updateProgress = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    progressBar.style.width = (max > 0 ? Math.max(0, Math.min(1, window.scrollY / max)) * 100 : 0) + "%";
    progressTick = false;
  };
  window.addEventListener("scroll", () => {
    if (!progressTick) { window.requestAnimationFrame(updateProgress); progressTick = true; }
  }, { passive: true });
  updateProgress();
  if (window.matchMedia("(pointer:fine)").matches && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const glow = document.createElement("div");
    glow.className = "sg-cursor-glow";
    glow.setAttribute("aria-hidden", "true");
    document.body.appendChild(glow);
    document.body.classList.add("sg-has-pointer");
    let frame = 0;
    window.addEventListener("pointermove", (event) => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        glow.style.left = event.clientX + "px";
        glow.style.top = event.clientY + "px";
        frame = 0;
      });
    }, { passive: true });
  }
  document.querySelectorAll(".ed-button, .ed-header__call, .ed-mobile-call a").forEach((button) => {
    button.addEventListener("pointerdown", (event) => {
      if (event.pointerType === "mouse") return;
      button.animate([{transform:"scale(1)"},{transform:"scale(.975)"},{transform:"scale(1)"}],{duration:260,easing:"ease-out"});
    }, { passive: true });
  });

})();