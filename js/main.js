document.documentElement.classList.add("has-js");

const header = document.querySelector(".site-header");
const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector(".site-nav");
const progress = document.querySelector(".scroll-progress");
const reveals = document.querySelectorAll(".reveal");
const statNumbers = document.querySelectorAll("[data-count]");
const tickerTrack = document.querySelector(".ticker-track");
const contactForm = document.querySelector(".contact-form");
const formStatus = document.querySelector(".form-status");
const serviceTabs = document.querySelectorAll(".service-tab");
const servicePreview = document.querySelector(".service-preview");
const serviceImage = document.querySelector("#service-image");
const serviceKicker = document.querySelector("#service-kicker");
const serviceTitle = document.querySelector("#service-title");
const serviceDescription = document.querySelector("#service-description");
const servicePoints = document.querySelector("#service-points");

const serviceData = {
  guarding: {
    image: "assets/images/salvation-officer.jpg",
    alt: "Salvation officer in field uniform",
    kicker: "Guard services",
    title: "Security Guard Services",
    description:
      "Trained guard-service teams for daily protection, controlled entry, site presence, and visible deterrence.",
    points: [
      "Private guard provision",
      "Guard escort services",
      "Site protection",
      "Visitor and access support",
      "Operational supervision",
    ],
  },
  residential: {
    image: "assets/images/salvation-mobile-response.jpg",
    alt: "Salvation response vehicle at a field site",
    kicker: "Community security",
    title: "Residential & Community Protection",
    description:
      "Protection services for residential projects, community compounds, building entrances, shared spaces, and resident movement.",
    points: [
      "Residential project security",
      "Community access control",
      "Patrol presence",
      "Resident and visitor support",
    ],
  },
  corporate: {
    image: "assets/images/salvation-team-briefing.jpg",
    alt: "Salvation personnel preparing field equipment",
    kicker: "Business security",
    title: "Corporate, Factory & Warehouse Security",
    description:
      "Security coverage for banks, companies, factories, warehouses, refineries, and controlled business operations.",
    points: [
      "Corporate site security",
      "Factory and warehouse posts",
      "Banks and company locations",
      "Access control systems",
    ],
  },
  events: {
    image: "assets/images/salvation-range-training-wide.jpg",
    alt: "Salvation personnel during range training",
    kicker: "Mobile coverage",
    title: "Event Security and Mobile Patrol",
    description:
      "Teams prepared for private events, patrol movement, visible response, and special transportation requirements.",
    points: [
      "Event security services",
      "Mobile patrol services",
      "Non-armored vehicle support",
      "Armored vehicle support",
    ],
  },
  consulting: {
    image: "assets/images/salvation-range-precision.jpg",
    alt: "Salvation personnel during precision range drill",
    kicker: "Planning support",
    title: "Security Consulting & Risk Assessment",
    description:
      "Security planning support for clients that need risk review, service design, transport planning, and protection readiness.",
    points: [
      "Security consulting",
      "Risk assessment",
      "Special transportation planning",
      "Service quality review",
    ],
  },
};

const localePaths = {
  en: "locales/en.json",
  ku: "locales/ku.json",
  ar: "locales/ar.json",
};

const locales = { en: {}, ku: {}, ar: {} };
const englishKeyByText = new Map();
let localeLoadPromise;

const translateKey = (key, fallback = key, language = currentLanguage) =>
  locales[language]?.[key] || locales.en[key] || fallback;

const rebuildEnglishLookup = () => {
  englishKeyByText.clear();
  Object.entries(locales.en).forEach(([key, value]) => {
    if (typeof value === "string" && !englishKeyByText.has(value)) {
      englishKeyByText.set(value, key);
    }
  });
};

const loadLocales = async () => {
  try {
    const entries = await Promise.all(
      Object.entries(localePaths).map(async ([language, localePath]) => {
        const response = await fetch(localePath, { cache: "no-cache" });
        if (!response.ok) throw new Error(`Could not load ${localePath}`);
        return [language, await response.json()];
      })
    );

    entries.forEach(([language, messages]) => {
      locales[language] = messages;
    });
    rebuildEnglishLookup();
    return true;
  } catch (error) {
    console.warn("External language files could not be loaded; using built-in preview fallback.", error);
    return false;
  }
};

