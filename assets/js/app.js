(() => {
  "use strict";

  const config = window.SEMSARIGOLD_CONFIG || {};
  const digits = (value) => String(value || "")
    .replace(/[۰-۹]/g, (digit) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(digit)))
    .replace(/[٠-٩]/g, (digit) => String("٠١٢٣٤٥٦٧٨٩".indexOf(digit)));

  const cleanPhone = (value) => digits(value).replace(/[^0-9+]/g, "");
  const cleanWhatsApp = (value) => digits(value).replace(/\D/g, "");
  const phone = cleanPhone(config.phone);
  const whatsapp = cleanWhatsApp(config.whatsapp);

  document.querySelectorAll("[data-phone-link]").forEach((link) => {
    if (!phone) return;
    link.href = "tel:" + phone;
    link.hidden = false;
    if (link.dataset.phoneLabel === "true") link.textContent = config.phone;
  });

  document.querySelectorAll("[data-whatsapp-link]").forEach((link) => {
    if (!whatsapp) return;
    link.href = "https://wa.me/" + whatsapp;
    link.hidden = false;
  });

  document.querySelectorAll("[data-contact-placeholder]").forEach((node) => {
    const hasContact = Boolean(phone || whatsapp || config.email);
    if (hasContact) {
      node.hidden = true;
      return;
    }
    node.textContent = "راه‌های تماس مجموعه پس از تکمیل تنظیمات نمایش داده می‌شود.";
  });

  document.querySelectorAll("[data-business-name]").forEach((node) => {
    node.textContent = config.businessName || "سمساری طلایی";
  });

  const setText = (id, value, fallback) => {
    const node = document.getElementById(id);
    if (node) node.textContent = value || fallback;
  };
  setText("contact-phone-text", config.phone, "شماره تماس پس از تکمیل تنظیمات نمایش داده می‌شود.");
  setText("contact-whatsapp-text", config.whatsapp, "شماره واتساپ پس از تکمیل تنظیمات فعال می‌شود.");
  setText("contact-area-text", [config.city, config.serviceArea].filter(Boolean).join("، "), "شهر و محدوده فعالیت مجموعه باید ثبت شود.");

  const setText = (id, value, fallback) => {
    const node = document.getElementById(id);
    if (node) node.textContent = value || fallback;
  };
  setText("contact-phone-text", config.phone, "شماره تماس پس از تکمیل تنظیمات نمایش داده می‌شود.");
  setText("contact-whatsapp-text", config.whatsapp, "شماره واتساپ پس از تکمیل تنظیمات فعال می‌شود.");
  setText("contact-area-text", [config.city, config.serviceArea].filter(Boolean).join("، "), "شهر و محدوده فعالیت مجموعه باید ثبت شود.");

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

  const form = document.getElementById("lead-form");
  const status = document.getElementById("form-status");
  if (form && status) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      status.classList.remove("is-error", "is-success");

      if (!whatsapp) {
        status.textContent = "ارسال هنوز فعال نشده است. شماره واتساپ مجموعه باید در فایل assets/js/config.js ثبت شود؛ فرم در حال حاضر اطلاعات را به سرور ارسال یا ذخیره نمی‌کند.";
        status.classList.add("is-error");
        return;
      }

      const data = new FormData(form);
      const fields = [
        "سلام، برای فروش وسیله‌ام درخواست بررسی دارم.",
        "نام: " + String(data.get("name") || "").trim(),
        "شماره تماس: " + String(data.get("phone") || "").trim(),
        "کالای موردنظر: " + String(data.get("item") || "").trim(),
        "شهر / محدوده: " + (String(data.get("area") || "").trim() || "اعلام نشده"),
        "وضعیت کالا: " + String(data.get("condition") || "").trim(),
        "توضیحات: " + (String(data.get("details") || "").trim() || "ندارد"),
        "",
        "لطفاً برای بررسی اولیه راهنمایی بفرمایید. در صورت نیاز عکس‌ها را در همین گفتگو ارسال می‌کنم."
      ];
      const url = "https://wa.me/" + whatsapp + "?text=" + encodeURIComponent(fields.join("\n"));
      const opened = window.open(url, "_blank");
      if (opened) {
        opened.opener = null;
      } else {
        window.location.href = url;
      }

      status.textContent = "پیام درخواست آماده شد. بعد از باز شدن واتساپ، پیام را ارسال کنید و عکس‌های وسیله را هم پیوست کنید.";
      status.classList.add("is-success");
    });
  }
})();
