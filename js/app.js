/* =========================================================
   Dar Zine — Interactions, i18n (FR / AR / EN) & WhatsApp
   ========================================================= */
(function () {
  "use strict";

  const { config, translations, products } = window.DAR_ZINE;
  const STORAGE_KEY = "dar_zine_lang";
  const CATEGORY_ORDER = ["all", "ceramics", "rugs", "lighting", "leather", "wood-zellige"];

  const WA_ICON_SVG =
    '<svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true">' +
    '<path fill="currentColor" d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.49 0 .15 5.34.15 11.91c0 2.1.55 4.15 1.59 5.95L0 24l6.33-1.66a11.88 11.88 0 0 0 5.73 1.46h.01c6.57 0 11.91-5.34 11.91-11.91 0-3.18-1.24-6.17-3.46-8.41Zm-8.46 18.3h-.01a9.87 9.87 0 0 1-5.04-1.38l-.36-.21-3.76.99 1-3.66-.24-.38a9.86 9.86 0 0 1-1.51-5.23c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.13 1.03 6.99 2.9a9.82 9.82 0 0 1 2.9 6.99c0 5.46-4.44 9.87-9.87 9.87Zm5.42-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.08-.3-.15-1.26-.46-2.39-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.08-.79.37-.27.3-1.04 1.01-1.04 2.47s1.06 2.87 1.21 3.07c.15.2 2.09 3.19 5.06 4.47.71.3 1.26.49 1.69.62.71.23 1.35.2 1.86.12.57-.08 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35Z"/>' +
    "</svg>";

  const state = {
    lang: resolveInitialLang(),
    category: "all",
    activeProductId: null,
    lastFocusedEl: null
  };

  // Elements
  const header = document.getElementById("site-header");
  const filterBar = document.getElementById("filter-bar");
  const productGrid = document.getElementById("product-grid");
  const menuToggle = document.getElementById("menu-toggle");
  const drawer = document.getElementById("mobile-drawer");
  const drawerBackdrop = document.getElementById("drawer-backdrop");
  const drawerClose = document.getElementById("drawer-close");
  const modalBackdrop = document.getElementById("modal-backdrop");
  const modalDialog = document.getElementById("product-modal");
  const modalClose = document.getElementById("modal-close");
  const contactForm = document.getElementById("contact-form");
  const formFeedback = document.getElementById("form-feedback");

  function resolveInitialLang() {
    const params = new URLSearchParams(window.location.search);
    const fromQuery = params.get("lang");
    if (fromQuery && config.supportedLangs.includes(fromQuery)) {
      return fromQuery;
    }
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved && config.supportedLangs.includes(saved)) {
        return saved;
      }
    } catch (_) {
      // Ignore storage access errors in restricted contexts
    }
    return config.defaultLang;
  }

  function saveLang(lang) {
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch (_) {
      // Ignore storage errors
    }
  }

  function t(path, lang) {
    const dict = translations[lang || state.lang] || translations.fr;
    return path.split(".").reduce(function (acc, key) {
      return acc && acc[key] !== undefined ? acc[key] : "";
    }, dict);
  }

  function formatTemplate(str, vars) {
    return Object.keys(vars).reduce(function (out, key) {
      return out.replace(new RegExp("\\{" + key + "\\}", "g"), vars[key]);
    }, str);
  }

  function buildWhatsAppUrl(message) {
    const num = String(config.whatsappNumber).replace(/[^\d]/g, "");
    return "https://wa.me/" + num + "?text=" + encodeURIComponent(message);
  }

  function formatPrice(amountMAD) {
    if (!config.showPrices || !amountMAD) {
      return t("collections.priceOnRequest");
    }
    const raw = String(Math.round(Number(amountMAD)));
    const sep = state.lang === "en" ? "," : " ";
    const formatted = raw.replace(/\B(?=(\d{3})+(?!\d))/g, sep);
    return formatted + " " + t("collections.currency");
  }

  function applyConfigLinks() {
    const phoneEl = document.getElementById("contact-phone");
    const emailEl = document.getElementById("contact-email");
    const mapsEl = document.getElementById("link-maps");
    const igEl = document.getElementById("link-instagram");
    const ttEl = document.getElementById("link-tiktok");

    if (phoneEl) phoneEl.textContent = config.displayPhone;
    if (emailEl) {
      emailEl.textContent = config.email;
      emailEl.href = "mailto:" + config.email;
    }
    if (mapsEl) mapsEl.href = config.mapsUrl;
    if (igEl) igEl.href = config.instagramUrl;
    if (ttEl) ttEl.href = config.tiktokUrl;
  }

  function applyWhatsAppStaticLinks() {
    const generalUrl = buildWhatsAppUrl(t("whatsapp.general"));
    const bespokeUrl = buildWhatsAppUrl(t("whatsapp.bespoke"));

    document.querySelectorAll("[data-wa-general]").forEach(function (el) {
      el.href = generalUrl;
    });
    document.querySelectorAll("[data-wa-bespoke]").forEach(function (el) {
      el.href = bespokeUrl;
    });
  }

  function setLanguage(lang) {
    if (!config.supportedLangs.includes(lang)) return;
    state.lang = lang;
    saveLang(lang);

    const isRtl = lang === "ar";
    document.documentElement.lang = lang;
    document.documentElement.dir = isRtl ? "rtl" : "ltr";

    document.title = t("meta.title");
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", t("meta.description"));

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      const value = t(el.getAttribute("data-i18n"));
      if (value) el.textContent = value;
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {
      const value = t(el.getAttribute("data-i18n-placeholder"));
      if (value) el.setAttribute("placeholder", value);
    });

    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      const value = t(el.getAttribute("data-i18n-aria"));
      if (value) el.setAttribute("aria-label", value);
    });

    document.querySelectorAll("[data-i18n-alt]").forEach(function (el) {
      const value = t(el.getAttribute("data-i18n-alt"));
      if (value) el.setAttribute("alt", value);
    });

    document.querySelectorAll("[data-lang]").forEach(function (btn) {
      const active = btn.getAttribute("data-lang") === lang;
      btn.classList.toggle("is-active", active);
      if (btn.hasAttribute("aria-pressed")) {
        btn.setAttribute("aria-pressed", String(active));
      }
    });

    applyWhatsAppStaticLinks();
    renderFilters();
    renderProducts();

    if (state.activeProductId) {
      populateModal(state.activeProductId);
    }
    if (formFeedback && !formFeedback.hidden) {
      formFeedback.hidden = true;
    }
  }

  function renderFilters() {
    if (!filterBar) return;
    const existing = filterBar.querySelectorAll(".filter-btn");
    if (existing.length === CATEGORY_ORDER.length) {
      existing.forEach(function (btn) {
        const cat = btn.getAttribute("data-category");
        const active = state.category === cat;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-selected", String(active));
        btn.textContent = t("collections.categories." + cat);
      });
      return;
    }

    filterBar.innerHTML = "";
    CATEGORY_ORDER.forEach(function (cat) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "filter-btn" + (state.category === cat ? " is-active" : "");
      btn.setAttribute("data-category", cat);
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", String(state.category === cat));
      btn.textContent = t("collections.categories." + cat);
      btn.addEventListener("click", function () {
        if (state.category === cat) return;
        state.category = cat;
        renderFilters();
        renderProducts();
      });
      filterBar.appendChild(btn);
    });
  }

  function getProductWhatsAppUrl(product) {
    const copy = product[state.lang] || product.fr;
    const priceLabel = formatPrice(product.priceMAD);
    const msg = formatTemplate(t("whatsapp.product"), {
      name: copy.name,
      ref: product.ref,
      price: priceLabel
    });
    return buildWhatsAppUrl(msg);
  }

  function renderProducts() {
    if (!productGrid) return;
    productGrid.innerHTML = "";

    const list =
      state.category === "all"
        ? products
        : products.filter(function (item) {
            return item.category === state.category;
          });

    const fragment = document.createDocumentFragment();

    list.forEach(function (product, idx) {
      const copy = product[state.lang] || product.fr;
      const categoryLabel = t("collections.categories." + product.category);
      const priceLabel = formatPrice(product.priceMAD);

      const card = document.createElement("article");
      card.className = "product-card";
      card.style.animationDelay = Math.min(idx * 45, 220) + "ms";

      const mediaBtn = document.createElement("button");
      mediaBtn.type = "button";
      mediaBtn.className = "product-media-btn";
      mediaBtn.setAttribute("aria-label", copy.name + " — " + t("collections.viewDetails"));
      mediaBtn.addEventListener("click", function () {
        openModal(product.id, mediaBtn);
      });

      const img = document.createElement("img");
      img.src = product.image;
      img.alt = copy.alt;
      img.loading = "lazy";
      mediaBtn.appendChild(img);

      const info = document.createElement("div");
      info.className = "product-info";

      const catEl = document.createElement("span");
      catEl.className = "product-category";
      catEl.textContent = categoryLabel;

      const topRow = document.createElement("div");
      topRow.className = "product-top-row";

      const title = document.createElement("h3");
      title.className = "product-title";
      const titleBtn = document.createElement("button");
      titleBtn.type = "button";
      titleBtn.textContent = copy.name;
      titleBtn.addEventListener("click", function () {
        openModal(product.id, titleBtn);
      });
      title.appendChild(titleBtn);

      const price = document.createElement("span");
      price.className = "product-price";
      price.textContent = priceLabel;

      topRow.appendChild(title);
      topRow.appendChild(price);

      const origin = document.createElement("p");
      origin.className = "product-origin";
      origin.textContent = copy.shortOrigin;

      const actions = document.createElement("div");
      actions.className = "product-actions";

      const detailBtn = document.createElement("button");
      detailBtn.type = "button";
      detailBtn.className = "card-detail-link";
      detailBtn.innerHTML = "";
      const detailLabel = document.createElement("span");
      detailLabel.textContent = t("collections.viewDetails");
      const arrow = document.createElement("span");
      arrow.className = "dir-arrow";
      arrow.setAttribute("aria-hidden", "true");
      arrow.textContent = "→";
      detailBtn.appendChild(detailLabel);
      detailBtn.appendChild(arrow);
      detailBtn.addEventListener("click", function () {
        openModal(product.id, detailBtn);
      });

      const waLink = document.createElement("a");
      waLink.className = "card-wa-link";
      waLink.href = getProductWhatsAppUrl(product);
      waLink.target = "_blank";
      waLink.rel = "noopener noreferrer";
      waLink.innerHTML = WA_ICON_SVG;
      const waText = document.createElement("span");
      waText.textContent = t("collections.orderBtn");
      waLink.appendChild(waText);

      actions.appendChild(detailBtn);
      actions.appendChild(waLink);

      info.appendChild(catEl);
      info.appendChild(topRow);
      info.appendChild(origin);
      info.appendChild(actions);

      card.appendChild(mediaBtn);
      card.appendChild(info);
      fragment.appendChild(card);
    });

    productGrid.appendChild(fragment);
  }

  /* Product Modal */
  function populateModal(productId) {
    const product = products.find(function (p) {
      return p.id === productId;
    });
    if (!product) return;

    const copy = product[state.lang] || product.fr;
    const modalImg = document.getElementById("modal-image");
    modalImg.src = product.image;
    modalImg.alt = copy.alt;

    document.getElementById("modal-category").textContent = t(
      "collections.categories." + product.category
    );
    document.getElementById("modal-ref").textContent = product.ref;
    document.getElementById("modal-title").textContent = copy.name;
    document.getElementById("modal-price").textContent = formatPrice(product.priceMAD);
    document.getElementById("modal-desc").textContent = copy.description;

    const specsEl = document.getElementById("modal-specs");
    specsEl.innerHTML = "";

    const rows = [
      ["modal.origin", copy.origin],
      ["modal.material", copy.material],
      ["modal.dimensions", copy.dimensions],
      ["modal.leadTime", copy.leadTime],
      ["modal.care", copy.care]
    ];

    rows.forEach(function (pair) {
      const wrap = document.createElement("div");
      wrap.className = "modal-spec-row";
      const dt = document.createElement("dt");
      dt.textContent = t(pair[0]);
      const dd = document.createElement("dd");
      dd.textContent = pair[1];
      wrap.appendChild(dt);
      wrap.appendChild(dd);
      specsEl.appendChild(wrap);
    });

    document.getElementById("modal-wa-btn").href = getProductWhatsAppUrl(product);
  }

  function openModal(productId, triggerEl) {
    state.activeProductId = productId;
    state.lastFocusedEl = triggerEl || document.activeElement;
    populateModal(productId);
    modalBackdrop.hidden = false;
    document.body.classList.add("no-scroll");
    modalClose.focus();
  }

  function closeModal() {
    if (modalBackdrop.hidden) return;
    modalBackdrop.hidden = true;
    state.activeProductId = null;
    if (!drawer.classList.contains("is-open")) {
      document.body.classList.remove("no-scroll");
    }
    if (state.lastFocusedEl && typeof state.lastFocusedEl.focus === "function") {
      state.lastFocusedEl.focus();
    }
  }

  /* Mobile Drawer */
  function openDrawer() {
    drawer.inert = false;
    drawer.classList.add("is-open");
    drawer.setAttribute("aria-hidden", "false");
    drawerBackdrop.hidden = false;
    menuToggle.setAttribute("aria-expanded", "true");
    menuToggle.setAttribute("aria-label", t("a11y.closeMenu"));
    document.body.classList.add("no-scroll");
    drawerClose.focus();
  }

  function closeDrawer(restoreFocus) {
    if (!drawer.classList.contains("is-open")) return;
    if (restoreFocus !== false && drawer.contains(document.activeElement)) {
      menuToggle.focus();
    }
    drawer.classList.remove("is-open");
    drawer.setAttribute("aria-hidden", "true");
    drawer.inert = true;
    drawerBackdrop.hidden = true;
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", t("a11y.openMenu"));
    if (modalBackdrop.hidden) {
      document.body.classList.remove("no-scroll");
    }
  }

  /* Header Scroll State */
  function updateHeaderScroll() {
    const scrolled = window.scrollY > 40;
    header.classList.toggle("is-scrolled", scrolled);
    header.classList.toggle("is-over-hero", !scrolled);
  }

  /* Contact Form -> WhatsApp */
  function handleContactSubmit(event) {
    event.preventDefault();
    const name = document.getElementById("field-name").value.trim();
    const contact = document.getElementById("field-contact").value.trim();
    const subjectSelect = document.getElementById("field-subject");
    const subjectText = subjectSelect.options[subjectSelect.selectedIndex].textContent.trim();
    const message = document.getElementById("field-message").value.trim();

    if (!name || !contact || !message) {
      formFeedback.className = "form-feedback is-error";
      formFeedback.textContent = t("form.errorRequired");
      formFeedback.hidden = false;
      return;
    }

    const composed = formatTemplate(t("whatsapp.contactTemplate"), {
      name: name,
      contact: contact,
      subject: subjectText,
      message: message
    });
    const url = buildWhatsAppUrl(composed);

    formFeedback.className = "form-feedback is-success";
    formFeedback.textContent = t("form.successPrefix") + " ";
    const link = document.createElement("a");
    link.href = url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = t("form.successLink");
    formFeedback.appendChild(link);
    formFeedback.hidden = false;

    window.open(url, "_blank", "noopener,noreferrer");
  }

  /* Scroll Reveal */
  function initReveals() {
    const nodes = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      nodes.forEach(function (n) {
        n.classList.add("is-visible");
      });
      return;
    }

    const observer = new IntersectionObserver(
      function (entries, obs) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.01, rootMargin: "0px 0px 40px 0px" }
    );

    nodes.forEach(function (node) {
      observer.observe(node);
    });
  }

  /* Events */
  function bindEvents() {
    document.querySelectorAll("[data-lang]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        setLanguage(btn.getAttribute("data-lang"));
      });
    });

    window.addEventListener("scroll", updateHeaderScroll, { passive: true });
    window.addEventListener("resize", function () {
      if (window.innerWidth > 980) closeDrawer(false);
    });

    menuToggle.addEventListener("click", openDrawer);
    drawerClose.addEventListener("click", closeDrawer);
    drawerBackdrop.addEventListener("click", closeDrawer);
    drawer.querySelectorAll(".drawer-link").forEach(function (link) {
      link.addEventListener("click", closeDrawer);
    });

    modalClose.addEventListener("click", closeModal);
    modalBackdrop.addEventListener("click", function (e) {
      if (e.target === modalBackdrop) closeModal();
    });
    modalDialog.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeModal();
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        closeModal();
        closeDrawer();
      }
    });

    contactForm.addEventListener("submit", handleContactSubmit);
  }

  /* Boot */
  applyConfigLinks();
  setLanguage(state.lang);
  updateHeaderScroll();
  bindEvents();
  initReveals();
})();
