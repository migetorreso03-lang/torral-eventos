(() => {
  "use strict";

  const PHONE_RAW = "525639255622";
  const PHONE_DISPLAY = "56 3925 5622";

  const SERVICES = [
    {
      id: "taquizas",
      title: "Taquizas",
      category: "salados",
      categoryLabel: "Salados",
      image: "images/service-taquizas.jpg",
      fullImage: "images/service-taquizas.jpg",
      alt: "Estación de taquizas gourmet en chafers dorados con salsas artesanales",
      shortDesc: "Guisos tradicionales y opciones gourmet servidos en chafers de latón, con tortillas calientes y barra de salsas.",
      longDesc: "Llevamos el sabor más querido de México con una presentación elegante y cálida. Cada guiso se mantiene a temperatura ideal en chafers metálicos acompañados de salsas caseras y guarniciones frescas.",
      highlights: [
        "Variedad de guisos tradicionales y especiales a elegir",
        "Arroz, frijoles, tortillas calientes y barra de salsas artesanales",
        "Guarniciones frescas: cilantro, limones, rábanos y cebolla",
        "Montaje en chafers elegantes con opción de personal de servicio"
      ]
    },
    {
      id: "mesa-postres",
      title: "Mesa de Postres",
      category: "dulces",
      categoryLabel: "Dulces y Bebidas",
      image: "images/service-postres.jpg",
      fullImage: "images/service-postres.jpg",
      alt: "Mesa de postres elegante con macarons y tartaletas",
      shortDesc: "Repostería fina en bases de latón y mármol: macarons, tartaletas de frutos rojos, choux y ganache.",
      longDesc: "Una mesa dulce de estética editorial pensada para enamorar a la vista y al paladar. Equilibramos sabores, texturas y alturas con vajilla y arreglos acordes a tu evento.",
      highlights: [
        "Macarons, tartaletas de frutos rojos, chocolate ganache y profiteroles",
        "Bases multinivel en latón, mármol y cerámica artesanal",
        "Montaje armónico pensado para integrarse con tu evento",
        "Porciones individuales listas para disfrutar fácilmente"
      ]
    },
    {
      id: "mesa-dulces",
      title: "Mesa de Dulces",
      category: "dulces",
      categoryLabel: "Dulces y Bebidas",
      image: "images/service-dulces.jpg",
      fullImage: "images/service-dulces.jpg",
      alt: "Mesa de dulces artesanales con frascos de cristal",
      shortDesc: "Vitroleros de cristal y bandejas artesanales con chocolates, almendras confitadas y dulces selectos.",
      longDesc: "Desde dulces típicos mexicanos hasta confitería fina y chocolates, curamos la selección de acuerdo a la paleta cromática y el estilo de tu celebración.",
      highlights: [
        "Chocolates, trufas, frutos confitados y dulces mexicanos gourmet",
        "Presentación en frascos de cristal, cuencos de latón y cerámica",
        "Curaduría de color y estética acorde al tema de tu fiesta",
        "Bolsitas o empaques para que tus invitados lleven un recuerdo"
      ]
    },
    {
      id: "barra-snacks",
      title: "Barra de Snacks",
      category: "salados",
      categoryLabel: "Salados",
      image: "images/service-snacks.jpg",
      fullImage: "images/service-snacks.jpg",
      alt: "Barra de snacks con papas artesanales, elotes y botanas frescas",
      shortDesc: "Estación interactiva con papas artesanales, verduras frescas, elotes, frutos secos, chamoy y toppings.",
      longDesc: "El punto favorito para recibir a tus invitados o encender la tarde. Cada asistente prepara su combinación favorita en conos individuales con opciones frescas, saladas y enchiladas.",
      highlights: [
        "Papas kettle, jícama, pepino, elotes y mix de semillas y nueces",
        "Salsas, chamoy, limón, chile en polvo y aderezos preparados",
        "Presentación limpia en bowls de madera, cerámica y conos kraft",
        "Perfecta para recepciones al aire libre, tornabodas y posadas"
      ]
    },
    {
      id: "barra-bebidas",
      title: "Barra de Bebidas",
      category: "dulces",
      categoryLabel: "Dulces y Bebidas",
      image: "images/service-bebidas.jpg",
      fullImage: "images/service-bebidas-full.jpg",
      alt: "Coctelería de autor servida en cristalería fina sobre charola dorada",
      shortDesc: "Coctelería de autor y mocktails preparados al momento con cristalería fina y guarniciones frescas.",
      longDesc: "Refrescamos tu celebración con una carta equilibrada de cocteles clásicos, bebidas de autor y opciones sin alcohol, siempre con presentación de primera.",
      highlights: [
        "Coctelería clásica, de temporada y opciones sin alcohol (mocktails)",
        "Cítricos deshidratados, hierbas aromáticas y mezcladores premium",
        "Cristalería, hielos y montaje de barra elegante",
        "Opción de atención con bartenders durante todo el evento"
      ]
    },
    {
      id: "charcuteria",
      title: "Charcutería",
      category: "salados",
      categoryLabel: "Salados",
      image: "images/service-charcuteria.jpg",
      fullImage: "images/service-charcuteria-full.jpg",
      alt: "Tabla de charcutería abundante con carnes frías, quesos e higos",
      shortDesc: "Tablas abundantes de quesos selectos, carnes frías, higos frescos, uvas, frutos secos y pan artesanal.",
      longDesc: "Ideal como bienvenida, maridaje para vinos y cocteles o centro de mesa gastronómico. Combinamos texturas, maduraciones y contrastes dulces y salados con una presentación exuberante.",
      highlights: [
        "Selección de quesos suaves, maduros y semiduros",
        "Carnes frías finas en abanico y rosetones artesanales",
        "Higos frescos, uvas, miel, aceitunas, nueces y galletas gourmet",
        "Disponible en tablas individuales o formato mesa grazing"
      ]
    }
  ];

  const selectedServices = new Set();
  let activeFilter = "todos";
  let currentModalServiceId = null;

  // DOM refs
  const header = document.getElementById("site-header");
  const floatingWa = document.getElementById("floating-wa");
  const servicesGrid = document.getElementById("services-grid");
  const serviceChips = document.getElementById("service-chips");
  const headerQuoteCount = document.getElementById("header-quote-count");
  const menuToggle = document.getElementById("menu-toggle");
  const mobileNav = document.getElementById("mobile-nav");
  const mobileNavClose = document.getElementById("mobile-nav-close");

  // Form refs
  const eventTypeEl = document.getElementById("event-type");
  const eventDateEl = document.getElementById("event-date");
  const guestSliderEl = document.getElementById("guest-slider");
  const guestOutputEl = document.getElementById("guest-output");
  const clientNameEl = document.getElementById("client-name");
  const eventLocationEl = document.getElementById("event-location");
  const eventNotesEl = document.getElementById("event-notes");
  const sendWaBtn = document.getElementById("send-whatsapp-btn");
  const copyQuoteBtn = document.getElementById("copy-quote-btn");

  // Summary refs
  const sumType = document.getElementById("sum-type");
  const sumGuests = document.getElementById("sum-guests");
  const sumDate = document.getElementById("sum-date");
  const sumServices = document.getElementById("sum-services");
  const sumLocation = document.getElementById("sum-location");

  // Modal & lightbox refs
  const serviceModal = document.getElementById("service-modal");
  const modalClose = document.getElementById("modal-close");
  const modalImg = document.getElementById("modal-image");
  const modalCat = document.getElementById("modal-cat");
  const modalTitle = document.getElementById("modal-title");
  const modalDesc = document.getElementById("modal-desc");
  const modalList = document.getElementById("modal-list");
  const modalToggleBtn = document.getElementById("modal-toggle-btn");

  const galleryLightbox = document.getElementById("gallery-lightbox");
  const lightboxClose = document.getElementById("lightbox-close");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");

  const toastEl = document.getElementById("toast");
  let toastTimer = null;

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("is-show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("is-show"), 2600);
  }

  // Year
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // Header scroll state & floating WhatsApp visibility
  function handleScroll() {
    const y = window.scrollY;
    header.classList.toggle("is-scrolled", y > 40);
    floatingWa.classList.toggle("is-visible", y > 360);
  }
  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();

  // Mobile nav
  function setMobileNav(open) {
    mobileNav.classList.toggle("is-open", open);
    mobileNav.setAttribute("aria-hidden", String(!open));
    menuToggle.setAttribute("aria-expanded", String(open));
    document.body.style.overflow = open ? "hidden" : "";
  }
  menuToggle.addEventListener("click", () => setMobileNav(true));
  mobileNavClose.addEventListener("click", () => setMobileNav(false));
  mobileNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setMobileNav(false));
  });

  // Render service cards
  function renderServices() {
    servicesGrid.innerHTML = SERVICES.map((s) => {
      const isSelected = selectedServices.has(s.id);
      const hidden = activeFilter !== "todos" && s.category !== activeFilter;
      return `
        <article class="service-card${isSelected ? " is-selected" : ""}${hidden ? " is-hidden" : ""}" data-id="${s.id}" data-category="${s.category}">
          <div class="service-media" data-action="detail" data-id="${s.id}" role="button" tabindex="0" aria-label="Ver detalles de ${s.title}">
            <img src="${s.image}" alt="${s.alt}" loading="lazy" />
          </div>
          <div class="service-body">
            <span class="service-cat">${s.categoryLabel}</span>
            <h3 class="service-title" data-action="detail" data-id="${s.id}">${s.title}</h3>
            <p class="service-desc">${s.shortDesc}</p>
            <div class="service-actions">
              <button type="button" class="service-more" data-action="detail" data-id="${s.id}">Ver más</button>
              <button type="button" class="service-toggle" data-action="toggle" data-id="${s.id}" aria-pressed="${isSelected}">
                ${isSelected
                  ? `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg><span>Agregado</span>`
                  : `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg><span>Cotizar</span>`
                }
              </button>
            </div>
          </div>
        </article>
      `;
    }).join("");
  }

  // Render quote builder chips
  function renderChips() {
    serviceChips.innerHTML = SERVICES.map((s) => {
      const active = selectedServices.has(s.id);
      return `
        <button type="button" class="service-chip${active ? " is-active" : ""}" data-id="${s.id}" aria-pressed="${active}">
          ${active ? "✓ " : "+ "}${s.title}
        </button>
      `;
    }).join("");
  }

  function formatDateEs(value) {
    if (!value) return "Por confirmar";
    const [y, m, d] = value.split("-").map(Number);
    if (!y || !m || !d) return "Por confirmar";
    const date = new Date(y, m - 1, d);
    return date.toLocaleDateString("es-MX", { day: "numeric", month: "long", year: "numeric" });
  }

  function updateSummary() {
    const names = SERVICES.filter((s) => selectedServices.has(s.id)).map((s) => s.title);
    const count = names.length;

    headerQuoteCount.textContent = String(count);
    headerQuoteCount.hidden = count === 0;

    sumType.textContent = eventTypeEl.value;
    sumGuests.textContent = `${guestSliderEl.value} personas`;
    guestOutputEl.textContent = `${guestSliderEl.value} pax`;
    sumDate.textContent = formatDateEs(eventDateEl.value);
    sumServices.textContent = count > 0 ? names.join(", ") : "Por definir";
    sumLocation.textContent = eventLocationEl.value.trim() || "CDMX y Estado de México";
  }

  function toggleService(id) {
    const svc = SERVICES.find((s) => s.id === id);
    if (!svc) return;
    if (selectedServices.has(id)) {
      selectedServices.delete(id);
      showToast(`${svc.title} se quitó de tu cotización`);
    } else {
      selectedServices.add(id);
      showToast(`${svc.title} agregado a tu cotización`);
    }
    renderServices();
    renderChips();
    updateSummary();
    if (currentModalServiceId === id) {
      updateModalToggleBtn(id);
    }
  }

  // Filter tabs
  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeFilter = btn.dataset.filter;
      document.querySelectorAll(".filter-btn").forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });
      renderServices();
    });
  });

  // Service grid delegation
  servicesGrid.addEventListener("click", (e) => {
    const target = e.target.closest("[data-action]");
    if (!target) return;
    const { action, id } = target.dataset;
    if (action === "toggle") toggleService(id);
    if (action === "detail") openServiceModal(id);
  });

  servicesGrid.addEventListener("keydown", (e) => {
    if (e.key !== "Enter" && e.key !== " ") return;
    const target = e.target.closest("[data-action='detail']");
    if (!target) return;
    e.preventDefault();
    openServiceModal(target.dataset.id);
  });

  // Service chips delegation
  serviceChips.addEventListener("click", (e) => {
    const btn = e.target.closest(".service-chip");
    if (!btn) return;
    toggleService(btn.dataset.id);
  });

  // Service detail modal
  function updateModalToggleBtn(id) {
    const active = selectedServices.has(id);
    modalToggleBtn.textContent = active ? "✓ Quitar de mi cotización" : "+ Agregar a mi cotización";
    modalToggleBtn.classList.toggle("btn-dark", active);
    modalToggleBtn.classList.toggle("btn-primary", !active);
  }

  function openServiceModal(id) {
    const svc = SERVICES.find((s) => s.id === id);
    if (!svc) return;
    currentModalServiceId = id;
    modalImg.src = svc.fullImage;
    modalImg.alt = svc.alt;
    modalCat.textContent = svc.categoryLabel;
    modalTitle.textContent = svc.title;
    modalDesc.textContent = svc.longDesc;
    modalList.innerHTML = svc.highlights.map((h) => `<li>${h}</li>`).join("");
    updateModalToggleBtn(id);
    serviceModal.classList.add("is-open");
    serviceModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    modalClose.focus();
  }

  function closeServiceModal() {
    serviceModal.classList.remove("is-open");
    serviceModal.setAttribute("aria-hidden", "true");
    currentModalServiceId = null;
    if (!galleryLightbox.classList.contains("is-open")) {
      document.body.style.overflow = "";
    }
  }

  modalClose.addEventListener("click", closeServiceModal);
  serviceModal.addEventListener("click", (e) => {
    if (e.target === serviceModal) closeServiceModal();
  });
  modalToggleBtn.addEventListener("click", () => {
    if (currentModalServiceId) toggleService(currentModalServiceId);
  });

  // Gallery lightbox
  function openLightbox(src, caption) {
    lightboxImg.src = src;
    lightboxImg.alt = caption;
    lightboxCaption.textContent = caption;
    galleryLightbox.classList.add("is-open");
    galleryLightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    lightboxClose.focus();
  }

  function closeLightbox() {
    galleryLightbox.classList.remove("is-open");
    galleryLightbox.setAttribute("aria-hidden", "true");
    if (!serviceModal.classList.contains("is-open")) {
      document.body.style.overflow = "";
    }
  }

  document.querySelectorAll(".gallery-item").forEach((item) => {
    item.addEventListener("click", () => openLightbox(item.dataset.img, item.dataset.caption));
    item.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openLightbox(item.dataset.img, item.dataset.caption);
      }
    });
  });
  lightboxClose.addEventListener("click", closeLightbox);
  galleryLightbox.addEventListener("click", (e) => {
    if (e.target === galleryLightbox) closeLightbox();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (serviceModal.classList.contains("is-open")) closeServiceModal();
      if (galleryLightbox.classList.contains("is-open")) closeLightbox();
      if (mobileNav.classList.contains("is-open")) setMobileNav(false);
    }
  });

  // Form bindings
  [eventTypeEl, eventDateEl, guestSliderEl, clientNameEl, eventLocationEl, eventNotesEl].forEach((el) => {
    el.addEventListener("input", updateSummary);
    el.addEventListener("change", updateSummary);
  });

  function buildWhatsAppMessage() {
    const names = SERVICES.filter((s) => selectedServices.has(s.id)).map((s) => s.title);
    const client = clientNameEl.value.trim();
    const location = eventLocationEl.value.trim();
    const notes = eventNotesEl.value.trim();
    const dateStr = formatDateEs(eventDateEl.value);

    const lines = [
      `Hola Torral Eventos y Catering${client ? `, soy ${client}` : ""}. Me gustaría solicitar una cotización:`,
      "",
      `• Tipo de evento: ${eventTypeEl.value}`,
      `• Invitados aprox.: ${guestSliderEl.value} personas`,
      `• Fecha tentativa: ${dateStr}`,
      `• Servicios de interés: ${names.length ? names.join(", ") : "Asesoría y paquete integral"}`
    ];
    if (location) lines.push(`• Zona / ubicación: ${location}`);
    if (notes) lines.push(`• Notas adicionales: ${notes}`);
    lines.push("", `¡Quedo al pendiente! (${PHONE_DISPLAY})`);
    return lines.join("\n");
  }

  sendWaBtn.addEventListener("click", () => {
    const message = buildWhatsAppMessage();
    const url = `https://wa.me/${PHONE_RAW}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank", "noopener");
  });

  copyQuoteBtn.addEventListener("click", async () => {
    const message = buildWhatsAppMessage();
    try {
      await navigator.clipboard.writeText(message);
      showToast("Mensaje copiado. Listo para pegar en WhatsApp.");
    } catch {
      const temp = document.createElement("textarea");
      temp.value = message;
      document.body.appendChild(temp);
      temp.select();
      document.execCommand("copy");
      document.body.removeChild(temp);
      showToast("Mensaje copiado.");
    }
  });

  // Scroll reveal observer
  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );
    revealItems.forEach((el) => observer.observe(el));
  } else {
    revealItems.forEach((el) => el.classList.add("is-visible"));
  }

  // Init
  renderServices();
  renderChips();
  updateSummary();
})();
