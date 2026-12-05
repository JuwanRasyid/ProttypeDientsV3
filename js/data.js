// Dienst fake data. Everything here is demo data, not real people or money.
// Every page loads this file, so change a name or number here and it changes everywhere.

var DIENST = {
  // The student shown on the floating card on the Home page
  featuredStudent: {
    name: "Najwan R.",
    initials: "NR",
    badge: "Verified student",
    rating: 4.8,
    gigsDone: 12
  },

  // Student home (3a): numbers for an experienced student
  studentStats: {
    earnedThisMonth: 3450000,          // Rp 3,45 jt
    earnedChange: "+32% from last month",
    earnedByMonth: [                   // for the bar chart, in Rupiah
      { m: "Jul", v: 400000 }, { m: "Aug", v: 900000 }, { m: "Sep", v: 1200000 },
      { m: "Oct", v: 2100000 }, { m: "Nov", v: 2600000 }, { m: "Dec", v: 3450000 }
    ],
    rating: 4.8,
    reviews: 12,
    ratingSplit: [ { stars: 5, count: 9 }, { stars: 4, count: 3 }, { stars: 3, count: 0 } ],
    gigsDone: 12,
    onTime: "100% on time",
    gigsByMonth: [1, 2, 4, 6, 9, 12],  // running total Jul to Dec, for the line chart
    applicationsLeft: 7,
    applicationsPerWeek: 10
  },

  // The one active gig (dark panel on student home)
  activeGig: {
    title: "30s product video",
    client: "Kopi Senja",
    due: "18 Dec",
    price: 1200000,
    progress: 70
  },

  // Gig feed. "match" = how well it fits the student's skills (for Best matches)
  gigs: [
    { id: "coffee-logo", title: "Logo for a coffee shop", category: "Design", client: "Kopi Senja", city: "Tangerang",
      posted: "2h ago", postedOrder: 1, price: 750000, due: "12 Dec", deliverable: "Logo files (PNG, SVG, PDF)",
      tags: ["Logo", "Branding"], clientRating: 4.9, newClient: false, applicants: "5 to 10 applicants", match: 96,
      about: "We're opening our second outlet and want a fresh, simple logo that works on cups, bags and Instagram." },
    { id: "hima-poster", title: "Poster for a HIMA event", category: "Design", client: "HIMA IBM", city: "Jakarta",
      posted: "5h ago", postedOrder: 2, price: 250000, due: "10 Dec", deliverable: "1 A3 poster, PNG + PDF",
      tags: ["Poster", "Event"], clientRating: null, newClient: true, applicants: "Under 5 applicants", match: 91, firstGig: true,
      about: "A bright A3 poster for our campus seminar. We'll send the text, date and logos." },
    { id: "hima-recap", title: "Event recap video for HIMA", category: "Video", client: "HIMA IBM", city: "Jakarta",
      posted: "1 day ago", postedOrder: 3, price: 600000, due: "20 Dec", deliverable: "60s video, 9:16",
      tags: ["Video edit"], clientRating: null, newClient: true, applicants: "Under 5 applicants", match: 88,
      about: "Turn our raw event footage into a 60-second recap for Instagram Reels and TikTok." },
    { id: "ig-posts", title: "10 Instagram posts", category: "Design", client: "Rumah Batik Sari", city: "Bandung",
      posted: "2 days ago", postedOrder: 4, price: 900000, due: "20 Dec", deliverable: "10 post designs (1080 x 1350)",
      tags: ["Social media", "Design"], clientRating: 4.9, newClient: false, applicants: "6 applicants", match: 84,
      about: "Ten feed posts for our December batik collection, using our product photos and brand colours." },
    { id: "pitch-deck", title: "Pitch deck for a startup", category: "Slides", client: "Kebunku", city: "Jakarta",
      posted: "4 days ago", postedOrder: 6, price: 500000, due: "14 Dec", deliverable: "12 slides, PPTX + PDF",
      tags: ["Slides", "Startup"], clientRating: null, newClient: true, applicants: "4 applicants", match: 79,
      about: "Clean up and redesign our 12-slide pitch deck before a demo day. The content is ready." },
    { id: "menu-copy", title: "Menu descriptions for a cafe", category: "Writing", client: "Kopi Senja", city: "Tangerang",
      posted: "3 days ago", postedOrder: 5, price: 200000, due: "15 Dec", deliverable: "25 short menu descriptions (EN + ID)",
      tags: ["Writing", "Bilingual"], clientRating: 4.9, newClient: false, applicants: "Under 5 applicants", match: 72, firstGig: true,
      about: "Short, tasty descriptions for 25 menu items, in English and Bahasa Indonesia." }
  ]
};

// Helpers used by several pages
DIENST.rupiah = function (n) { return "Rp " + Math.round(n).toLocaleString("id-ID"); };
DIENST.rupiahShort = function (n) {
  if (n >= 1000000) return "Rp " + (n / 1000000).toLocaleString("id-ID", { maximumFractionDigits: 2 }) + " jt";
  if (n >= 1000) return "Rp " + Math.round(n / 1000) + "rb";
  return "Rp " + n;
};
DIENST.loadUser = function () {
  try { return JSON.parse(localStorage.getItem("dienstUser") || "null"); } catch (e) { return null; }
};
DIENST.initials = function (name) {
  return (name || "?").split(/\s+/).filter(Boolean).slice(0, 2).map(function (w) { return w.charAt(0).toUpperCase(); }).join("");
};
