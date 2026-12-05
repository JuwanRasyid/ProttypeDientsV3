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

  // The one active gig (dark panel on student home, My gigs, Deliver work)
  activeGig: {
    id: "product-video",
    title: "30s product video",
    client: "Kopi Senja",
    started: "2 Dec",
    due: "18 Dec",
    price: 1200000,
    progress: 70,
    deliverable: "30s video, 9:16 and 1:1, MP4",
    brief: "A 30-second video for our new iced palm sugar latte. Fun, fast cuts, our new logo at the end."
  },

  // Clients (shown on Gig detail, "About the client")
  clients: {
    "Kopi Senja": { city: "Tangerang", type: "Coffee shop", rating: 4.9, reviews: 3, posted: 12, hired: 9, since: "Oct 2026",
      about: "A local coffee shop in BSD with two outlets. They hire students for logos, menus and short videos." },
    "HIMA IBM": { city: "Jakarta", type: "Student association", rating: null, reviews: 0, posted: 2, hired: 0, since: "Nov 2026",
      about: "The student association of International Business Management at BINUS." },
    "Rumah Batik Sari": { city: "Bandung", type: "Batik shop (UMKM)", rating: 4.9, reviews: 7, posted: 9, hired: 7, since: "Oct 2026",
      about: "A family batik shop that sells online. They need fresh social media content every month." },
    "Kebunku": { city: "Jakarta", type: "Startup", rating: null, reviews: 0, posted: 1, hired: 0, since: "Dec 2026",
      about: "An urban farming startup that sells grow kits for small apartments." },
    "Rina & Bayu": { city: "Bekasi", type: "Personal project", rating: null, reviews: 0, posted: 1, hired: 0, since: "Dec 2026",
      about: "A couple getting married in January who want a simple, pretty digital invitation." },
    "Lensa Studio": { city: "Jakarta", type: "Photo studio", rating: 4.7, reviews: 5, posted: 7, hired: 5, since: "Oct 2026",
      about: "A small photo studio with a YouTube channel about photography tips." },
    "Warung Bu Tini": { city: "Depok", type: "Catering (UMKM)", rating: null, reviews: 0, posted: 2, hired: 0, since: "Dec 2026",
      about: "Home catering for offices and events. Bu Tini wants to start selling on TikTok." },
    "Jalanin": { city: "Yogyakarta", type: "Travel startup", rating: 4.8, reviews: 4, posted: 6, hired: 4, since: "Oct 2026",
      about: "A travel startup that runs small group trips around Java for students." }
  },

  // Gig feed. "match" = how well it fits the student's skills (for Best matches)
  gigs: [
    { id: "coffee-logo", title: "Logo for a coffee shop", category: "Design", client: "Kopi Senja", city: "Tangerang",
      posted: "2h ago", postedOrder: 1, price: 750000, due: "12 Dec", deliverable: "Logo files (PNG, SVG, PDF)",
      tags: ["Logo", "Branding"], clientRating: 4.9, newClient: false, applicants: "5 to 10 applicants", match: 96,
      about: "We're opening our second outlet and want a fresh, simple logo that works on cups, bags and Instagram.",
      brief: ["Main logo + a small icon version", "Works in one colour (for stamps and cups)", "PNG, SVG and PDF files", "1 free revision"] },
    { id: "hima-poster", title: "Poster for a HIMA event", category: "Design", client: "HIMA IBM", city: "Jakarta",
      posted: "5h ago", postedOrder: 2, price: 250000, due: "10 Dec", deliverable: "1 A3 poster, PNG + PDF",
      tags: ["Poster", "Event"], clientRating: null, newClient: true, applicants: "Under 5 applicants", match: 91, firstGig: true,
      about: "A bright A3 poster for our campus seminar. We'll send the text, date and logos.",
      brief: ["1 A3 poster for print", "1 Instagram size version (1080 x 1350)", "PNG + PDF", "1 free revision"] },
    { id: "wedding-invite", title: "Digital wedding invitation", category: "Design", client: "Rina & Bayu", city: "Bekasi",
      posted: "6h ago", postedOrder: 3, price: 350000, due: "16 Dec", deliverable: "1 invite (IG story + WhatsApp size)",
      tags: ["Invitation", "Canva"], clientRating: null, newClient: true, applicants: "Under 5 applicants", match: 89, firstGig: true,
      about: "A soft, elegant digital invitation for our wedding in January. Sage green and cream, with a small map.",
      brief: ["Story size (1080 x 1920) + square size", "Names, date, place and a map link", "Canva link so we can fix small typos", "1 free revision"] },
    { id: "hima-recap", title: "Event recap video for HIMA", category: "Video", client: "HIMA IBM", city: "Jakarta",
      posted: "1 day ago", postedOrder: 5, price: 600000, due: "20 Dec", deliverable: "60s video, 9:16",
      tags: ["Video edit"], clientRating: null, newClient: true, applicants: "Under 5 applicants", match: 88,
      about: "Turn our raw event footage into a 60-second recap for Instagram Reels and TikTok.",
      brief: ["60s vertical video (9:16)", "Music without copyright problems", "Subtitles for the speeches", "1 free revision"] },
    { id: "yt-thumbs", title: "5 YouTube thumbnails", category: "Design", client: "Lensa Studio", city: "Jakarta",
      posted: "1 day ago", postedOrder: 6, price: 300000, due: "13 Dec", deliverable: "5 thumbnails, 1280 x 720",
      tags: ["Thumbnail", "YouTube"], clientRating: 4.7, newClient: false, applicants: "8 applicants", match: 86,
      about: "Bold, clickable thumbnails for our next five photography tip videos. We send the photos and titles.",
      brief: ["5 thumbnails at 1280 x 720", "Same style for all five", "PNG + editable file", "1 free revision"] },
    { id: "ig-posts", title: "10 Instagram posts", category: "Design", client: "Rumah Batik Sari", city: "Bandung",
      posted: "2 days ago", postedOrder: 7, price: 900000, due: "20 Dec", deliverable: "10 post designs (1080 x 1350)",
      tags: ["Social media", "Design"], clientRating: 4.9, newClient: false, applicants: "6 applicants", match: 84,
      about: "Ten feed posts for our December batik collection, using our product photos and brand colours.",
      brief: ["10 feed posts (1080 x 1350)", "Uses our product photos and colours", "Short captions in Bahasa Indonesia", "1 free revision"] },
    { id: "tiktok-catering", title: "TikTok edits for a catering business", category: "Video", client: "Warung Bu Tini", city: "Depok",
      posted: "3h ago", postedOrder: 4, price: 450000, due: "17 Dec", deliverable: "3 TikTok videos, 15 to 30s",
      tags: ["TikTok", "Video edit"], clientRating: null, newClient: true, applicants: "Under 5 applicants", match: 83, firstGig: true,
      about: "Bu Tini filmed her cooking on her phone. Make three short, fun TikToks that make people hungry.",
      brief: ["3 vertical videos, 15 to 30 seconds", "Trending-style cuts and text on screen", "MP4 files", "1 free revision"] },
    { id: "company-slides", title: "Company profile slides", category: "Slides", client: "Jalanin", city: "Yogyakarta",
      posted: "2 days ago", postedOrder: 8, price: 650000, due: "22 Dec", deliverable: "15 slides, PPTX + PDF",
      tags: ["Slides", "Branding"], clientRating: 4.8, newClient: false, applicants: "5 applicants", match: 81,
      about: "A 15-slide company profile we can send to campuses and partners. Text and photos are ready.",
      brief: ["15 slides in our brand colours", "PPTX (editable) + PDF", "Simple icons and charts", "1 free revision"] },
    { id: "pitch-deck", title: "Pitch deck for demo day", category: "Slides", client: "Kebunku", city: "Jakarta",
      posted: "4 days ago", postedOrder: 10, price: 500000, due: "14 Dec", deliverable: "12 slides, PPTX + PDF",
      tags: ["Slides", "Startup"], clientRating: null, newClient: true, applicants: "4 applicants", match: 79,
      about: "Clean up and redesign our 12-slide pitch deck before a demo day. The content is ready.",
      brief: ["Redesign 12 existing slides", "Clear charts for our numbers", "PPTX + PDF", "1 free revision"] },
    { id: "subtitles", title: "English subtitles for a 10-min video", category: "Writing", client: "Jalanin", city: "Yogyakarta",
      posted: "2 days ago", postedOrder: 9, price: 400000, due: "19 Dec", deliverable: "English subtitles (.srt)",
      tags: ["Subtitles", "English"], clientRating: 4.8, newClient: false, applicants: "Under 5 applicants", match: 77,
      about: "Translate and time English subtitles for our 10-minute trip video. The script in Bahasa is ready.",
      brief: ["Translated English subtitles", "Timed .srt file", "Natural, casual English", "1 free revision"] },
    { id: "menu-copy", title: "Menu descriptions for a cafe", category: "Writing", client: "Kopi Senja", city: "Tangerang",
      posted: "3 days ago", postedOrder: 11, price: 200000, due: "15 Dec", deliverable: "25 short menu descriptions (EN + ID)",
      tags: ["Writing", "Bilingual"], clientRating: 4.9, newClient: false, applicants: "Under 5 applicants", match: 72, firstGig: true,
      about: "Short, tasty descriptions for 25 menu items, in English and Bahasa Indonesia.",
      brief: ["25 descriptions, max 15 words each", "English + Bahasa Indonesia", "Google Doc", "1 free revision"] },
    { id: "sales-sheet", title: "Tidy up a sales spreadsheet", category: "Other", client: "Warung Bu Tini", city: "Depok",
      posted: "5 days ago", postedOrder: 12, price: 350000, due: "15 Dec", deliverable: "1 clean Excel file + 1 chart",
      tags: ["Excel", "Data"], clientRating: null, newClient: true, applicants: "Under 5 applicants", match: 70,
      about: "Six months of orders typed by hand. Clean it up and make one simple chart of sales per month.",
      brief: ["One clean, sorted Excel file", "Total sales per month", "1 simple chart", "1 free revision"] }
  ],

  // My gigs: applications sent this week (3 used, so 7 of 10 left)
  applications: [
    { gigId: "ig-posts", applied: "3 Dec", status: "shortlisted", note: "Rumah Batik Sari wants to see a batik sample. Check Messages." },
    { gigId: "pitch-deck", applied: "4 Dec", status: "sent", note: "Waiting for Kebunku to look at applications." },
    { gigId: "yt-thumbs", applied: "2 Dec", status: "closed", note: "Lensa Studio picked another student this time." }
  ],

  // Finished gigs: work history on the profile, each one has a certificate
  completed: [
    { id: "menu-teaser", title: "15s menu teaser video", client: "Kopi Senja", delivered: "18 Nov 2026", month: "Nov 2026", price: 650000,
      rating: 5.0, cert: "DN-0142", quote: "Fast, creative and easy to talk to. Our teaser got 3x more views than usual.", kind: "video" },
    { id: "startup-deck", title: "Pitch deck for a startup", client: "Tumbuh.id", delivered: "28 Nov 2026", month: "Nov 2026", price: 800000,
      rating: 5.0, cert: "DN-0151", quote: "Clean slides, and he fixed a chart we didn't even notice was wrong.", kind: "slides" },
    { id: "seminar-carousel", title: "Instagram carousel for a seminar", client: "HIMA Akuntansi", delivered: "21 Oct 2026", month: "Oct 2026", price: 300000,
      rating: 5.0, cert: "DN-0098", quote: "Looked very professional. The seminar was full!", kind: "design" },
    { id: "travel-brochure", title: "Travel agency brochure", client: "Jalan Terus Travel", delivered: "9 Oct 2026", month: "Oct 2026", price: 450000,
      rating: 4.0, cert: "DN-0087", quote: "Nice design. We needed one revision on the prices page.", kind: "design" }
  ],

  // Messages (5a)
  chats: [
    { id: "kopi-senja", name: "Kopi Senja", gig: "30s product video", unread: true, time: "10:24",
      messages: [
        { from: "them", text: "Hi Najwan! How is the video going?", time: "Yesterday" },
        { from: "me", text: "Almost done, about 70%. I'll send a first cut tomorrow.", time: "Yesterday" },
        { from: "them", text: "Great. Could you put our new logo at the end? I'll send the file here.", time: "10:24" }
      ],
      replies: ["Perfect, thank you!", "Sounds good. Can't wait to see it.", "Nice, we'll post it this weekend."] },
    { id: "batik-sari", name: "Rumah Batik Sari", gig: "10 Instagram posts (your application)", unread: true, time: "09:02",
      messages: [
        { from: "them", text: "Hi! We liked your portfolio. Could you show us one batik-themed sample before we decide?", time: "09:02" }
      ],
      replies: ["Thank you! We'll look at it today.", "Nice, that looks like our style. We'll let you know soon."] },
    { id: "hima-ibm", name: "HIMA IBM", gig: "Poster for a HIMA event", unread: false, time: "Mon",
      messages: [
        { from: "me", text: "Hi, I'd love to do the poster. Is the seminar date fixed?", time: "Mon" },
        { from: "them", text: "Yes, 14 December at BINUS Anggrek. We'll send the text tomorrow.", time: "Mon" }
      ],
      replies: ["Okay noted!", "Thanks, we'll check and get back to you."] },
    { id: "dienst-team", name: "Dienst team", gig: "Welcome", unread: false, time: "1 Dec",
      messages: [
        { from: "them", text: "Welcome to Dienst! Your BINUS email is verified, so you now have the Verified student badge.", time: "1 Dec" },
        { from: "them", text: "Tip: gigs tagged \"Good first gig\" are small and quick. Great for your first review.", time: "1 Dec" }
      ],
      replies: ["Thanks for your message! The team replies within 1 working day."] }
  ],

  // Surveys tab (3e)
  surveyStats: { earned: 85000, quality: 98, done: 17 },
  surveys: [
    { id: "genz-coffee", title: "Gen Z coffee habits", type: "Thesis", minutes: 8, spots: "42 of 100 spots left", pay: 5000,
      questions: [
        { q: "How often do you buy coffee outside?", options: ["Every day", "A few times a week", "Once a week", "Almost never"] },
        { q: "What matters most when you choose a coffee shop?", options: ["Price", "Taste", "Place to study", "Instagram-worthy"] },
        { q: "Check question: please choose \"Blue\".", options: ["Red", "Blue", "Green", "Yellow"], check: 1 }
      ] },
    { id: "ewallet", title: "E-wallet use among students", type: "Business research", minutes: 10, spots: "18 spots left", pay: 7500,
      questions: [
        { q: "Which e-wallet do you use most?", options: ["GoPay", "OVO", "DANA", "ShopeePay"] },
        { q: "What do you mostly pay for with it?", options: ["Food", "Transport", "Online shopping", "Splitting bills"] },
        { q: "Check question: what is 2 + 3?", options: ["4", "5", "6", "7"], check: 1 }
      ] },
    { id: "food-app", title: "Campus food delivery app", type: "Startup", minutes: 12, spots: "60 spots left", pay: 10000,
      questions: [
        { q: "How do you usually get lunch on campus?", options: ["Canteen", "Delivery app", "Bring from home", "Skip lunch"] },
        { q: "How much would you pay for delivery inside campus?", options: ["Free only", "Rp 2.000", "Rp 5.000", "Rp 8.000+"] },
        { q: "Check question: please choose \"Wednesday\".", options: ["Monday", "Wednesday", "Friday", "Sunday"], check: 1 }
      ] },
    { id: "sleep-study", title: "Sleep and study habits", type: "Thesis", minutes: 6, spots: "75 spots left", pay: 5000,
      questions: [
        { q: "How many hours do you sleep on a normal night?", options: ["Under 5", "5 to 6", "7 to 8", "More than 8"] },
        { q: "When do you study best?", options: ["Morning", "Afternoon", "Evening", "After midnight"] },
        { q: "Check question: please choose \"Cat\".", options: ["Dog", "Bird", "Cat", "Fish"], check: 2 }
      ] },
    { id: "thrift", title: "Thrift shopping on Instagram", type: "Business research", minutes: 9, spots: "30 spots left", pay: 7500,
      questions: [
        { q: "Have you bought thrift clothes online?", options: ["Yes, often", "A few times", "Once", "Never"] },
        { q: "What stops you from buying thrift online?", options: ["Wrong size", "Bad condition", "Slow reply", "Nothing"] },
        { q: "Check question: please choose \"Yes\".", options: ["No", "Maybe", "Yes", "Not sure"], check: 2 }
      ] }
  ],

  // Student profile (5d)
  profile: {
    headline: "Designer: pitch decks, brochures & video",
    place: "Verified student · BINUS · Tangerang",
    about: "International Business student at BINUS. I make clean pitch decks, brochures and short videos for small businesses and student orgs. I reply fast and I always deliver on time.",
    skills: ["Canva", "PowerPoint", "Video edit", "CapCut", "Figma"],
    education: "BINUS University · International Business · Semester 3",
    certificates: 12,
    memberSince: "Sep 2026"
  },

  // ---------- Client side (people who hire) ----------
  // One client account; "clientType" only changes labels: personal | business | company.
  clientTypes: {
    personal: { label: "Personal", long: "Hiring for myself" },
    business: { label: "Small business / org", long: "Small business or student org" },
    company: { label: "Company", long: "Company account" }
  },

  // Client home (4a) for a small business (demo: Kopi Senja)
  clientHome: {
    stats: { activeGigs: 3, spentThisMonth: 2100000, hired: 9, rating: 4.9, reviews: 3 },
    gigs: [
      { status: "open", title: "10 Instagram posts", posted: "2 days ago", price: 900000, due: "20 Dec",
        applicants: 6, messaged: 2, hiredCount: 0 },
      { status: "progress", title: "30s product video", student: "Najwan R.", studentRating: 4.8, price: 1200000, due: "18 Dec", progress: 70, chat: "najwan" },
      { status: "delivered", title: "Pitch deck", student: "Sari W.", studentRating: 4.5, price: 500000, due: "14 Dec", delivered: "4 Dec", chat: "sari" }
    ]
  },

  // Client home for a company (demo: a made-up company, not a real brand)
  companyHome: {
    stats: { activeGigs: 3, spentThisMonth: 4300000, hired: 14, rating: 4.8, reviews: 6 },
    gigs: [
      { status: "open", title: "Social media kit for campus hiring week", posted: "1 day ago", price: 1500000, due: "22 Dec",
        applicants: 14, messaged: 3, hiredCount: 0 },
      { status: "progress", title: "60s product explainer video", student: "Najwan R.", studentRating: 4.8, price: 2000000, due: "19 Dec", progress: 40, chat: "najwan" },
      { status: "delivered", title: "Translate onboarding guide to English", student: "Sari W.", studentRating: 4.5, price: 800000, due: "12 Dec", delivered: "4 Dec", chat: "sari" }
    ]
  },

  // Applicants for the client's open gig (4d). All made up.
  applicants: [
    { id: "najwan", name: "Najwan R.", uni: "BINUS", major: "International Business", city: "Tangerang", rating: 4.8, gigs: 12, onTime: 100,
      badge: "Verified student", top: true, applied: "2 days ago", skills: ["Canva", "PowerPoint", "Video edit", "CapCut", "Figma"],
      headline: "Designer: pitch decks, brochures & video",
      pitch: "I've made feed posts for 3 local brands, like the Instagram carousel for HIMA Akuntansi. I can send the first 3 posts in 4 days so you can check the style early." },
    { id: "dimas", name: "Dimas A.", uni: "BINUS", major: "Visual Communication Design", city: "Jakarta", rating: null, gigs: 0, onTime: null,
      badge: "Verified student", newTalent: true, applied: "1 day ago", skills: ["Illustrator", "Photoshop", "Canva"],
      headline: "Illustration and social media design",
      pitch: "I'm new on Dienst, but I design the posts for my HIMA every week. I reply fast and I'd love this to be my first gig." },
    { id: "sari", name: "Sari W.", uni: "Universitas Indonesia", major: "Communication", city: "Depok", rating: 4.5, gigs: 3, onTime: 100,
      badge: "Verified student", applied: "2 days ago", skills: ["Copywriting", "Canva", "English"],
      headline: "Social media content and copywriting",
      pitch: "I write and design posts together, so the captions match the pictures. I can also write the captions in English and Bahasa." },
    { id: "kevin", name: "Kevin T.", uni: "Universitas Tarumanagara", major: "Visual Communication Design", city: "Jakarta", rating: 4.9, gigs: 7, onTime: 100,
      badge: "Verified student", applied: "1 day ago", skills: ["Figma", "Photoshop", "Branding"],
      headline: "Brand and feed design",
      pitch: "Feed design is my favourite work. I'll make a simple style guide first, so all posts look like one family." },
    { id: "aulia", name: "Aulia P.", uni: "Universitas Padjadjaran", major: "Business Administration", city: "Bandung", rating: 4.7, gigs: 5, onTime: 80,
      badge: "Verified student", applied: "20 hours ago", skills: ["Canva", "Content planning"],
      headline: "Content planner for small brands",
      pitch: "I'm from Bandung and I know local brands well. I'll plan the 10 posts as a calendar before I design them." },
    { id: "bagas", name: "Bagas R.", uni: "SMK Multimedia", major: "Graduate 18+", city: "Bekasi", rating: null, gigs: 1, onTime: 100,
      badge: "Verified graduate", applied: "5 hours ago", skills: ["Photoshop", "Lightroom"],
      headline: "Photo editing and simple design",
      pitch: "I can edit your product photos so the colours look the same in every post, then add text and your logo." }
  ],

  // What the student says about the client after the client's review (5b, demo)
  studentReviewOfClient: "Clear brief, fast feedback and paid on time. Would work with them again!",

  // Messages for clients (5a): chats with students
  clientChats: [
    { id: "najwan", name: "Najwan R.", gig: "In-progress gig", unread: true, time: "10:31",
      messages: [
        { from: "me", text: "Hi Najwan, how is it going?", time: "Yesterday" },
        { from: "them", text: "Almost done, about 70%. I'll send a first cut tomorrow!", time: "Yesterday" },
        { from: "them", text: "Quick question: should the new logo be at the start or the end?", time: "10:31" }
      ],
      replies: ["Got it, thank you!", "Okay, I'll update it today.", "Sounds good, I'll send it soon."] },
    { id: "sari", name: "Sari W.", gig: "Delivered gig", unread: true, time: "09:15",
      messages: [
        { from: "them", text: "Hi! I've delivered the files. Let me know if you want any changes, you get 1 free revision.", time: "09:15" }
      ],
      replies: ["Thank you! Happy to fix anything.", "Noted, I'll do the revision by tomorrow."] },
    { id: "dimas", name: "Dimas A.", gig: "Open gig (applicant)", unread: false, time: "Mon",
      messages: [
        { from: "me", text: "Hi Dimas, thanks for applying. Can you share 2 samples of social media posts?", time: "Mon" },
        { from: "them", text: "Sure! Here are two from my HIMA work. I'm new on Dienst but I reply fast.", time: "Mon" }
      ],
      replies: ["Thank you for the chance!", "I can start right away if you pick me."] }
  ],
  clientNotifications: [
    { text: "<strong>Najwan R.</strong> sent you a message", time: "5 min ago", href: "messages.html?c=najwan", kind: "chat" },
    { text: "<strong>Sari W.</strong> delivered your gig. You have 3 days to approve", time: "1h ago", href: "client-home.html#gigs", kind: "star" },
    { text: "<strong>6 students</strong> applied to your open gig", time: "3h ago", href: "client-home.html#gigs", kind: "survey" }
  ],

  // Bell menu
  notifications: [
    { text: "<strong>Kopi Senja</strong> sent you a message", time: "10 min ago", href: "messages.html?c=kopi-senja", kind: "chat" },
    { text: "<strong>Rumah Batik Sari</strong> shortlisted you for 10 Instagram posts", time: "2h ago", href: "my-gigs.html#applied", kind: "star" },
    { text: "New survey for you: <strong>Campus food delivery app</strong> · Rp 10.000", time: "5h ago", href: "surveys.html", kind: "survey" },
    { text: "You got paid <strong>Rp 800.000</strong> for Pitch deck for a startup", time: "1 day ago", href: "my-gigs.html#done", kind: "money" }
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
// "najwan rasyid" -> "Najwan R."
DIENST.shortName = function (name) {
  var w = (name || "Najwan R.").split(/\s+/).filter(Boolean);
  var first = w[0].charAt(0).toUpperCase() + w[0].slice(1);
  return w.length > 1 ? first + " " + w[1].charAt(0).toUpperCase() + "." : first;
};
DIENST.me = function () {
  var u = DIENST.loadUser();
  var name = (u && u.name) || "Najwan R.";
  return { name: name, short: DIENST.shortName(name), first: DIENST.shortName(name).split(" ")[0], initials: DIENST.initials(name) };
};
DIENST.gig = function (id) {
  return DIENST.gigs.filter(function (g) { return g.id === id; })[0];
};
DIENST.esc = function (s) {
  return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; });
};