const ensureLocales = () => {
  if (!localeLoadPromise) localeLoadPromise = loadLocales();
  return localeLoadPromise;
};

const pageTitleKeys = {
  "index.html": "meta.title.home",
  "about.html": "meta.title.about",
  "services.html": "meta.title.services",
  "404.html": "meta.title.404",
};

const languageConfig = {
  en: { lang: "en", dir: "ltr" },
  ku: { lang: "ku", dir: "rtl" },
  ar: { lang: "ar", dir: "rtl" },
};

const languageButtons = document.querySelectorAll("[data-language]");
const originalTextNodes = new WeakMap();
const translatableAttributes = ["aria-label", "alt", "title"];
let currentLanguage = localStorage.getItem("salvation-language") || "en";

if (!languageConfig[currentLanguage]) {
  currentLanguage = "en";
}

const getTranslatedText = (text, language = currentLanguage) => {
  if (language === "en") return text;
  const localeKey = englishKeyByText.get(text);
  if (localeKey) return translateKey(localeKey, text, language);
  return text;
};

const getTranslatedAttribute = (text, language = currentLanguage) => {
  if (language === "en") return text;
  const localeKey = englishKeyByText.get(text);
  if (localeKey) return translateKey(localeKey, text, language);
  return text;
};

const getServiceData = (key) => {
  const base = serviceData[key];
  const jsonService = {
    alt: translateKey(`service_preview.${key}.alt`, base.alt),
    kicker: translateKey(`service_preview.${key}.kicker`, base.kicker),
    title: translateKey(`service_preview.${key}.title`, base.title),
    description: translateKey(`service_preview.${key}.description`, base.description),
    points: base.points.map((point, index) =>
      translateKey(`service_preview.${key}.point_${index + 1}`, point)
    ),
  };
  return Object.keys(locales.en).length ? { ...base, ...jsonService } : base;
};

const updateServicePreview = (key) => {
  const service = key ? getServiceData(key) : null;

  if (
    !service ||
    !servicePreview ||
    !serviceImage ||
    !serviceKicker ||
    !serviceTitle ||
    !serviceDescription ||
    !servicePoints
  ) {
    return;
  }

  serviceImage.src = service.image;
  serviceImage.alt = service.alt;
  serviceKicker.textContent = service.kicker;
  serviceTitle.textContent = service.title;
  serviceDescription.textContent = service.description;
  servicePoints.innerHTML = service.points.map((point) => `<li>${point}</li>`).join("");
};

const translateTextNodes = () => {
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      const parent = node.parentElement;
      if (!parent || ["SCRIPT", "STYLE", "NOSCRIPT"].includes(parent.tagName)) {
        return NodeFilter.FILTER_REJECT;
      }
      return node.nodeValue.trim() ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
    },
  });

  const nodes = [];
  while (walker.nextNode()) {
    nodes.push(walker.currentNode);
  }

  nodes.forEach((node) => {
    if (!originalTextNodes.has(node)) {
      originalTextNodes.set(node, node.nodeValue);
    }

    const original = originalTextNodes.get(node);
    const trimmed = original.trim();
    const leading = original.match(/^\s*/)?.[0] || "";
    const trailing = original.match(/\s*$/)?.[0] || "";
    node.nodeValue = `${leading}${getTranslatedText(trimmed)}${trailing}`;
  });
};

const translateAttributes = () => {
  document.querySelectorAll("*").forEach((element) => {
    translatableAttributes.forEach((attribute) => {
      const storedName = `data-i18n-${attribute}`;
      const currentValue = element.getAttribute(attribute);
      if (!currentValue) return;

      if (!element.hasAttribute(storedName)) {
        element.setAttribute(storedName, currentValue);
      }

      element.setAttribute(attribute, getTranslatedAttribute(element.getAttribute(storedName)));
    });
  });
};

