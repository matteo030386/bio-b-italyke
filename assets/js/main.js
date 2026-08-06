document.documentElement.classList.add("js");

const siteLanguage = document.documentElement.lang || "it";
const interfaceCopy = {
  it: {
    cookieLabel: "Preferenze cookie",
    cookieTitle: "La tua privacy, con chiarezza",
    cookieText: "Italyke usa solo funzioni tecniche. Il modulo di prenotazione Amenitiz viene caricato soltanto con il tuo consenso e può usare cookie propri.",
    cookieLink: "Leggi la cookie policy",
    necessary: "solo necessari",
    accept: "accetta Amenitiz",
    dateError: "La partenza deve essere successiva alla data di arrivo.",
    contactIntro: "Buongiorno, vorrei inviare una richiesta per Bio&B Italyke.",
    notProvided: "Non indicato",
    toDefine: "Da definire",
    message: "Messaggio:",
    openingWhatsapp: "Sto aprendo WhatsApp con la richiesta compilata.",
    phone: "Telefono",
    arrival: "Arrivo",
    departure: "Partenza",
    guests: "Ospiti",
    interest: "Interesse",
  },
  en: {
    cookieLabel: "Cookie preferences",
    cookieTitle: "Your privacy, clearly explained",
    cookieText: "Italyke only uses essential functions. The Amenitiz booking form loads only with your consent and may use its own cookies.",
    cookieLink: "Read the cookie policy",
    necessary: "essential only",
    accept: "accept Amenitiz",
    dateError: "The departure date must be later than the arrival date.",
    contactIntro: "Hello, I would like to send an enquiry to Bio&B Italyke.",
    notProvided: "Not provided",
    toDefine: "To be confirmed",
    message: "Message:",
    openingWhatsapp: "Opening WhatsApp with your completed enquiry.",
    phone: "Phone",
    arrival: "Arrival",
    departure: "Departure",
    guests: "Guests",
    interest: "Interest",
  },
  "zh-Hans": {
    cookieLabel: "Cookie 设置",
    cookieTitle: "清晰透明的隐私说明",
    cookieText: "Italyke 仅使用必要功能。Amenitiz 预订表单只有在您同意后才会加载，并可能使用其自己的 Cookie。",
    cookieLink: "阅读 Cookie 政策",
    necessary: "仅必要项",
    accept: "接受 Amenitiz",
    dateError: "退房日期必须晚于入住日期。",
    contactIntro: "您好，我想向 Bio&B Italyke 咨询。",
    notProvided: "未填写",
    toDefine: "待确认",
    message: "留言：",
    openingWhatsapp: "正在打开 WhatsApp 并填写您的咨询内容。",
    phone: "电话",
    arrival: "入住",
    departure: "退房",
    guests: "客人",
    interest: "咨询项目",
  },
  ja: {
    cookieLabel: "Cookie設定",
    cookieTitle: "プライバシーについて、わかりやすく",
    cookieText: "Italykeでは必要な機能のみを使用します。Amenitizの予約フォームは同意後に読み込まれ、独自のCookieを使用する場合があります。",
    cookieLink: "Cookieポリシーを読む",
    necessary: "必要なもののみ",
    accept: "Amenitizを許可",
    dateError: "チェックアウト日はチェックイン日より後の日付を選択してください。",
    contactIntro: "Bio&B Italykeについて問い合わせを希望します。",
    notProvided: "未入力",
    toDefine: "未定",
    message: "メッセージ：",
    openingWhatsapp: "入力内容を反映してWhatsAppを開いています。",
    phone: "電話",
    arrival: "チェックイン",
    departure: "チェックアウト",
    guests: "宿泊人数",
    interest: "ご希望",
  },
};
const copy = interfaceCopy[siteLanguage] || interfaceCopy.it;
const siteLocale = { it: "it-IT", en: "en-GB", "zh-Hans": "zh-CN", ja: "ja-JP" }[siteLanguage] || "it-IT";

