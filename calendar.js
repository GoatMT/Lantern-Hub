(() => {
  const grid = document.querySelector("#calendar-grid");
  if (!grid) return;

  const monthLabel = document.querySelector("#calendar-month-label");
  const yearSelect = document.querySelector("#calendar-year");
  const previousButton = document.querySelector("#calendar-previous");
  const nextButton = document.querySelector("#calendar-next");
  const selectedDateLabel = document.querySelector("#selected-date-label");
  const selectedDayEvents = document.querySelector("#selected-day-events");
  const agenda = document.querySelector("#calendar-agenda");
  const agendaCount = document.querySelector("#agenda-count");
  const event = (date, title, detail, options = {}) => ({ date, title, detail, ...options });
  const events = [
    event("2026-01-30", "Qari Usama Mahida Azaan", "Archived audio recording from Flemingdon Musalla (LOK), Toronto.", { recording: true, recordings: [{ label: "Listen to the Azaan recording", href: "assets/qari-usama-mahida-azaan-2026.mp3" }] }),
    event("2026-02-01", "Qirat Program 2026", "Archived Qirat Program recording from Flemingdon Musalla.", { recording: true, recordings: [{ label: "Listen to Qirat Program", href: "assets/qirat-program-2026.mp3" }] }),
    event("2026-02-03", "15th of Shaban", "Community audio recording from Flemingdon Musalla.", { recording: true, recordings: [{ label: "Listen to the recording", href: "assets/15th-of-shaban-2026.mp3" }] }),
    event("2026-02-28", "A Night With The Scholars", "After Taraweeh · 9:45 PM · Flemingdon Musalla. For ages 13+. Guest speakers: Sh Hassan Ali Sb, Ml Zaid Sb and Ml Junaid Jasat. The poster also lists tilawat, talks, Q&A, Kahoot, snacks and prizes.", { time: "9:45 PM", poster: "assets/academy-instagram/instagram-post-05.jpg" }),
    event("2026-03-02", "Ml Abdur Raheem Limbada Sb · After Asr Salah", "Archived recording from Flemingdon Musalla (LOK), Toronto.", { recording: true, recordings: [{ label: "Listen to the recording", href: "assets/ml-abdur-raheem-limbada-after-asr-2026.mp3" }] }),
    event("2026-03-04", "Sh. Hanif Sb · After Taraweeh", "Archived recording from Flemingdon Musalla (LOK), Toronto. Recording time supplied as 9:52:20 PM EST.", { time: "9:52 PM EST", recording: true, recordings: [{ label: "Listen to the recording", href: "assets/sh-hanif-after-taraweeh-2026-03-04.mp3" }] }),
    event("2026-03-05", "Sh. Hanif Sb · After Taraweeh", "Archived recording from Flemingdon Musalla (LOK), Toronto. Recording time supplied as 9:54:07 PM EST.", { time: "9:54 PM EST", recording: true, recordings: [{ label: "Listen to the recording", href: "assets/sh-hanif-after-taraweeh-2026.mp3" }] }),
    event("2026-03-13", "A Night With The Scholars", "After Taraweeh · 10:45 PM · Flemingdon Musalla. Guest speakers: Sh Hassan Ali Sb, Ml Muhammad Sb, Ml Zaid Sb and Ml Junaid. The poster lists lectures, tilawat, Q&A, Kahoot, snacks and prizes for ages 13+.", { time: "10:45 PM", poster: "assets/academy-instagram/instagram-post-09.jpg" }),
    event("2026-04-26", "Method of Performing Hajj · Hajj Seminar", "After Dhuhr · 1:45 PM · Flemingdon Musalla. Open to all and aimed at those intending Hajj or Umrah; the poster notes separate accommodation for sisters. The submitted recording titles are “Virtues and Prep” (Part 1) and “Umrah and Hajj” (Part 2).", { time: "1:45 PM", poster: "assets/academy-instagram/instagram-post-07.jpg", recordings: [{ label: "Listen · Hajj Seminar Part 1: Virtues and Prep", href: "assets/hajj-seminar-2026-part-1.mp3" }, { label: "Listen · Hajj Seminar Part 2: Umrah and Hajj", href: "assets/hajj-seminar-2026-part-2.mp3" }] }),
    event("2026-05-15", "LSL Youth Soccer registration deadline", "The Lantern Soccer League poster lists May 15 as the registration deadline for its June–August youth programme. Ages 6–10 and 11–15 · $70 per child.", { poster: "assets/academy-instagram/instagram-post-04.jpg", url: "https://goatmt.github.io/LSL/" }),
    event("2026-07-11", "LSL Second Annual Inter-Madrasa Tournament", "9 AM · Grenoble Public School Field, 9 Grenoble Dr, Toronto. The poster lists Lantern of Knowledge Academy, Galt Islamic Centre, Madinah Masjid, Islamic Society Toronto, Assalaam Institute, Islamic Foundation Toronto, Khairul Ummah Academy and Scarborough Muslim Association.", { time: "9 AM", poster: "assets/academy-instagram/instagram-post-08.jpg", url: "https://goatmt.github.io/LSL/" }),
    event("2026-09-18", "Annual Seerah Conference & Alim Class Jalsa", "After Isha Salah · 8:50 PM · Lantern of Knowledge Academy. Brothers-only event; refreshments are listed and the programme was to be live-streamed. Speakers: Shaykh Hanif Luharvi (D.B.) and Mawlana Zakariyya Patel (D.B.).", { time: "8:50 PM", poster: "assets/annual-seerah-conference-2026.png" }),
    event("2026-09-19", "Seerah Program 2026 · recording", "Archived Seerah programme recording from Flemingdon Musalla.", { recording: true, recordings: [{ label: "Listen to Seerah Program 2026", href: "assets/seerah-program-2026.mp3" }] }),
    event("2026-12-19", "Hifz Completion Ceremony", "After Isha Salah · 7:00 PM · 65 Musallah, 65 Thorncliffe Park Dr, East York, ON M4H 1L2. Food will be served. The poster names Shaykh Hanif Luharvi (D.B.) and Mufti Ismail Kotwal (D.B.) as guests of honour, and includes directions for the sisters’ entrance and parking.", { time: "7 PM", poster: "assets/hifz-completion-ceremony-2026.png", url: "https://65musalla.com/media" }),
  ];

  const schedules = [
    { id: "lsl-youth", title: "Lantern Soccer League youth programme", start: "2026-06-06", end: "2026-08-08", weekdays: [6], time: "Saturdays · 9:30 AM–12:30 PM", detail: "Ages 6–10 and 11–15 · $70 per child · Grenoble Public School Field, 9 Grenoble Dr, Toronto. Registration deadline: May 15, 2026.", poster: "assets/academy-instagram/instagram-post-04.jpg", url: "https://goatmt.github.io/LSL/" },
    { id: "summer-camp", title: "Kids Summer Camp", start: "2026-07-02", end: "2026-08-14", weekdays: [1, 2, 3, 4, 5], time: "Monday–Thursday · 10 AM–2 PM; Friday · 10 AM–12 PM", detail: "Ages 6–13 · $150. The poster lists arts and crafts, Qur’an class, field trips and Islamic stories at Lantern of Knowledge Academy.", poster: "assets/academy-instagram/instagram-post-03.jpg" },
    { id: "summer-hifz", title: "Summer Hifz for Boys", start: "2026-07-02", end: "2026-08-15", weekdays: [1, 2, 3, 4, 5], time: "Monday–Thursday · 9 AM–2:30 PM; Friday · 9 AM–12 PM", detail: "Ages 9+ · $150 · six-week Qur’an memorisation programme. The poster says students must be able to read the Qur’an.", poster: "assets/summer-hifz-boys-2026.png" },
  ];

  const dateFromKey = (key) => {
    const [year, month, day] = key.split("-").map(Number);
    return new Date(year, month - 1, day);
  };
  const dateKey = (date) => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
  const formatLongDate = (date) => new Intl.DateTimeFormat("en-CA", { weekday: "long", month: "long", day: "numeric", year: "numeric" }).format(date);
  const formatShortDate = (date) => new Intl.DateTimeFormat("en-CA", { month: "short", day: "numeric" }).format(date);
  const escapeHTML = (value) => String(value).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);

  const today = new Date();
  let visibleMonth = new Date(today.getFullYear(), today.getMonth(), 1);
  let selectedKey = dateKey(today);
  const years = new Set([today.getFullYear(), ...events.map((item) => dateFromKey(item.date).getFullYear()), 2026]);
  const firstYear = Math.min(...years) - 1;
  const lastYear = Math.max(...years) + 5;
  for (let year = firstYear; year <= lastYear; year += 1) years.add(year);
  [...years].sort((a, b) => a - b).forEach((year) => {
    const option = document.createElement("option");
    option.value = String(year);
    option.textContent = String(year);
    yearSelect.append(option);
  });
  yearSelect.value = String(visibleMonth.getFullYear());

  function schedulesForDate(date) {
    const key = dateKey(date);
    return schedules.filter((item) => key >= item.start && key <= item.end && item.weekdays.includes(date.getDay())).map((item) => ({ ...item, date: key, time: item.time, schedule: true }));
  }

  function itemsForDate(date) {
    const key = dateKey(date);
    return [...events.filter((item) => item.date === key), ...schedulesForDate(date)];
  }

  function eventMarkup(item) {
    const time = item.time ? `<span class="event-time">${escapeHTML(item.time)}</span>` : "";
    const poster = item.poster ? `<img class="event-poster" src="${escapeHTML(item.poster)}" alt="Poster for ${escapeHTML(item.title)}" loading="lazy">` : "";
    const recordingLinks = item.recordings?.length ? `<div class="event-recordings">${item.recordings.map((recording) => `<a href="${escapeHTML(recording.href)}">${escapeHTML(recording.label)} <span aria-hidden="true">↗</span></a>`).join("")}</div>` : "";
    const external = item.url ? `<a class="event-source-link" href="${escapeHTML(item.url)}" target="_blank" rel="noopener noreferrer">${item.url.includes("65musalla") ? "Open live stream" : "More information"} <span aria-hidden="true">↗</span></a>` : "";
    const badge = item.recording ? "Recording" : item.schedule ? "Programme day" : "Community event";
    return `<article class="event-detail-card">${poster}<div class="event-detail-copy"><span class="event-badge">${badge}</span>${time}<h4>${escapeHTML(item.title)}</h4><p>${escapeHTML(item.detail)}</p>${recordingLinks}${external}</div></article>`;
  }

  function renderSelectedDay() {
    const date = dateFromKey(selectedKey);
    const dailyItems = itemsForDate(date).sort((a, b) => (a.time || "").localeCompare(b.time || ""));
    selectedDateLabel.textContent = formatLongDate(date);
    selectedDayEvents.innerHTML = dailyItems.length
      ? dailyItems.map(eventMarkup).join("")
      : `<p class="calendar-empty">No dated events are listed for this day. Check the official Academy links for recent notices.</p>`;
    grid.querySelectorAll(".calendar-day").forEach((button) => {
      const selected = button.dataset.date === selectedKey;
      button.classList.toggle("is-selected", selected);
      if (selected) button.setAttribute("aria-current", "date");
      else button.removeAttribute("aria-current");
    });
  }

  function renderAgenda() {
    const year = visibleMonth.getFullYear();
    const month = visibleMonth.getMonth();
    const monthly = events.filter((item) => {
      const date = dateFromKey(item.date);
      return date.getFullYear() === year && date.getMonth() === month;
    }).map((item) => ({ ...item, date: item.date, agendaDate: dateFromKey(item.date) }));
    const monthStart = dateKey(new Date(year, month, 1));
    const monthEnd = dateKey(new Date(year, month + 1, 0));
    schedules.forEach((item) => {
      if (item.end < monthStart || item.start > monthEnd) return;
      const startDate = dateFromKey(item.start < monthStart ? monthStart : item.start);
      let firstInMonth = new Date(startDate);
      while (firstInMonth <= dateFromKey(monthEnd) && !item.weekdays.includes(firstInMonth.getDay())) firstInMonth.setDate(firstInMonth.getDate() + 1);
      if (firstInMonth <= dateFromKey(monthEnd)) monthly.push({ ...item, schedule: true, agendaDate: firstInMonth });
    });
    monthly.sort((a, b) => a.agendaDate - b.agendaDate || a.title.localeCompare(b.title));
    agendaCount.textContent = monthly.length ? `${monthly.length} listing${monthly.length === 1 ? "" : "s"}` : "No published dates";
    if (!monthly.length) {
      agenda.innerHTML = `<div class="agenda-empty"><span class="empty-mark" aria-hidden="true">✦</span><div><h4>No dated events listed for this month</h4><p>Browse another month or year, and check the Academy’s website and Instagram for new notices.</p><a href="https://www.instagram.com/lok.academy/" target="_blank" rel="noopener noreferrer">Visit Academy Instagram <span aria-hidden="true">↗</span></a></div></div>`;
      return;
    }
    agenda.innerHTML = monthly.map((item) => {
      const eventDate = item.agendaDate;
      const badge = item.recording ? "Recording" : item.schedule ? "Programme" : "Event";
      const dateDisplay = item.schedule ? `${formatShortDate(dateFromKey(item.start))}–${formatShortDate(dateFromKey(item.end))}` : formatShortDate(eventDate);
      const img = item.poster ? `<img src="${escapeHTML(item.poster)}" alt="" loading="lazy">` : `<span class="agenda-icon" aria-hidden="true">${item.recording ? "◖" : "✦"}</span>`;
      return `<button type="button" class="agenda-item" data-select-date="${escapeHTML(dateKey(eventDate))}">${img}<span class="agenda-item-copy"><span class="agenda-item-date">${escapeHTML(dateDisplay)} · ${badge}</span><strong>${escapeHTML(item.title)}</strong><span class="agenda-item-description">${escapeHTML(item.time || item.detail)}</span></span><span class="agenda-arrow" aria-hidden="true">→</span></button>`;
    }).join("");
    agenda.querySelectorAll("[data-select-date]").forEach((button) => button.addEventListener("click", () => {
      selectedKey = button.dataset.selectDate;
      renderCalendar();
    }));
  }

  function renderCalendar() {
    const year = visibleMonth.getFullYear();
    const month = visibleMonth.getMonth();
    monthLabel.textContent = new Intl.DateTimeFormat("en-CA", { month: "long", year: "numeric" }).format(visibleMonth);
    yearSelect.value = String(year);
    grid.innerHTML = "";
    const firstWeekday = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const cellCount = Math.ceil((firstWeekday + daysInMonth) / 7) * 7;
    for (let index = 0; index < cellCount; index += 1) {
      const day = index - firstWeekday + 1;
      if (day < 1 || day > daysInMonth) {
        const blank = document.createElement("span");
        blank.className = "calendar-blank";
        blank.setAttribute("aria-hidden", "true");
        grid.append(blank);
        continue;
      }
      const date = new Date(year, month, day);
      const dayItems = itemsForDate(date);
      const button = document.createElement("button");
      button.type = "button";
      button.className = `calendar-day${dayItems.length ? " has-events" : ""}`;
      button.dataset.date = dateKey(date);
      button.setAttribute("aria-label", `${formatLongDate(date)}${dayItems.length ? `, ${dayItems.map((item) => item.title).join("; ")}` : ", no listed events"}`);
      button.innerHTML = `<span class="calendar-day-number">${day}</span>${dayItems.length ? `<span class="day-event-markers" aria-hidden="true">${dayItems.slice(0, 3).map((item) => `<i class="${item.recording ? "recording-marker" : ""}"></i>`).join("")}</span><span class="day-event-count">${dayItems.length}</span>` : ""}`;
      button.addEventListener("click", () => { selectedKey = dateKey(date); renderSelectedDay(); });
      grid.append(button);
    }
    renderSelectedDay();
    renderAgenda();
  }

  previousButton.addEventListener("click", () => {
    visibleMonth = new Date(visibleMonth.getFullYear(), visibleMonth.getMonth() - 1, 1);
    selectedKey = dateKey(new Date(visibleMonth.getFullYear(), visibleMonth.getMonth(), 1));
    renderCalendar();
  });
  nextButton.addEventListener("click", () => {
    visibleMonth = new Date(visibleMonth.getFullYear(), visibleMonth.getMonth() + 1, 1);
    selectedKey = dateKey(new Date(visibleMonth.getFullYear(), visibleMonth.getMonth(), 1));
    renderCalendar();
  });
  yearSelect.addEventListener("change", () => {
    visibleMonth = new Date(Number(yearSelect.value), visibleMonth.getMonth(), 1);
    selectedKey = dateKey(visibleMonth);
    renderCalendar();
  });

  renderCalendar();
})();