// Today as "5 Dec"
DIENST.today = function () {
  return new Date().toLocaleDateString("en-GB", { day: "numeric", month: "short" });
};

// Small saved state for the demo (lives in this browser only)
DIENST.store = {
  get: function (key, fallback) {
    try { var v = localStorage.getItem("dienst" + key); return v === null ? fallback : JSON.parse(v); } catch (e) { return fallback; }
  },
  set: function (key, value) {
    try { localStorage.setItem("dienst" + key, JSON.stringify(value)); } catch (e) { /* ignore */ }
  }
};
// Where the active gig is in the demo loop:
// "working" -> "delivered" (Deliver work) -> "approved" (client said yes) -> "reviewed" (both reviews in, certificate made)
DIENST.activeStage = function () {
  if (DIENST.store.get("Reviewed", false)) return "reviewed";
  if (DIENST.store.get("Approved", false)) return "approved";
  if (DIENST.store.get("Delivered", null)) return "delivered";
  return "working";
};
// Finished gigs, plus the active gig once it is reviewed in the demo
DIENST.completedAll = function () {
  var list = DIENST.completed.slice();
  if (DIENST.activeStage() === "reviewed") {
    var a = DIENST.activeGig, d = DIENST.store.get("Delivered", {}) || {};
    list.unshift({ id: a.id, title: a.title, client: a.client, delivered: (d.date || DIENST.today()) + " 2026", month: "Dec 2026",
      price: a.price, rating: 5.0, cert: "DN-0160", kind: "video", fresh: true,
      quote: "Exactly what we wanted. The ending with our new logo is perfect. We'll definitely hire again." });
  }
  return list;
};
DIENST.findCompleted = function (id) {
  var all = DIENST.completedAll();
  var cc = DIENST.clientCert();
  if (cc) all = all.concat(cc);
  return all.filter(function (c) { return c.id === id || c.cert === id; })[0];
};
DIENST.applicant = function (id) {
  return DIENST.applicants.filter(function (a) { return a.id === id; })[0];
};
// Certificate made when a client reviews a delivered gig (client side demo).
// Needs the client's account type, so it reads the saved user directly.
DIENST.clientCert = function () {
  var r = DIENST.store.get("ClientReviewed", null);
  if (!r) return null;
  var a = DIENST.applicant(r.studentId) || {};
  return { id: "client-" + r.studentId, title: r.title, client: r.client, delivered: r.date + " 2026", month: "Dec 2026", price: r.price,
    rating: r.rating, cert: "DN-0163", kind: "design", quote: r.text || "Great work, delivered on time.",
    student: a.name, school: a.uni };
};

// Applications sent in this demo (on top of the 3 in the data above)
DIENST.appsLeft = function () {
  var sent = Object.keys(DIENST.store.get("Applied", {})).length;
  return Math.max(0, DIENST.studentStats.applicationsLeft - sent);
};