const siteFooter = document.querySelector(".site-footer");
if (siteFooter && !siteFooter.querySelector(".language-switcher")) {
  const pageName = window.location.pathname.split("/").filter(Boolean).pop() || "index.html";
  const switcher = document.createElement("nav");
  switcher.className = "language-switcher";
  switcher.setAttribute("aria-label", siteLanguage === "en" ? "Language selection" : "Selezione lingua");
  switcher.innerHTML = `
    <a href="${pageName}"${siteLanguage === "it" ? ' aria-current="page"' : ""}>IT</a>
    <a href="en/${pageName}"${siteLanguage === "en" ? ' aria-current="page"' : ""}>EN</a>
    <a href="zh/${pageName}"${siteLanguage === "zh" ? ' aria-current="page"' : ""}>中文</a>
    <a href="ja/${pageName}"${siteLanguage === "ja" ? ' aria-current="page"' : ""}>日本語</a>`;
  siteFooter.append(switcher);
}

const COOKIE_CONSENT_KEY = "italyke-cookie-consent";

const getCookieConsent = () => {
  try {
    return window.localStorage.getItem(COOKIE_CONSENT_KEY);
  } catch {
    return null;
  }
};

const setCookieConsent = (value) => {
  try {
    window.localStorage.setItem(COOKIE_CONSENT_KEY, value);
  } catch {
    // Il sito continua a funzionare anche se il browser blocca localStorage.
  }
};

const loadOptionalContent = () => {
  document.querySelectorAll("[data-cookie-src]").forEach((element) => {
    if (!element.getAttribute("src")) element.setAttribute("src", element.dataset.cookieSrc);
  });
  document.querySelectorAll("[data-booking-consent]").forEach((element) => element.setAttribute("hidden", ""));
};

const cookieBanner = document.createElement("aside");
cookieBanner.className = "cookie-banner";
cookieBanner.setAttribute("aria-label", copy.cookieLabel);
cookieBanner.setAttribute("role", "dialog");
cookieBanner.innerHTML = `
  <h2>${copy.cookieTitle}</h2>
  <p>${copy.cookieText} <a href="cookie-policy.html">${copy.cookieLink}</a>.</p>
  <div class="cookie-banner__actions">
    <button class="button" type="button" data-cookie-reject>${copy.necessary}</button>
    <button class="button button--accept" type="button" data-cookie-accept>${copy.accept}</button>
  </div>`;
document.body.append(cookieBanner);

const openCookieBanner = () => cookieBanner.removeAttribute("hidden");
const closeCookieBanner = () => cookieBanner.setAttribute("hidden", "");

cookieBanner.querySelector("[data-cookie-accept]")?.addEventListener("click", () => {
  setCookieConsent("accepted");
  loadOptionalContent();
  closeCookieBanner();
});

cookieBanner.querySelector("[data-cookie-reject]")?.addEventListener("click", () => {
  setCookieConsent("rejected");
  closeCookieBanner();
});

document.addEventListener("click", (event) => {
  const target = event.target.closest("[data-cookie-settings], [data-cookie-accept]");
  if (!target) return;
  if (target.matches("[data-cookie-settings]")) openCookieBanner();
  if (target.matches("[data-cookie-accept]") && !target.closest(".cookie-banner")) {
    setCookieConsent("accepted");
    loadOptionalContent();
    closeCookieBanner();
  }
});

const initialCookieConsent = getCookieConsent();
if (initialCookieConsent === "accepted") loadOptionalContent();
if (initialCookieConsent) closeCookieBanner();

const bookingSearch = document.querySelector("[data-booking-search]");

