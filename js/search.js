/* ============================================================
   search.js
   Live search across bus routes AND pickup points, plus two
   optional filters (route, bus). Runs entirely client-side —
   no page reload, no server.
   ============================================================ */

function highlight(text, query) {
  var safeText = escapeHtml(text);
  if (!query) return safeText;
  var safeQuery = query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  var re = new RegExp("(" + safeQuery + ")", "ig");
  return escapeHtml(text).replace(re, "<mark>$1</mark>");
}

function initSearchPage() {
  var input = qs("#searchInput");
  var routeSelect = qs("#routeFilter");
  var busSelect = qs("#busFilter");
  var clearBtn = qs("#clearSearch");
  var resultsWrap = qs("#searchResults");
  var resultsMeta = qs("#resultsMeta");

  // Populate filter dropdowns from the data itself, so adding a
  // bus in data.js automatically shows up here.
  var uniqueRoutes = Array.from(new Set(buses.map(function (b) { return b.route; }))).sort();
  uniqueRoutes.forEach(function (route) {
    var opt = document.createElement("option");
    opt.value = route;
    opt.textContent = route;
    routeSelect.appendChild(opt);
  });

  buses.forEach(function (bus) {
    var opt = document.createElement("option");
    opt.value = bus.number;
    opt.textContent = bus.number + " — " + bus.name;
    busSelect.appendChild(opt);
  });

  function readParamsFromURL() {
    var params = new URLSearchParams(window.location.search);
    if (params.get("q")) input.value = params.get("q");
    if (params.get("route")) routeSelect.value = params.get("route");
    if (params.get("bus")) busSelect.value = params.get("bus");
  }

  function matchesQuery(haystackParts, query) {
    if (!query) return true;
    var q = query.toLowerCase();
    return haystackParts.some(function (part) {
      return String(part).toLowerCase().indexOf(q) !== -1;
    });
  }

  function busMiniCardHTML(bus, query) {
    return (
      '<article class="bus-card" data-bus-id="' +
      bus.id +
      '">' +
      '<div class="bus-card-head">' +
      '<span class="bus-badge">' +
      highlight(bus.number, query) +
      "</span>" +
      "<div>" +
      "<h3>" +
      highlight(bus.name, query) +
      "</h3>" +
      '<div class="route-tag">' +
      highlight(bus.route, query) +
      "</div>" +
      "</div>" +
      "</div>" +
      '<div class="bus-card-body">' +
      '<div class="bus-endpoints">' +
      "<span>From <strong>" +
      highlight(bus.start, query) +
      "</strong></span>" +
      "<span>To <strong>" +
      highlight(bus.destination, query) +
      "</strong></span>" +
      "</div>" +
      routeLineHTML(bus.stops) +
      "</div>" +
      '<div class="bus-card-foot">' +
      '<span class="capacity">Seating capacity: ' +
      bus.capacity +
      "</span>" +
      "</div>" +
      "</article>"
    );
  }

  function pickupResultRowHTML(point, query) {
    return (
      "<tr>" +
      "<td>" +
      highlight(point.location, query) +
      "</td>" +
      '<td><span class="pill">' +
      highlight(point.bus, query) +
      "</span></td>" +
      '<td class="time-cell">' +
      escapeHtml(point.time) +
      "</td>" +
      "</tr>"
    );
  }

  function runSearch() {
    var query = input.value.trim();
    var routeValue = routeSelect.value;
    var busValue = busSelect.value;

    // keep the URL shareable / bookmarkable without reloading the page
    var params = new URLSearchParams();
    if (query) params.set("q", query);
    if (routeValue) params.set("route", routeValue);
    if (busValue) params.set("bus", busValue);
    var newUrl =
      window.location.pathname + (params.toString() ? "?" + params.toString() : "");
    window.history.replaceState({}, "", newUrl);

    var matchedBuses = buses.filter(function (bus) {
      if (routeValue && bus.route !== routeValue) return false;
      if (busValue && bus.number !== busValue) return false;
      return matchesQuery(
        [bus.number, bus.name, bus.route, bus.start, bus.destination].concat(bus.stops),
        query
      );
    });

    var matchedBusNumbers = matchedBuses.map(function (b) { return b.number; });

    var matchedPickups = pickupPoints.filter(function (point) {
      var pointBus = findBus(point.bus);
      if (routeValue && (!pointBus || pointBus.route !== routeValue)) return false;
      if (busValue && point.bus !== busValue) return false;
      return matchesQuery([point.location, point.bus], query);
    });

    // If filters are active but there's no free-text query, still
    // respect the filters (e.g. "show everything on Velachery Route").
    var totalResults = matchedBuses.length + matchedPickups.length;

    resultsMeta.innerHTML =
      "<span><strong>" +
      totalResults +
      "</strong> result" +
      (totalResults === 1 ? "" : "s") +
      (query ? ' for "' + escapeHtml(query) + '"' : "") +
      "</span>";

    if (!totalResults) {
      resultsWrap.innerHTML = noResultsHTML(
        "We couldn't find a bus, route or pickup point matching your search. " +
          "Try a location like \u201CTambaram\u201D or a bus like \u201CBus 01\u201D."
      );
      return;
    }

    var html = "";

    if (matchedBuses.length) {
      html +=
        '<div class="result-group"><h3>Bus routes (' +
        matchedBuses.length +
        ')</h3><div class="bus-grid">' +
        matchedBuses.map(function (b) { return busMiniCardHTML(b, query); }).join("") +
        "</div></div>";
    }

    if (matchedPickups.length) {
      html +=
        '<div class="result-group"><h3>Pickup points (' +
        matchedPickups.length +
        ')</h3><div class="table-wrap"><table class="pickup-table">' +
        "<thead><tr><th>Pickup location</th><th>Bus</th><th>Timing</th></tr></thead><tbody>" +
        matchedPickups.map(function (p) { return pickupResultRowHTML(p, query); }).join("") +
        "</tbody></table></div></div>";
    }

    resultsWrap.innerHTML = html;
    wireDetailsToggles(resultsWrap);
  }

  input.addEventListener("input", runSearch);
  routeSelect.addEventListener("change", runSearch);
  busSelect.addEventListener("change", runSearch);

  clearBtn.addEventListener("click", function () {
    input.value = "";
    routeSelect.value = "";
    busSelect.value = "";
    input.focus();
    runSearch();
  });

  readParamsFromURL();
  runSearch();
}

window.PAGE_INIT = initSearchPage;