const applyLanguage = (language) => {
  currentLanguage = languageConfig[language] ? language : "en";
  const config = languageConfig[currentLanguage];

  document.documentElement.lang = config.lang;
  document.documentElement.dir = config.dir;
  document.body.dataset.language = currentLanguage;
  const pageName = window.location.pathname.split("/").pop() || "index.html";
  document.title = translateKey(pageTitleKeys[pageName], document.title);
  localStorage.setItem("salvation-language", currentLanguage);

  languageButtons.forEach((button) => {
    const isActive = button.dataset.language === currentLanguage;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });

  translateTextNodes();
  translateAttributes();
  updateServicePreview(document.querySelector(".service-tab.is-active")?.dataset.service || "guarding");
};

const closeMenu = () => {
  siteNav?.classList.remove("is-open");
  menuToggle?.setAttribute("aria-expanded", "false");
  menuToggle?.setAttribute("aria-label", getTranslatedAttribute("Open navigation menu"));
};

const updateScrollState = () => {
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  const ratio = maxScroll > 0 ? window.scrollY / maxScroll : 0;

  header?.classList.toggle("is-scrolled", window.scrollY > 24);
  if (progress) {
    progress.style.width = `${Math.min(ratio * 100, 100)}%`;
  }
};

const countUp = (element) => {
  const target = Number(element.dataset.count || 0);
  const duration = 1100;
  const start = performance.now();

  const tick = (now) => {
    const progressValue = Math.min((now - start) / duration, 1);
    element.textContent = String(Math.floor(progressValue * target));

    if (progressValue < 1) {
      requestAnimationFrame(tick);
    } else {
      element.textContent = String(target);
    }
  };

  requestAnimationFrame(tick);
};

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      entry.target.classList.add("is-visible");

      if (entry.target.classList.contains("readiness-summary")) {
        statNumbers.forEach((number) => {
          if (!number.dataset.counted) {
            number.dataset.counted = "true";
            countUp(number);
          }
        });
      }

      revealObserver.unobserve(entry.target);
    });
  },
  { threshold: 0.16 }
);

reveals.forEach((element) => revealObserver.observe(element));

menuToggle?.addEventListener("click", () => {
  const isOpen = siteNav.classList.toggle("is-open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute(
    "aria-label",
    getTranslatedAttribute(isOpen ? "Close navigation menu" : "Open navigation menu")
  );
});

siteNav?.addEventListener("click", (event) => {
  if (event.target instanceof HTMLAnchorElement) {
    closeMenu();
  }
});

if (servicePreview) {
  servicePreview.id = "service-panel";
  servicePreview.setAttribute("role", "tabpanel");
}

serviceTabs.forEach((tab, index) => {
  const serviceKey = tab.dataset.service || String(index);
  tab.setAttribute("role", "tab");
  tab.id = `service-tab-${serviceKey}`;
  tab.setAttribute("aria-controls", "service-panel");
  tab.setAttribute("aria-selected", String(tab.classList.contains("is-active")));
  tab.tabIndex = tab.classList.contains("is-active") ? 0 : -1;

  tab.addEventListener("click", () => {
    const key = tab.dataset.service;
    const service = key ? getServiceData(key) : null;

    if (
      !service ||
      !servicePreview ||
      !serviceImage ||
      !serviceKicker ||
      !serviceTitle ||
      !serviceDescription ||
      !servicePoints
    ) {
      return;
    }

    serviceTabs.forEach((item) => {
      const isActive = item === tab;
      item.classList.toggle("is-active", isActive);
      item.setAttribute("aria-selected", String(isActive));
      item.tabIndex = isActive ? 0 : -1;
    });

    servicePreview.setAttribute("aria-labelledby", tab.id);

    servicePreview.classList.add("is-changing");

    window.setTimeout(() => {
      updateServicePreview(key);
      servicePreview.classList.remove("is-changing");
    }, 160);
  });

  tab.addEventListener("keydown", (event) => {
    const currentIndex = Array.from(serviceTabs).indexOf(tab);
    const rtl = document.documentElement.dir === "rtl";
    let nextIndex = currentIndex;

    if (event.key === "Home") nextIndex = 0;
    if (event.key === "End") nextIndex = serviceTabs.length - 1;
    if (event.key === "ArrowDown") nextIndex = (currentIndex + 1) % serviceTabs.length;
    if (event.key === "ArrowUp") nextIndex = (currentIndex - 1 + serviceTabs.length) % serviceTabs.length;
    if (event.key === "ArrowRight") nextIndex = (currentIndex + (rtl ? -1 : 1) + serviceTabs.length) % serviceTabs.length;
    if (event.key === "ArrowLeft") nextIndex = (currentIndex + (rtl ? 1 : -1) + serviceTabs.length) % serviceTabs.length;

    if (nextIndex === currentIndex) return;
    event.preventDefault();
    serviceTabs[nextIndex].focus();
    serviceTabs[nextIndex].click();
  });
});