if (bookingSearch) {
  const checkin = bookingSearch.querySelector("[data-booking-checkin]");
  const checkout = bookingSearch.querySelector("[data-booking-checkout]");
  const guests = bookingSearch.querySelector("[data-booking-guests]");
  const error = bookingSearch.querySelector("[data-booking-error]");
  const selection = document.querySelector("[data-booking-selection]");
  const frame = document.querySelector("[data-booking-frame]");
  const dateSummary = document.querySelector("[data-booking-dates]");
  const guestSummary = document.querySelector("[data-booking-guests-summary]");
  const editButton = document.querySelector("[data-booking-edit]");
  const amenitizLanguage = siteLanguage === "en" ? "en" : "it";
  const amenitizUrl = `https://bio-b-italyke.amenitiz.io/${amenitizLanguage}/booking/room#DatesGuests-BE`;
  const toInputDate = (date) => date.toISOString().slice(0, 10);
  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(today.getDate() + 1);

  checkin.min = toInputDate(today);
  checkout.min = toInputDate(tomorrow);
  if (!checkin.value) checkin.value = toInputDate(today);
  if (!checkout.value) checkout.value = toInputDate(tomorrow);

  checkin.addEventListener("change", () => {
    if (!checkin.value) return;
    const nextDay = new Date(`${checkin.value}T12:00:00`);
    nextDay.setDate(nextDay.getDate() + 1);
    checkout.min = toInputDate(nextDay);
    if (!checkout.value || checkout.value <= checkin.value) checkout.value = toInputDate(nextDay);
  });

  bookingSearch.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!checkin.value || !checkout.value || checkout.value <= checkin.value) {
      error.textContent = copy.dateError;
      error.hidden = false;
      return;
    }

    error.hidden = true;
    const formatDate = (value) => new Intl.DateTimeFormat(siteLocale, { day: "numeric", month: "long", year: "numeric" }).format(new Date(`${value}T12:00:00`));
    dateSummary.textContent = `${formatDate(checkin.value)} — ${formatDate(checkout.value)}`;
    guestSummary.textContent = guests.options[guests.selectedIndex].textContent;
    bookingSearch.hidden = true;
    selection.hidden = false;
    frame.hidden = false;
    setCookieConsent("accepted");
    closeCookieBanner();
    loadOptionalContent();
    const iframe = frame.querySelector("iframe");
    if (iframe && !iframe.getAttribute("src")) iframe.setAttribute("src", amenitizUrl);
    frame.scrollIntoView({ behavior: prefersReducedMotion.matches ? "auto" : "smooth", block: "start" });
  });

  editButton?.addEventListener("click", () => {
    bookingSearch.hidden = false;
    selection.hidden = true;
    bookingSearch.scrollIntoView({ behavior: prefersReducedMotion.matches ? "auto" : "smooth", block: "center" });
  });
}

document.querySelectorAll("[data-video-open]").forEach((button) => {
  button.addEventListener("click", () => {
    const dialog = document.getElementById(button.dataset.videoOpen);
    if (!(dialog instanceof HTMLDialogElement)) return;
    dialog.showModal();
    dialog.querySelector("video")?.play().catch(() => {});
  });
});

document.querySelectorAll(".video-modal").forEach((dialog) => {
  const closeVideo = () => {
    dialog.querySelector("video")?.pause();
    dialog.close();
  };

  dialog.querySelector("[data-video-close]")?.addEventListener("click", closeVideo);
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) closeVideo();
  });
  dialog.addEventListener("close", () => dialog.querySelector("video")?.pause());
});

const body = document.body;
const header = document.querySelector("[data-site-header]");
const menuToggle = document.querySelector("[data-menu-toggle]");
const menu = document.querySelector("[data-site-menu]");
const menuLinks = document.querySelectorAll("[data-site-menu] a");
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const isSmallViewport = window.matchMedia("(max-width: 760px)");
const HERO_VIDEO_DESKTOP_PLAYBACK_RATE = 0.72;
const getHeroVideoPlaybackRate = () => (isSmallViewport.matches ? 1 : HERO_VIDEO_DESKTOP_PLAYBACK_RATE);

const setHeaderState = () => {
  if (!header) return;
  header.classList.toggle("is-solid", window.scrollY > 24);
};

setHeaderState();
window.addEventListener("scroll", setHeaderState, { passive: true });

