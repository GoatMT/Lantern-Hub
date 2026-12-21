const year = document.querySelector("#year");
if (year) year.textContent = new Date().getFullYear();

const siteHeader = document.querySelector(".site-header");
const navToggle = document.querySelector(".nav-toggle");
const primaryNavigation = document.querySelector("#primary-navigation");

const currentPageName = window.location.pathname.split("/").filter(Boolean).at(-1) || "index.html";
document.querySelectorAll(".main-nav a, .footer-links a").forEach((link) => {
  let target;
  try { target = new URL(link.href, window.location.href); } catch { return; }
  if (target.origin !== window.location.origin || target.pathname.split("/").filter(Boolean).at(-1) !== currentPageName) return;
  if (target.hash && currentPageName === "index.html") return;
  link.setAttribute("aria-current", "page");
  const moreMenu = link.closest(".nav-more");
  if (moreMenu) moreMenu.classList.add("has-current-page");
});

if (siteHeader && navToggle && primaryNavigation) {
  document.documentElement.classList.add("has-menu-toggle");
  const menuLabel = navToggle.querySelector("[data-menu-label]");

  const setMenuOpen = (open) => {
    siteHeader.classList.toggle("is-nav-open", open);
    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
    if (menuLabel) menuLabel.textContent = open ? "Close" : "Menu";
  };

  const closeMenu = () => setMenuOpen(false);

  navToggle.addEventListener("click", () => {
    const isOpen = navToggle.getAttribute("aria-expanded") === "true";
    setMenuOpen(!isOpen);
  });

  primaryNavigation.addEventListener("click", (event) => {
    if (event.target.closest("a")) closeMenu();
  });

  document.addEventListener("click", (event) => {
    if (!siteHeader.contains(event.target)) closeMenu();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape" || navToggle.getAttribute("aria-expanded") !== "true") return;
    closeMenu();
    navToggle.focus();
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 1120) closeMenu();
  });
}

const navLinks = [...document.querySelectorAll('.main-nav a[href^="#"]')];
const navTargets = navLinks
  .map((link) => document.querySelector(link.hash))
  .filter(Boolean);
const revealTargets = [...document.querySelectorAll("[data-reveal]")];
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (!prefersReducedMotion && "IntersectionObserver" in window && revealTargets.length) {
  revealTargets.forEach((target, index) => {
    target.style.setProperty("--reveal-delay", `${(index % 3) * 90}ms`);
  });
  document.documentElement.classList.add("has-motion");

  const revealObserver = new IntersectionObserver((entries, observer) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    }
  }, { rootMargin: "0px 0px -8% 0px", threshold: 0.12 });

  revealTargets.forEach((target) => revealObserver.observe(target));
} else {
  revealTargets.forEach((target) => target.classList.add("is-visible"));
}

if ("IntersectionObserver" in window && navTargets.length) {
  const sectionObserver = new IntersectionObserver((entries) => {
    const currentEntry = entries
      .filter((entry) => entry.isIntersecting)
      .sort((first, second) => second.intersectionRatio - first.intersectionRatio)[0];
    if (!currentEntry) return;

    for (const link of navLinks) {
      if (link.hash === `#${currentEntry.target.id}`) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    }
  }, { rootMargin: "-25% 0px -65% 0px" });

  navTargets.forEach((target) => sectionObserver.observe(target));
}

const prayerTimesGrid = document.querySelector("#prayer-times-grid");
if (prayerTimesGrid) {
  const prayerDate = document.querySelector("#prayer-date");
  const prayerStatus = document.querySelector("#prayer-status");
  const refreshButton = document.querySelector("#refresh-times");
  const refreshLabel = refreshButton?.querySelector("[data-refresh-label]");
  const refreshButtonText = refreshLabel?.textContent ?? "Refresh times";
  const torontoTimeZone = "America/Toronto";
  const prayerNames = ["Fajr", "Sunrise", "Dhuhr", "Asr", "Maghrib", "Isha"];
  let loadedPrayerDate = "";

  function getTorontoPrayerDate(date = new Date()) {
    const parts = new Intl.DateTimeFormat("en-GB", {
      timeZone: torontoTimeZone,
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    }).formatToParts(date);
    const part = (type) => parts.find((item) => item.type === type)?.value ?? "";
    return {
      apiDate: `${part("day")}-${part("month")}-${part("year")}`,
      label: new Intl.DateTimeFormat("en-CA", {
        timeZone: torontoTimeZone,
        weekday: "long",
        month: "long",
        day: "numeric",
        year: "numeric",
      }).format(date),
    };
  }

  function formatPrayerTime(value) {
    const match = String(value ?? "").match(/(\d{1,2}):(\d{2})/);
    if (!match) return "—";
    return new Intl.DateTimeFormat("en-CA", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
      timeZone: "UTC",
    }).format(new Date(Date.UTC(2000, 0, 1, Number(match[1]), Number(match[2]))));
  }

  async function loadPrayerTimes() {
    const current = getTorontoPrayerDate();
    loadedPrayerDate = current.apiDate;
    prayerDate.textContent = current.label;
    prayerStatus.textContent = "Loading the daily schedule…";
    refreshButton.disabled = true;
    refreshButton.setAttribute("aria-busy", "true");
    if (refreshLabel) refreshLabel.textContent = "Refreshing…";
    prayerTimesGrid.setAttribute("aria-busy", "true");

    const query = new URLSearchParams({
      city: "Toronto",
      country: "Canada",
      method: "2",
      school: "1",
      timezonestring: torontoTimeZone,
    });

    try {
      const response = await fetch(`https://api.aladhan.com/v1/timingsByCity/${current.apiDate}?${query}`, { cache: "no-store" });
      if (!response.ok) throw new Error(`Prayer-time service returned ${response.status}`);
      const result = await response.json();
      const timings = result?.data?.timings;
      if (!timings || prayerNames.some((name) => !timings[name])) throw new Error("The daily timetable is unavailable");

      for (const name of prayerNames) {
        const time = prayerTimesGrid.querySelector(`[data-prayer="${name}"]`);
        if (time) time.textContent = formatPrayerTime(timings[name]);
      }
      prayerStatus.textContent = `Schedule refreshed for ${current.label}.`;
    } catch {
      prayerStatus.textContent = "The daily calculation is unavailable right now. Use the Academy timetable below for the Musalla’s published schedule.";
    } finally {
      refreshButton.disabled = false;
      refreshButton.removeAttribute("aria-busy");
      if (refreshLabel) refreshLabel.textContent = refreshButtonText;
      prayerTimesGrid.setAttribute("aria-busy", "false");
    }
  }

  refreshButton?.addEventListener("click", loadPrayerTimes);
  loadPrayerTimes();
  window.setInterval(() => {
    if (getTorontoPrayerDate().apiDate !== loadedPrayerDate) loadPrayerTimes();
  }, 60_000);
}
