document.addEventListener("DOMContentLoaded", () => {
  // --- UTILIDADES ---
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  const introSplash = $("#intro-splash");
  const introVideo = $("#intro-video");
  const skipBtn = $("#skip-intro-btn");
  const mainContent = $("#main-content");

  // Función para iniciar el sitio (ocultar intro, mostrar contenido)
  let siteStarted = false;
  function startSite() {
    if (siteStarted || !introSplash || !mainContent) return;
    siteStarted = true;

    // Oculta la intro con un fade-out
    introSplash.classList.add("hidden");

    // Muestra el contenido principal con un fade-in
    mainContent.style.visibility = "visible";
    mainContent.style.opacity = "1";

    // Elimina la intro del DOM después de la transición para mejorar el rendimiento
    introSplash.addEventListener(
      "transitionend",
      () => {
        introSplash.remove();
      },
      { once: true }
    );
  }

  // Inicia el sitio cuando el video termina
  introVideo?.addEventListener("ended", startSite);

  // Inicia el sitio si el usuario hace clic en el botón
  skipBtn?.addEventListener("click", startSite);

  // --- DECLARACIONES GLOBALES DE MODALES ---
  // CORRECCIÓN: Declaramos las variables de los modales aquí para que sean accesibles globalmente
  const spotifyModal = $("#spotifyModal");
  const eventMediaModal = $("#eventMediaModal");
  // La variable 'lightbox' no es necesaria globalmente si se maneja dentro de su sección.

  // --- NAVBAR ---
  const navbar = $("#navbar");
  const mobileBtn = $("#mobileBtn");
  const mobileMenu = $("#mobileMenu");

  const setNavBg = () => {
    navbar.className = `fixed top-0 inset-x-0 z-50 transition-all ${
      window.scrollY > 8
        ? "bg-[#0b0b10]/80 backdrop-blur border-b border-white/10"
        : ""
    }`;
  };
  setNavBg();
  window.addEventListener("scroll", setNavBg);
  mobileBtn.addEventListener("click", () => {
    const open = mobileMenu.classList.toggle("hidden");
    mobileBtn.setAttribute("aria-expanded", !open);
  });
  $$("#mobileMenu a").forEach((a) =>
    a.addEventListener("click", () => mobileMenu.classList.add("hidden"))
  );

  // --- SCROLLSPY ---
  const sections = ["about", "artists", "gallery", "events", "contact"];
  const sectionEls = sections.map((id) => $(`#${id}`));
  const navLinks = $$("#navLinks a");
  const navMap = new Map(
    sections.map((id) => [id, $(`.nav-link[href="#${id}"]`)])
  );
  const spy = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          navLinks.forEach((l) =>
            l.classList.remove("text-white", "opacity-100")
          );
          const link = navMap.get(id);
          if (link) link.classList.add("text-white", "opacity-100");
        }
      });
    },
    { rootMargin: "-40% 0px -55% 0px", threshold: 0.01 }
  );
  sectionEls.forEach((el) => {
    if (el) spy.observe(el);
  });

  // --- CONTADORES HERO ---
  const counterEls = $$("[data-counter]");
  const counterObs = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const target = parseFloat(el.dataset.counter);
          let start = null;
          const step = (timestamp) => {
            if (!start) start = timestamp;
            const progress = Math.min((timestamp - start) / 1500, 1);
            el.textContent = Math.floor(progress * target).toLocaleString(
              "es-ES"
            );
            if (progress < 1) window.requestAnimationFrame(step);
          };
          window.requestAnimationFrame(step);
          observer.unobserve(el);
        }
      });
    },
    { threshold: 0.4 }
  );
  counterEls.forEach((el) => counterObs.observe(el));

  // =======================================================
  // --- SECCIÓN CARRUSEL DE ARTISTAS ---
  // =======================================================
  const artistsContainer = $(".swiper-artists");
  if (artistsContainer) {
    const artists = [
      {
        name: "Pocho Alvarez",
        genre: "Folklore",
        img: "img/IMG-20250925-WA0025.jpg",
        spotifyEmbedUrl: "...",
      },
      {
        name: "El Maty Paredes",
        genre: "Folklore",
        img: "img/Imagen de WhatsApp 2025-08-26 a las 20.12.24_ce0e19b3.jpg",
        spotifyEmbedUrl: "...",
      },
      {
        name: "Aly Gamboa",
        genre: "Folklore",
        img: "img/WhatsApp Image 2025-10-06 at 22.32.58.jpeg",
        spotifyEmbedUrl: "...",
      },
      {
        name: "Ainoha Grande",
        genre: "Folklore",
        img: "img/IMG-20250925-WA0026.jpg",
        spotifyEmbedUrl: "...",
      },
      {
        name: "Jose Luis Folk",
        genre: "Folklore",
        img: "img/IMG-20250925-WA0028.jpg",
        spotifyEmbedUrl: "...",
      },
      {
        name: "Luciana Benitez",
        genre: "Folklore",
        img: "img/IMG-20250925-WA0034.jpg",
        spotifyEmbedUrl: "...",
      },
      {
        name: "La Folklorica",
        genre: "Folklore",
        img: "img/IMG-20250927-WA0007.jpg",
        spotifyEmbedUrl: "...",
      },
      {
        name: "Los Troperos de Salta",
        genre: "Folklore",
        img: "img/WhatsApp Image 2025-09-30 at 00.01.10.jpeg",
        spotifyEmbedUrl: "...",
      },
      {
        name: "Pura Sangre",
        genre: "Folklore",
        img: "img/WhatsApp Image 2025-09-29 at 23.31.22.jpeg",
        spotifyEmbedUrl: "...",
      },
    ];

    const spotifyEmbedContainer = $("#spotifyEmbedContainer");

    const openSpotifyModal = (artist) => {
      if (!spotifyModal || !spotifyEmbedContainer) return;
      spotifyEmbedContainer.innerHTML = `<iframe style="border-radius:12px" src="${artist.spotifyEmbedUrl}" width="100%" height="352" frameBorder="0" allowfullscreen="" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy"></iframe>`;
      spotifyModal.classList.remove("hidden");
      document.body.classList.add("modal-open");
    };

    const closeSpotifyModal = () => {
      if (!spotifyModal) return;
      spotifyModal.classList.add("hidden");
      spotifyEmbedContainer.innerHTML = "";
      if (eventMediaModal?.classList.contains("hidden")) {
        document.body.classList.remove("modal-open");
      }
    };

    $("#closeSpotifyModal")?.addEventListener("click", closeSpotifyModal);
    spotifyModal?.addEventListener("click", (e) => {
      if (e.target === spotifyModal) closeSpotifyModal();
    });

    const renderArtists = () => {
      const swiperWrapper = $(".swiper-artists .swiper-wrapper");
      if (!swiperWrapper) return;
      swiperWrapper.innerHTML = "";
      artists.forEach((artist, index) => {
        const slide = document.createElement("div");
        slide.className = "swiper-slide";
        slide.innerHTML = `<article class="group relative h-full w-full overflow-hidden rounded-2xl border border-white/10 bg-white/5 text-center shadow-xl"><img src="${artist.img}" alt="Foto de ${artist.name}" class="h-full w-full object-cover" /><div class="absolute inset-0 bg-gradient-to-t from-black/90 to-transparent p-6 flex flex-col justify-end"><h3 class="text-2xl font-bold">${artist.name}</h3><p class="text-sm text-purple-300 opacity-80">${artist.genre}</p><button data-artist-index="${index}" class="artist-play-btn mt-4 rounded-lg bg-white/10 px-4 py-2 text-xs font-semibold backdrop-blur-sm opacity-0 transition-all group-hover:opacity-100 group-hover:translate-y-0">Escuchar en Spotify</button></div></article>`;
        swiperWrapper.appendChild(slide);
      });
      $$(".artist-play-btn").forEach((btn) => {
        btn.addEventListener("click", (e) => {
          e.stopPropagation();
          const artistIndex = parseInt(btn.dataset.artistIndex);
          openSpotifyModal(artists[artistIndex]);
        });
      });
    };

    renderArtists();

    new Swiper(".swiper-artists", {
      loop: true,
      spaceBetween: 30,
      slidesPerView: 1,

      // --- OPCIÓN AÑADIDA ---
      autoplay: {
        delay: 3500, // Un poco más lento que la galería para variar
        disableOnInteraction: false,
        pauseOnMouseEnter: true,
      },
      // --- FIN DEL CAMBIO ---

      breakpoints: {
        640: { slidesPerView: 2 },
        1024: { slidesPerView: 3 },
      },
      pagination: {
        el: ".swiper-pagination-artists",
        clickable: true,
      },
      navigation: {
        nextEl: ".swiper-button-next-artists",
        prevEl: ".swiper-button-prev-artists",
      },
      keyboard: {
        enabled: true,
      },
    });
  }

  // =======================================================
  // --- SECCIÓN CARRUSEL DE GALERÍA ---
  // =======================================================
  const galleryContainer = $(".swiper-gallery");
  if (galleryContainer) {
    const galleryMedia = [
      { type: "image", src: "img/foto1.jpg" },
      { type: "image", src: "img/foto2.jpg" },
      { type: "video", src: "img/VID-20250924-WA0022.mp4" },
      { type: "image", src: "img/foto3.jpg" },
      { type: "image", src: "img/foto4.jpg" },
      { type: "video", src: "img/VID-20250924-WA0021.mp4" },
      { type: "image", src: "img/foto5.jpg" },
      { type: "image", src: "img/foto6.jpg" },
      { type: "video", src: "img/VID-20250924-WA0020.mp4" },
      { type: "image", src: "img/foto7.jpg" },
      { type: "image", src: "img/foto8.jpg" },
      { type: "video", src: "img/VID-20250924-WA0011.mp4" },
      { type: "image", src: "img/foto9.jpg" },
      { type: "image", src: "img/foto10.jpg" },
      { type: "video", src: "img/VID-20250924-WA0010.mp4" },
      { type: "image", src: "img/foto11.jpg" },
      { type: "image", src: "img/foto12.jpg" },
      { type: "image", src: "img/foto13.jpg" },
      { type: "image", src: "img/foto14.jpg" },
      { type: "image", src: "img/foto15.jpg" },
      { type: "image", src: "img/foto16.jpg" },
      { type: "image", src: "img/foto17.jpg" },
      { type: "image", src: "img/foto18.jpg" },
      { type: "image", src: "img/foto19.jpg" },
      { type: "image", src: "img/foto20.jpg" },
    ];

    const renderGalleryCarousel = () => {
      // CORRECCIÓN: Apuntar al wrapper específico de la galería
      const swiperWrapper = $(".swiper-gallery .swiper-wrapper");
      if (!swiperWrapper) return;
      swiperWrapper.innerHTML = "";
      galleryMedia.forEach((item) => {
        const slide = document.createElement("div");
        slide.className = "swiper-slide";
        if (item.type === "image") {
          slide.innerHTML = `<img src="${item.src}" class="w-full h-full object-cover" alt="Foto de la galería"/>`;
        } else if (item.type === "video") {
          slide.innerHTML = `<video class="w-full h-full object-cover" src="${item.src}" controls muted loop playsinline></video>`;
        }
        swiperWrapper.appendChild(slide);
      });
    };

    renderGalleryCarousel();

    new Swiper(".swiper-gallery", {
      initialSlide: 0,
      loop: true,
      centeredSlides: true,
      slidesPerView: 1,
      spaceBetween: 30,
      autoplay: {
        delay: 3000,
        disableOnInteraction: false,
        pauseOnMouseEnter: true,
      },
      breakpoints: { 640: { slidesPerView: 2 }, 1024: { slidesPerView: 3 } },
      pagination: { el: ".swiper-pagination", clickable: true },
      navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
      },
      keyboard: { enabled: true },
    });
  }

  // --- Lógica de la sección de Eventos...
  const eventSection = $("#events");
  if (eventSection) {
    const eventList = $("#eventList");
    const eventTabBtns = $$(".event-tab-btn");
    let activeEventTab = "proximos";
    const allEvents = [
      {
        artist: "Eventos",
        title: "Nuestro 2025",
        date: "2025-01-01",
        city: "Caseros, Buenos Aires",
        img: "img/IMG-20250927-WA0017.jpg",
        media: [
          {
            type: "image",
            src: "img/IMG-20250927-WA0028.jpg",
            caption: "Foto del Evento",
          },
          {
            type: "image",
            src: "img/IMG-20250927-WA0014.jpg",
            caption: "Foto del Evento",
          },
          {
            type: "image",
            src: "img/IMG-20250927-WA0022.jpg",
            caption: "Foto del Evento",
          },
          {
            type: "video",
            src: "img/VID-20250924-WA0013.mp4",
            caption: "Video Resumen",
          },
          {
            type: "video",
            src: "img/VID-20250924-WA0011.mp4",
            caption: "Video Resumen",
          },
        ],
      },
      {
        artist: "Peña Folkorica Aymura Music",
        title: "Peña Folklórica Gran Evento",
        date: "2025-11-02",
        city: "12:00 AM - Coliqueo 2835, Jose C. Paz.",
        img: "img/WhatsApp Image 2025-10-10 at 21.08.04.jpeg",
      },
      {
        artist: "Evento Principal 2025",
        title: "Peña Folklórica Gran Evento",
        date: "2025-10-05",
        city: "12:00 AM - Mexico 2881, Caseros. Sociedad de fomento Alianza.",
        img: "img/WhatsApp Image 2025-09-29 at 23.28.18.jpeg",
      },
    ];
    const renderEvents = () => {
      const now = new Date();
      now.setHours(0, 0, 0, 0);
      const proximos = allEvents.filter((ev) => new Date(ev.date) >= now);
      const finalizados = allEvents
        .filter((ev) => new Date(ev.date) < now)
        .reverse();
      const eventsToRender =
        activeEventTab === "proximos" ? proximos : finalizados;
      eventList.innerHTML = "";
      if (eventsToRender.length === 0) {
        eventList.innerHTML = `<p class="col-span-full text-center text-white/70">No hay eventos para mostrar.</p>`;
        return;
      }
      eventsToRender.forEach((ev, index) => {
        const card = document.createElement("article");
        card.className =
          "overflow-hidden rounded-2xl border border-white/10 bg-white/5 shadow-lg animate-fade-in";
        const eventDate = new Date(ev.date + "T00:00:00");
        const formattedDate = eventDate.toLocaleDateString("es-ES", {
          year: "numeric",
          month: "long",
          day: "numeric",
        });
        const buttonHTML =
          activeEventTab === "proximos"
            ? `<a href="#contact" class="ml-auto rounded-lg bg-gradient-to-br from-purple-600 to-fuchsia-600 px-3 py-1.5 text-sm shadow-glow">Consultar</a>`
            : `<button data-event-index="${index}" class="event-gallery-btn ml-auto rounded-lg bg-gradient-to-br from-gray-600 to-gray-700 px-3 py-1.5 text-sm shadow-lg hover:from-gray-500">Ver Galería</button>`;
        card.innerHTML = `<img src="${ev.img}" alt="${ev.title}" class="h-40 w-full object-contain bg-black"/><div class="p-5"><p class="text-xs text-white/60">${formattedDate} • ${ev.city}</p><h3 class="mt-1 text-lg font-semibold">${ev.title}</h3><p class="font-semibold text-purple-300 text-sm mt-1">${ev.artist}</p><div class="mt-4 flex items-center gap-3">${buttonHTML}</div></div>`;
        eventList.appendChild(card);
      });
      $$(".event-gallery-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          const eventIndex = parseInt(btn.dataset.eventIndex);
          openEventMediaModal(finalizados[eventIndex]);
        });
      });
    };
    eventTabBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        activeEventTab = btn.dataset.tab;
        eventTabBtns.forEach((b) => b.classList.remove("bg-white/10"));
        btn.classList.add("bg-white/10");
        renderEvents();
      });
    });
    const eventMediaContainer = $("#eventMediaContainer");
    const eventMediaCaption = $("#eventMediaCaption");
    let currentEventMedia = [];
    let currentMediaIndex = 0;
    const renderCurrentMedia = () => {
      if (!eventMediaContainer || !eventMediaCaption) return;
      eventMediaContainer.innerHTML = "";
      const mediaItem = currentEventMedia[currentMediaIndex];
      if (!mediaItem) return;
      if (mediaItem.type === "image") {
        eventMediaContainer.innerHTML = `<img src="${mediaItem.src}" alt="${mediaItem.caption}" class="max-h-full max-w-full object-contain rounded-lg animate-fade-in">`;
      } else if (mediaItem.type === "video") {
        eventMediaContainer.innerHTML = `<div class="aspect-video w-full animate-fade-in"><video class="h-full w-full rounded-lg" src="${mediaItem.src}" controls muted loop playsinline></video></div>`;
      }
      eventMediaCaption.textContent = `${mediaItem.caption} (${
        currentMediaIndex + 1
      }/${currentEventMedia.length})`;
    };
    const openEventMediaModal = (eventData) => {
      currentEventMedia = eventData.media || [];
      if (currentEventMedia.length === 0) return;
      currentMediaIndex = 0;
      renderCurrentMedia();
      eventMediaModal.classList.remove("hidden");
      document.body.classList.add("modal-open");
    };
    const closeEventMediaModal = () => {
      eventMediaModal.classList.add("hidden");
      if (eventMediaContainer) eventMediaContainer.innerHTML = "";
      if (spotifyModal?.classList.contains("hidden")) {
        document.body.classList.remove("modal-open");
      }
    };
    const changeMedia = (direction) => {
      if (currentEventMedia.length === 0) return;
      currentMediaIndex =
        (currentMediaIndex + direction + currentEventMedia.length) %
        currentEventMedia.length;
      renderCurrentMedia();
    };
    $("#closeEventMediaModal")?.addEventListener("click", closeEventMediaModal);
    $("#prevEventMedia")?.addEventListener("click", () => changeMedia(-1));
    $("#nextEventMedia")?.addEventListener("click", () => changeMedia(1));

    // Inicialización de la pestaña de eventos
    $(`.event-tab-btn[data-tab="${activeEventTab}"]`)?.classList.add(
      "bg-white/10"
    );
    renderEvents();
  }

  // --- FORMULARIO DE CONTACTO ---
  const contactForm = $("#contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const contactMsg = $("#contactMsg");
      const fd = new FormData(e.target);
      const hasAll = ["first", "last", "email", "message"].every((k) =>
        fd.get(k)
      );
      contactMsg.textContent = hasAll
        ? "Mensaje enviado con éxito. ¡Gracias por contactarnos!"
        : "Por favor, completa todos los campos.";
      if (hasAll) e.target.reset();
    });
  }

  // --- OTROS ---
  const toTop = $("#toTop");
  if (toTop) {
    window.addEventListener("scroll", () => {
      toTop.classList.toggle("hidden", window.scrollY < 600);
    });
    toTop.addEventListener("click", () =>
      window.scrollTo({ top: 0, behavior: "smooth" })
    );
  }
});