const closeMenu = () => {
  body.classList.remove("nav-open");
  menuToggle?.setAttribute("aria-expanded", "false");
  menu?.setAttribute("aria-hidden", "true");
};

if (menuToggle && menu) {
  menuToggle.addEventListener("click", () => {
    const isOpen = body.classList.toggle("nav-open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menu.setAttribute("aria-hidden", String(!isOpen));
  });

  menuLinks.forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeMenu();
    }
  });
}

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  revealElements.forEach((element) => observer.observe(element));
} else {
  revealElements.forEach((element) => element.classList.add("is-visible"));
}

const photoRevealElements = Array.from(
  document.querySelectorAll(
    ".media-slider, .editorial__media, .room-showcase, .room-suite__media, .experience-card, .gallery-band img, .cta, .social-moment__visual"
  )
);

photoRevealElements.forEach((element, index) => {
  element.classList.add("photo-reveal");
  element.style.setProperty("--photo-reveal-delay", `${(index % 3) * 70}ms`);
});

if (photoRevealElements.length) {
  if ("IntersectionObserver" in window && !prefersReducedMotion.matches) {
    const photoObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          entry.target.classList.toggle("is-photo-visible", entry.isIntersecting);
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.18 }
    );

    photoRevealElements.forEach((element) => photoObserver.observe(element));
  } else {
    photoRevealElements.forEach((element) => element.classList.add("is-photo-visible"));
  }
}

const initSlider = (slider) => {
  const slides = Array.from(slider.querySelectorAll("[data-slide]"));
  const previousButton = slider.querySelector("[data-slider-prev]");
  const nextButton = slider.querySelector("[data-slider-next]");
  const dotsContainer = slider.querySelector("[data-slider-dots]");
  const delay = Number(slider.dataset.interval || 6200);
  let activeIndex = Math.max(0, slides.findIndex((slide) => slide.classList.contains("is-active")));
  let timer = 0;

  if (slides.length === 0) return;

  const dots = dotsContainer
    ? slides.map((_, index) => {
        const dot = document.createElement("button");
        dot.type = "button";
        dot.setAttribute("aria-label", `Vai all'immagine ${index + 1}`);
        dot.addEventListener("click", () => goTo(index, true));
        dotsContainer.append(dot);
        return dot;
      })
    : [];

  const update = () => {
    slides.forEach((slide, index) => {
      const isActive = index === activeIndex;
      slide.classList.toggle("is-active", isActive);
      slide.setAttribute("aria-hidden", String(!isActive));
    });

    dots.forEach((dot, index) => {
      dot.classList.toggle("is-active", index === activeIndex);
    });
  };

  const stop = () => {
    window.clearInterval(timer);
    timer = 0;
  };

  const start = () => {
    if (slides.length < 2 || prefersReducedMotion.matches || timer) return;
    timer = window.setInterval(() => goTo(activeIndex + 1), delay);
  };

  function goTo(index, userAction = false) {
    activeIndex = (index + slides.length) % slides.length;
    update();

    if (userAction) {
      stop();
      start();
    }
  }

  previousButton?.addEventListener("click", () => goTo(activeIndex - 1, true));
  nextButton?.addEventListener("click", () => goTo(activeIndex + 1, true));
  slider.addEventListener("mouseenter", stop);
  slider.addEventListener("mouseleave", start);
  slider.addEventListener("focusin", stop);
  slider.addEventListener("focusout", start);

  update();
  start();
};

document.querySelectorAll("[data-slider]").forEach(initSlider);

const heroVideos = Array.from(document.querySelectorAll("[data-hero-video]"));

if (isSmallViewport.matches) {
  heroVideos.forEach((video) => {
    if (video.dataset.mobilePoster) video.poster = video.dataset.mobilePoster;
  });
}

