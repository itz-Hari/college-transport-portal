# College Transport Information Portal

Project link: https://college-transport-portal-plum.vercel.app/

A simple, static information portal that lets students and faculty look up
college bus routes, pickup points and pickup timings — with a working live
search/filter — no login, no backend, no database.

## Purpose

Students and faculty often need quick answers to:
- "Which bus goes near me?"
- "What time does my bus arrive at my pickup point?"
- "What's the full route for Bus 03?"

This portal answers all three from a single, easy-to-navigate website.

## Features

- **Home / Dashboard** — branding, a short intro, an "earliest pickups today"
  board, and quick-access cards to the three main sections.
- **Bus Routes** — every bus with its number, name, route, starting point,
  destination, seating capacity and an expandable stop-by-stop route line.
  Includes a route filter.
- **Pickup Points** — every pickup location, the bus that serves it and the
  pickup time, shown as a table on larger screens and as cards on mobile.
  Includes a bus filter.
- **Search Transport** — a single search box that matches bus number, bus
  name, route, starting point, destination, stops and pickup points, live,
  with no page reload. Combine it with the Route and Bus dropdown filters.
  Shows a "No results found" message when nothing matches, and a "Clear"
  button to reset. Matched text is highlighted in the results.
- Mobile navigation menu, active nav-link highlighting, and a fully
  responsive layout (tested conceptually at 320/375/768/1024/1440px).
- No login, no admin panel, no GPS/live tracking, no booking — this is an
  information portal only, by design.

## Technologies used

- HTML5
- CSS3 (custom, no framework, media queries for responsiveness)
- Vanilla JavaScript (no libraries, no build step)

## Folder structure

```
college-transport-portal/
│
├── index.html            Home / dashboard
├── routes.html            Bus Routes page
├── pickup-points.html    Pickup Points page
├── search.html            Search / Filter page
│
├── css/
│   └── style.css          All styling + responsive rules
│
├── js/
│   ├── data.js             ← Edit college info & transport data HERE
│   ├── app.js              Shared rendering, nav, and branding logic
│   └── search.js          Search/filter logic (search.html only)
│
├── assets/                 (reserved for any images/icons you add)
│
└── README.md
```

## How to run the project

1. Extract the ZIP file anywhere on your computer.
2. Open the `college-transport-portal` folder.
3. Double-click `index.html` to open it in your browser (Chrome, Edge,
   Firefox all work).
4. Use the navigation bar to move between Home, Bus Routes, Pickup Points
   and Search.

No server, no `npm install`, no internet connection required — everything
runs from the local files.

## How to change the college name / portal branding

Open `js/data.js` and edit the `CONFIG` object at the top of the file:

```js
const CONFIG = {
  collegeName: "Greenfield Institute of Technology",
  portalName: "Greenfield Transport Portal",
  shortDescription: "Everything you need to know about college buses…",
  contactEmail: "transport@greenfieldinstitute.edu",
  contactPhone: "+91 44 2345 6789",
  transportOfficeHours: "Mon–Sat, 8:00 AM – 6:00 PM",
};
```

Save the file and refresh the browser — every page updates automatically
because the HTML pulls this text in through `data-config` attributes.

## How to modify bus / route / pickup data

Still inside `js/data.js`:

- **Buses** — edit the `buses` array. Each bus needs `id`, `number`, `name`,
  `route`, `start`, `destination`, an ordered `stops` array (used to draw the
  route line and the stop list), and `capacity`.
- **Pickup points** — edit the `pickupPoints` array. Each entry needs `id`,
  `location`, `bus` (must match a bus's `number`) and `time` (format:
  `"7:00 AM"`).

Add, remove or edit entries freely — every page (Home stats, Bus Routes,
Pickup Points and Search) re-renders itself from these two arrays, so you
never need to edit the HTML by hand.

## Notes

This is an information portal only. It intentionally does **not** include
real-time GPS tracking, live bus tracking, online booking, login/admin
functionality — these are outside the scope of this project.
