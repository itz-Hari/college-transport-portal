/* ============================================================
   app.js
   Shared helpers used across every page:
     - mobile navigation toggle + active link highlighting
     - injecting CONFIG text into the header/footer/hero
     - reusable render functions for bus cards & pickup rows
   Page-specific logic lives in the small <script> block at the
   bottom of each HTML file, and in js/search.js for the
   Search page.
   ============================================================ */

/* ---------- Small utilities ---------- */
function qs(selector, scope) {
  return (scope || document).querySelector(selector);
}

function qsa(selector, scope) {
  return Array.prototype.slice.call((scope || document).querySelectorAll(selector));
}

function escapeHtml(value) {
  return String(value == null ? "" : value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/** Converts "6:50 AM" -> minutes since midnight, for sorting. */
function timeToMinutes(timeStr) {
  var match = /^(\d{1,2}):(\d{2})\s*(AM|PM)$/i.exec(String(timeStr).trim());
  if (!match) return 24 * 60; // unknown times sort last
  var hours = parseInt(match[1], 10) % 12;
  var minutes = parseInt(match[2], 10);
  if (/PM/i.test(match[3])) hours += 12;
  return hours * 60 + minutes;
}

function findBus(numberOrName) {
  var needle = String(numberOrName).toLowerCase();
  return buses.find(function (b) {
    return b.number.toLowerCase() === needle || b.name.toLowerCase() === needle;
  });
}

/* ---------- Branding: fill every [data-config] element from CONFIG ---------- */
function applyConfigText() {
  qsa("[data-config]").forEach(function (el) {
    var key = el.getAttribute("data-config");
    if (Object.prototype.hasOwnProperty.call(CONFIG, key)) {
      el.textContent = CONFIG[key];
    }
  });

  qsa("[data-config-href]").forEach(function (el) {
    var key = el.getAttribute("data-config-href");
    if (key === "contactEmail") {
      el.setAttribute("href", "mailto:" + CONFIG.contactEmail);
    } else if (key === "contactPhone") {
      el.setAttribute("href", "tel:" + CONFIG.contactPhone.replace(/\s+/g, ""));
    }
  });

  var titleEl = qs("title");
  if (titleEl && titleEl.hasAttribute("data-config-title-suffix")) {
    titleEl.textContent =
      titleEl.getAttribute("data-config-title-suffix") + " · " + CONFIG.portalName;
  }

  var year = qs("#currentYear");
  if (year) year.textContent = new Date().getFullYear();
}

/* ---------- Navigation ---------- */
function setActiveNavLink() {
  var current = (document.body.getAttribute("data-page") || "").toLowerCase();
  qsa(".main-nav a").forEach(function (link) {
    var page = (link.getAttribute("data-nav") || "").toLowerCase();
    if (page && page === current) {
      link.classList.add("active");
      link.setAttribute("aria-current", "page");
    }
  });
}

function initMobileNav() {
  var toggle = qs(".nav-toggle");
  var nav = qs(".main-nav");
  if (!toggle || !nav) return;

  toggle.addEventListener("click", function () {
    var isOpen = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
  });

  // Close the mobile menu after choosing a link
  qsa("a", nav).forEach(function (link) {
    link.addEventListener("click", function () {
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });
}

/* ---------- Route line (the "journey" visual used on bus cards) ---------- */
function routeLineHTML(stops) {
  var parts = [];
  stops.forEach(function (stop, index) {
    var isFirst = index === 0;
    var isLast = index === stops.length - 1;
    var dotClass = "route-dot" + (isFirst ? " start" : isLast ? " end" : "");
    parts.push(
      '<span class="' + dotClass + '" data-stop="' + escapeHtml(stop) + '"></span>'
    );
    if (!isLast) {
      parts.push('<span class="seg" aria-hidden="true"></span>');
    }
  });
  return (
    '<div class="route-line" role="img" aria-label="Route: ' +
    escapeHtml(stops.join(" \u2192 ")) +
    '">' +
    parts.join("") +
    "</div>"
  );
}

/* ---------- Bus route card ---------- */
function busCardHTML(bus) {
  var stopsList = bus.stops
    .map(function (stop) {
      return "<li>" + escapeHtml(stop) + "</li>";
    })
    .join("");

  return (
    '<article class="bus-card" data-bus-id="' +
    bus.id +
    '">' +
    '<div class="bus-card-head">' +
    '<span class="bus-badge">' +
    escapeHtml(bus.number) +
    "</span>" +
    "<div>" +
    "<h3>" +
    escapeHtml(bus.name) +
    "</h3>" +
    '<div class="route-tag">' +
    escapeHtml(bus.route) +
    "</div>" +
    "</div>" +
    "</div>" +
    '<div class="bus-card-body">' +
    '<div class="bus-endpoints">' +
    "<span>From <strong>" +
    escapeHtml(bus.start) +
    "</strong></span>" +
    "<span>To <strong>" +
    escapeHtml(bus.destination) +
    "</strong></span>" +
    "</div>" +
    routeLineHTML(bus.stops) +
    "</div>" +
    '<div class="bus-card-foot">' +
    '<span class="capacity">Seating capacity: ' +
    bus.capacity +
    "</span>" +
    '<button type="button" class="details-toggle" aria-expanded="false">View stops</button>' +
    "</div>" +
    '<div class="bus-card-details">' +
    "<ol>" +
    stopsList +
    "</ol>" +
    "</div>" +
    "</article>"
  );
}

function renderBusGrid(list, container) {
  if (!container) return;
  if (!list.length) {
    container.innerHTML = noResultsHTML("No buses match your criteria.");
    return;
  }
  container.innerHTML = list.map(busCardHTML).join("");
  wireDetailsToggles(container);
}

function wireDetailsToggles(scope) {
  qsa(".details-toggle", scope).forEach(function (btn) {
    btn.addEventListener("click", function () {
      var details = btn.closest(".bus-card").querySelector(".bus-card-details");
      var isOpen = details.classList.toggle("open");
      btn.setAttribute("aria-expanded", isOpen ? "true" : "false");
      btn.textContent = isOpen ? "Hide stops" : "View stops";
    });
  });
}

/* ---------- Pickup points ---------- */
function pickupRowHTML(point) {
  return (
    "<tr>" +
    "<td>" +
    escapeHtml(point.location) +
    "</td>" +
    '<td><span class="pill">' +
    escapeHtml(point.bus) +
    "</span></td>" +
    '<td class="time-cell">' +
    escapeHtml(point.time) +
    "</td>" +
    "</tr>"
  );
}

function pickupCardHTML(point) {
  return (
    '<div class="pickup-card">' +
    "<div>" +
    '<div class="loc">' +
    escapeHtml(point.location) +
    "</div>" +
    '<div class="meta">' +
    escapeHtml(point.bus) +
    "</div>" +
    "</div>" +
    '<div class="time-cell">' +
    escapeHtml(point.time) +
    "</div>" +
    "</div>"
  );
}

function renderPickupList(list, tableBody, cardWrap) {
  if (!list.length) {
    var msg = noResultsHTML("No pickup points match your criteria.");
    if (tableBody) tableBody.closest(".table-wrap").outerHTML = "";
    if (cardWrap) cardWrap.innerHTML = msg;
    return;
  }
  if (tableBody) tableBody.innerHTML = list.map(pickupRowHTML).join("");
  if (cardWrap) cardWrap.innerHTML = list.map(pickupCardHTML).join("");
}

/* ---------- Shared "no results" block ---------- */
function noResultsHTML(message) {
  return (
    '<div class="no-results">' +
    '<div class="big" aria-hidden="true">&#128269;</div>' +
    "<strong>No results found</strong>" +
    "<p>" +
    escapeHtml(message || "Try a different keyword, or clear your search.") +
    "</p>" +
    "</div>"
  );
}

/* ---------- Boot ---------- */
document.addEventListener("DOMContentLoaded", function () {
  applyConfigText();
  setActiveNavLink();
  initMobileNav();

  // Each page defines window.PAGE_INIT before this script tag closes,
  // or after including it — either way we call it once the DOM is ready.
  if (typeof window.PAGE_INIT === "function") {
    window.PAGE_INIT();
  }
});