const loadHeroVideos = () => {
  if (prefersReducedMotion.matches) {
    heroVideos.forEach((video) => video.classList.add("is-loaded"));
    return;
  }

  heroVideos.forEach((video) => {
    const tuneVideo = () => {
      video.setAttribute("muted", "");
      video.setAttribute("autoplay", "");
      video.setAttribute("playsinline", "");
      video.setAttribute("webkit-playsinline", "");
      video.muted = true;
      video.defaultMuted = true;
      video.autoplay = true;
      video.playsInline = true;
      video.preload = isSmallViewport.matches ? "auto" : "metadata";
      const playbackRate = getHeroVideoPlaybackRate();
      video.defaultPlaybackRate = playbackRate;
      video.playbackRate = playbackRate;
    };

    const playVideo = () => {
      tuneVideo();
      video.play().catch(() => {});
    };

    const markReady = () => {
      if (video.dataset.ready === "true") return;
      video.dataset.ready = "true";
      video.classList.add("is-loaded");
      playVideo();
    };

    if (video.dataset.loaded !== "true") {
      video.dataset.loaded = "true";
      video.load();
    }

    tuneVideo();

    video.addEventListener("loadedmetadata", () => video.classList.add("is-loaded"), { once: true });
    video.addEventListener("loadeddata", markReady, { once: true });
    video.addEventListener("canplay", markReady, { once: true });
    video.addEventListener(
      "error",
      () => {
        if (video.dataset.retry === "true") return;
        video.dataset.retry = "true";
        window.setTimeout(() => {
          tuneVideo();
          video.load();
          playVideo();
        }, 900);
      },
      { once: true }
    );

    if (video.readyState >= 2) {
      markReady();
    }

    window.setTimeout(() => {
      if (video.dataset.ready === "true" || video.dataset.retry === "true") return;
      video.dataset.retry = "true";
      tuneVideo();
      video.load();
      playVideo();
    }, isSmallViewport.matches ? 1400 : 2200);
  });
};

if (heroVideos.length) {
  const resumeHeroVideo = (video) => {
    if (prefersReducedMotion.matches || document.visibilityState !== "visible") return;
    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;
    video.playbackRate = getHeroVideoPlaybackRate();
    if (video.paused) video.play().catch(() => {});
  };

  const scheduleHeroVideoLoad = () => {
    window.setTimeout(loadHeroVideos, isSmallViewport.matches ? 120 : 260);
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", scheduleHeroVideoLoad, { once: true });
  } else {
    scheduleHeroVideoLoad();
  }

  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState !== "visible") return;
    heroVideos.forEach((video) => {
      if (video.dataset.loaded === "true" && video.paused) {
        video.playbackRate = getHeroVideoPlaybackRate();
        video.play().catch(() => {});
      }
    });
  });

  const resumeHeroVideos = () => {
    heroVideos.forEach(resumeHeroVideo);
  };

  if ("IntersectionObserver" in window) {
    const heroVideoObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) resumeHeroVideo(entry.target);
        });
      },
      { threshold: 0.05, rootMargin: "80px 0px" }
    );
    heroVideos.forEach((video) => heroVideoObserver.observe(video));
  }

  window.addEventListener("pointerdown", resumeHeroVideos, { once: true, passive: true });
  window.addEventListener("touchstart", resumeHeroVideos, { once: true, passive: true });
  window.addEventListener("pageshow", resumeHeroVideos, { passive: true });
}

document
  .querySelectorAll(".page-hero__image, .media-slide img, .editorial__media img, .strip-image img, .cta img, .room-suite__media img")
  .forEach((element) => {
    if (!element.hasAttribute("data-parallax")) {
      element.setAttribute("data-parallax", "0.18");
    }
  });

const parallaxElements = Array.from(document.querySelectorAll("[data-parallax]"));
let parallaxTicking = false;