const initialServiceTab = document.querySelector(".service-tab.is-active");
if (servicePreview && initialServiceTab) {
  servicePreview.setAttribute("aria-labelledby", initialServiceTab.id);
}

languageButtons.forEach((button) => {
  button.setAttribute("aria-pressed", String(button.classList.contains("is-active")));
  button.addEventListener("click", async () => {
    const loaded = await ensureLocales();
    const requestedLanguage = button.dataset.language || "en";
    applyLanguage(loaded ? requestedLanguage : "en");
    closeMenu();
  });
});

document.addEventListener("click", (event) => {
  if (!siteNav?.classList.contains("is-open")) return;
  if (event.target instanceof Node && header?.contains(event.target)) return;

  closeMenu();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    const wasOpen = siteNav?.classList.contains("is-open");
    closeMenu();
    if (wasOpen) menuToggle?.focus();
  }
});

if (tickerTrack) {
  tickerTrack.innerHTML += tickerTrack.innerHTML;
}

const initializeLocalization = async () => {
  const loaded = await ensureLocales();
  if (!loaded) currentLanguage = "en";
  document.body.dataset.localeSource = loaded ? "json" : "fallback";
  applyLanguage(currentLanguage);
};

void initializeLocalization();

contactForm?.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!contactForm.checkValidity()) {
    contactForm.reportValidity();
    return;
  }

  const data = new FormData(contactForm);
  const name = String(data.get("name") || "Client").trim();
  const phone = String(data.get("phone") || "").trim();
  const serviceSelect = contactForm.elements.service;
  const service =
    serviceSelect instanceof HTMLSelectElement && serviceSelect.selectedOptions[0]
      ? serviceSelect.selectedOptions[0].textContent.trim()
      : getTranslatedText("security support");
  const date = String(data.get("date") || "").trim();
  const message = String(data.get("message") || "").trim();
  const fallback = {
    subject: "Security service request",
    name: "Name",
    phone: "Phone",
    service: "Service",
    date: "Coverage date",
    message: "Message",
    source: "Website",
  };
  const activeLabels = {
    subject: translateKey("form.email.subject", fallback.subject),
    name: translateKey("form.email.name", fallback.name),
    phone: translateKey("form.email.phone", fallback.phone),
    service: translateKey("form.email.service", fallback.service),
    date: translateKey("form.email.coverage_date", fallback.date),
    message: translateKey("form.email.message", fallback.message),
    source: translateKey("form.email.website", fallback.source),
  };
  const emailBody = [
    `${activeLabels.name}: ${name}`,
    `${activeLabels.phone}: ${phone}`,
    `${activeLabels.service}: ${service}`,
    `${activeLabels.date}: ${date || "-"}`,
    "",
    `${activeLabels.message}:`,
    message,
    "",
    `${activeLabels.source}: https://salvation-krd.com/`,
  ].join("\n");
  const mailto = `mailto:info@salvation-secu.com?subject=${encodeURIComponent(`${activeLabels.subject} - ${name}`)}&body=${encodeURIComponent(emailBody)}`;
  formStatus.textContent = translateKey(
    "form.email.status",
    "Your email application is opening with the request prepared. Review it, then press Send."
  );
  window.setTimeout(() => {
    window.location.href = mailto;
  }, 80);
});

window.addEventListener("scroll", updateScrollState, { passive: true });
window.addEventListener("resize", updateScrollState);

updateScrollState();
