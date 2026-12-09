// Per-page search metadata. Plain JS (no JSX) so both the app and
// vite.config.js (build-time HTML generation) can import it.
// Keep titles ~50-60 chars and descriptions ~140-160 chars.
// Every title carries the brand "Dr. Saab" so Google ties all pages to it.

export const SITE_URL = "https://www.dr-saab.com";
export const SITE_NAME = "Dr. Saab";

export const PAGES = {
  "/": {
    title:
      "Dr. Saab | Panchayat Service-on-Wheels for EV, Drone, Battery & Inverter",
    description:
      "Dr. Saab brings post-sales service for EVs, drones, batteries and solar inverters to Panchayats and rural India: doorstep repairs, trained technicians and a mobile workshop on wheels.",
  },
  "/our-services": {
    title: "Dr. Saab Services | EV, Drone, Battery & Solar Inverter Repair",
    description:
      "Dr. Saab services: EV and e-rickshaw repair, drone battery support, battery testing and swapping, and solar inverter installation and maintenance at your doorstep.",
  },
  "/how-it-works": {
    title: "How Dr. Saab Works | Book, Doorstep Service & Digital Invoice",
    description:
      "See how Dr. Saab works: call or book online, our mobile team reaches you, diagnoses and repairs on site, and you get a digital invoice and follow-up support.",
  },
  "/panchayat-modal": {
    title: "Dr. Saab Panchayat Model | One Panchayat, One Dr. Saab",
    description:
      "The Dr. Saab Panchayat model: a mobile technical service workshop for EV, battery, drone and solar support in every Panchayat, creating local jobs in rural India.",
  },
  "/urban-partner": {
    title: "Dr. Saab Urban Partner | Organised EV & Battery Service in Cities",
    description:
      "Partner with Dr. Saab in urban areas to offer fast, organised and accessible EV, battery, drone and inverter service to customers in your city.",
  },
  "/franchise": {
    title: "Dr. Saab Franchise | Start a Service-on-Wheels Business",
    description:
      "Apply for a Dr. Saab franchise and become the Dr. Saab of your area: start an EV, drone, battery and solar service enterprise with training, equipment and support.",
  },
  "/support": {
    title: "Dr. Saab Support | Help, FAQs & Service Requests",
    description:
      "Get help from Dr. Saab: raise a service request, track support, read FAQs and reach our team for EV, drone, battery and inverter service.",
  },
  "/about-us": {
    title: "About Dr. Saab | Mechanic Ka Upgrade, Customer Ki Guarantee",
    description:
      "About Dr. Saab, an initiative by Techsmart Ventures Pvt Limited, upgrading local mechanics and bringing trusted EV, drone, battery and inverter service to rural India.",
  },
  "/contact-us": {
    title: "Contact Dr. Saab | Call +91 97283 95138",
    description:
      "Contact Dr. Saab for service bookings, franchise and partnership enquiries. Call +91 97283 95138 or send us a message.",
  },
};

export const NOT_FOUND = {
  title: "Page Not Found | Dr. Saab",
  description: "This page does not exist on Dr. Saab.",
};