const updateParallax = () => {
  const viewportHeight = window.innerHeight || 1;

  parallaxElements.forEach((element) => {
    const frame =
      element.closest(".hero, .page-hero, .media-slider, .editorial__media, .strip-image, .cta, .room-suite__media") ||
      element.parentElement;

    if (!frame) return;

    const rect = frame.getBoundingClientRect();
    if (rect.bottom < 0 || rect.top > viewportHeight) return;

    const speed = Number(element.dataset.parallax || 0.25);
    const centerDelta = rect.top + rect.height / 2 - viewportHeight / 2;
    const y = centerDelta * -0.14 * speed;
    element.style.setProperty("--parallax-y", `${y.toFixed(2)}px`);
  });

  parallaxTicking = false;
};

const requestParallax = () => {
  if (parallaxTicking || prefersReducedMotion.matches) return;
  parallaxTicking = true;
  window.requestAnimationFrame(updateParallax);
};

if (parallaxElements.length && !prefersReducedMotion.matches && !isSmallViewport.matches) {
  updateParallax();
  window.addEventListener("scroll", requestParallax, { passive: true });
  window.addEventListener("resize", requestParallax);
}

const worldClocks = Array.from(document.querySelectorAll("[data-world-clock]"));

if (worldClocks.length) {
  const clockFormatters = new Map();

  const updateWorldClocks = () => {
    const now = new Date();

    worldClocks.forEach((clock) => {
      const timeZone = clock.dataset.timeZone;
      if (!timeZone) return;

      if (!clockFormatters.has(timeZone)) {
        clockFormatters.set(timeZone, new Intl.DateTimeFormat(siteLocale, {
          timeZone,
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hourCycle: "h23",
        }));
      }

      const formatter = clockFormatters.get(timeZone);
      const parts = Object.fromEntries(
        formatter.formatToParts(now).filter((part) => part.type !== "literal").map((part) => [part.type, Number(part.value)])
      );
      const hour = parts.hour || 0;
      const minute = parts.minute || 0;
      const second = parts.second || 0;
      const face = clock.querySelector(".world-clock__face");
      const digital = clock.querySelector(".world-clock__digital");

      face?.style.setProperty("--hour-angle", `${(hour % 12) * 30 + minute * 0.5}deg`);
      face?.style.setProperty("--minute-angle", `${minute * 6 + second * 0.1}deg`);
      if (digital) {
        digital.textContent = formatter.format(now).slice(0, 5);
        digital.dateTime = now.toISOString();
      }

      clock.setAttribute("aria-label", `${clock.dataset.city}: ${formatter.format(now).slice(0, 5)}`);
    });
  };

  updateWorldClocks();
  window.setInterval(updateWorldClocks, 1000);

  const animateSecondHands = () => {
    const secondAngle = ((Date.now() % 60000) / 60000) * 360;
    worldClocks.forEach((clock) => {
      clock.querySelector(".world-clock__face")?.style.setProperty("--second-angle", `${secondAngle}deg`);
    });
    window.requestAnimationFrame(animateSecondHands);
  };

  window.requestAnimationFrame(animateSecondHands);
}

const contactForm = document.querySelector("[data-contact-form]");

if (contactForm instanceof HTMLFormElement) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const data = new FormData(contactForm);
    const get = (name) => String(data.get(name) || "").trim();
    const whatsappLines = [
      copy.contactIntro,
      "",
      `Nome: ${get("nome")}`,
      `Email: ${get("email")}`,
      `${copy.phone}: ${get("telefono") || copy.notProvided}`,
      `${copy.arrival}: ${get("arrivo") || copy.toDefine}`,
      `${copy.departure}: ${get("partenza") || copy.toDefine}`,
      `${copy.guests}: ${get("ospiti") || copy.toDefine}`,
      `${copy.interest}: ${get("interesse") || copy.toDefine}`,
      "",
      copy.message,
      get("messaggio"),
    ];

    const whatsappUrl = `https://wa.me/393923048053?text=${encodeURIComponent(whatsappLines.join("\n"))}`;
    const status = contactForm.querySelector("[data-form-status]");

    if (status) {
      status.textContent = copy.openingWhatsapp;
    }

    window.open(whatsappUrl, "_blank", "noopener");
  });
}
