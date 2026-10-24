/* ============================================================
   data.js
   ------------------------------------------------------------
   This is the ONLY file you need to edit to:
     1. Change the college name / portal name / description
     2. Add, remove or edit bus routes
     3. Add, remove or edit pickup points

   Every page reads from this file and renders itself
   automatically — you never need to touch the HTML to update
   the transport information.
   ============================================================ */

/* ----------------------------------------------------------
   1. COLLEGE / PORTAL CONFIGURATION
   Change the values below to customise the whole website.
---------------------------------------------------------- */
const CONFIG = {
  collegeName: "Greenfield Institute of Technology",
  portalName: "Greenfield Transport Portal",
  shortDescription:
    "Everything you need to know about college buses — routes, pickup points and timings — in one place.",
  contactEmail: "transport@greenfieldinstitute.edu",
  contactPhone: "+91 44 2345 6789",
  transportOfficeHours: "Mon–Sat, 8:00 AM – 6:00 PM",
};

/* ----------------------------------------------------------
   2. BUS ROUTES
   Add a new object to this array to add a new bus.
   "stops" is an ordered list of the major stops along the
   route, used to draw the route line on the Bus Routes page.
---------------------------------------------------------- */
const buses = [
  {
    id: 1,
    number: "Bus 01",
    name: "Tambaram Express",
    route: "Tambaram Route",
    start: "Tambaram",
    destination: "College",
    stops: ["Tambaram", "Chromepet", "Pallavaram", "College"],
    capacity: 52,
  },
  {
    id: 2,
    number: "Bus 02",
    name: "Chromepet Shuttle",
    route: "Chromepet Route",
    start: "Chromepet",
    destination: "College",
    stops: ["Chromepet", "Pallavaram", "College"],
    capacity: 45,
  },
  {
    id: 3,
    number: "Bus 03",
    name: "Velachery Link",
    route: "Velachery Route",
    start: "Velachery",
    destination: "College",
    stops: ["Velachery", "Guindy", "Saidapet", "College"],
    capacity: 52,
  },
  {
    id: 4,
    number: "Bus 04",
    name: "Tnagar Connector",
    route: "T. Nagar Route",
    start: "T. Nagar",
    destination: "College",
    stops: ["T. Nagar", "Saidapet", "Guindy", "College"],
    capacity: 48,
  },
  {
    id: 5,
    number: "Bus 05",
    name: "Adyar Coastal",
    route: "Adyar Route",
    start: "Adyar",
    destination: "College",
    stops: ["Adyar", "Thiruvanmiyur", "Velachery", "College"],
    capacity: 40,
  },
  {
    id: 6,
    number: "Bus 06",
    name: "Porur Highway Rider",
    route: "Porur Route",
    start: "Porur",
    destination: "College",
    stops: ["Porur", "Vadapalani", "Koyambedu", "College"],
    capacity: 52,
  },
  {
    id: 7,
    number: "Bus 07",
    name: "Ambattur Loop",
    route: "Ambattur Route",
    start: "Ambattur",
    destination: "College",
    stops: ["Ambattur", "Koyambedu", "Vadapalani", "College"],
    capacity: 45,
  },
  {
    id: 8,
    number: "Bus 08",
    name: "Tambaram West Feeder",
    route: "Tambaram West Route",
    start: "Selaiyur",
    destination: "College",
    stops: ["Selaiyur", "Tambaram", "Chromepet", "College"],
    capacity: 35,
  },
  {
    id: 9,
    number: "Bus 09",
    name: "Perungudi OMR Express",
    route: "OMR Route",
    start: "Perungudi",
    destination: "College",
    stops: ["Perungudi", "Thoraipakkam", "Velachery", "College"],
    capacity: 48,
  },
  {
    id: 10,
    number: "Bus 10",
    name: "Anna Nagar Runner",
    route: "Anna Nagar Route",
    start: "Anna Nagar",
    destination: "College",
    stops: ["Anna Nagar", "Koyambedu", "Vadapalani", "College"],
    capacity: 52,
  },
];

/* ----------------------------------------------------------
   3. PICKUP POINTS
   Add a new object to this array to add a new pickup point.
   "bus" must match a "number" value from the buses array
   above so the two pages stay linked correctly.
---------------------------------------------------------- */
const pickupPoints = [
  { id: 1, location: "Tambaram Bus Stand", bus: "Bus 01", time: "6:50 AM" },
  { id: 2, location: "Chromepet Signal", bus: "Bus 01", time: "7:05 AM" },
  { id: 3, location: "Pallavaram Bridge", bus: "Bus 01", time: "7:15 AM" },
  { id: 4, location: "Chromepet Railway Station", bus: "Bus 02", time: "7:00 AM" },
  { id: 5, location: "Pallavaram Bridge", bus: "Bus 02", time: "7:10 AM" },
  { id: 6, location: "Velachery Main Road", bus: "Bus 03", time: "6:55 AM" },
  { id: 7, location: "Guindy Race Course", bus: "Bus 03", time: "7:10 AM" },
  { id: 8, location: "Saidapet Bus Depot", bus: "Bus 03", time: "7:20 AM" },
  { id: 9, location: "T. Nagar Panagal Park", bus: "Bus 04", time: "6:45 AM" },
  { id: 10, location: "Saidapet Bus Depot", bus: "Bus 04", time: "6:58 AM" },
  { id: 11, location: "Guindy Race Course", bus: "Bus 04", time: "7:08 AM" },
  { id: 12, location: "Adyar Signal", bus: "Bus 05", time: "6:50 AM" },
  { id: 13, location: "Thiruvanmiyur Beach Road", bus: "Bus 05", time: "7:00 AM" },
  { id: 14, location: "Velachery Main Road", bus: "Bus 05", time: "7:12 AM" },
  { id: 15, location: "Porur Junction", bus: "Bus 06", time: "6:40 AM" },
  { id: 16, location: "Vadapalani Signal", bus: "Bus 06", time: "6:55 AM" },
  { id: 17, location: "Koyambedu Bus Terminus", bus: "Bus 06", time: "7:05 AM" },
  { id: 18, location: "Ambattur OT Bus Stand", bus: "Bus 07", time: "6:35 AM" },
  { id: 19, location: "Koyambedu Bus Terminus", bus: "Bus 07", time: "6:55 AM" },
  { id: 20, location: "Vadapalani Signal", bus: "Bus 07", time: "7:05 AM" },
  { id: 21, location: "Selaiyur Main Road", bus: "Bus 08", time: "6:45 AM" },
  { id: 22, location: "Tambaram Bus Stand", bus: "Bus 08", time: "6:58 AM" },
  { id: 23, location: "Chromepet Signal", bus: "Bus 08", time: "7:10 AM" },
  { id: 24, location: "Perungudi OMR Signal", bus: "Bus 09", time: "6:50 AM" },
  { id: 25, location: "Thoraipakkam Junction", bus: "Bus 09", time: "7:00 AM" },
  { id: 26, location: "Velachery Main Road", bus: "Bus 09", time: "7:15 AM" },
  { id: 27, location: "Anna Nagar Roundtana", bus: "Bus 10", time: "6:45 AM" },
  { id: 28, location: "Koyambedu Bus Terminus", bus: "Bus 10", time: "6:58 AM" },
  { id: 29, location: "Vadapalani Signal", bus: "Bus 10", time: "7:08 AM" },
];
