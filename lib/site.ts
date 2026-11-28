/**
 * Single source of truth for all site content.
 * Copy is taken from innspireo.com. Edit here — components read from this file.
 */

export const site = {
  name: "Innspireo",
  legalName: "INNSPIREO HOSPITALITY MANAGEMENT LLP",
  tagline:
    "Expert hospitality management, staffing, training, and event solutions in Kochi.",
  description:
    "A 360-degree hospitality solutions provider headquartered in Kochi, Kerala, with nearly three decades of industry experience.",
  contact: {
    email: "info@innspireo.com",
    phone: "+91 94474 97186",
    phoneHref: "+919447497186",
    whatsapp: "919447497186",
    addressLines: [
      "1st Floor, Kaloor Complex",
      "Kaloor, Kochi",
      "Keralam 682017",
    ],
    address: "1st Floor Kaloor Complex, Kaloor, Kochi, Keralam 682017",
    hours: [
      { days: "Mon — Fri", time: "09:00 — 18:00" },
      { days: "Saturday", time: "09:00 — 14:00" },
      { days: "Sunday", time: "Closed" },
    ],
  },
  social: [
    {
      label: "Facebook",
      href: "https://www.facebook.com/people/Innspire-Hospitality/61581224455288/",
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/company/innspireohospitality/",
    },
    {
      label: "Instagram",
      href: "https://www.instagram.com/innspire.hospitality/",
    },
  ],
  /** Careers board lives on this site now, not on a separate portal. */
  jobsPath: "/jobs",
};

export type NavItem = { label: string; href: string; external?: boolean };

export const nav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Our Services", href: "/services" },
  { label: "Find Job", href: site.jobsPath },
  { label: "Contact", href: "/contact" },
];

export const quickLinks: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Our Services", href: "/services" },
  { label: "Recruitment", href: site.jobsPath },
  { label: "Contact", href: "/contact" },
];

/* ------------------------------------------------------------------ hero */

export const hero = {
  script: "Hospitality, elevated",
  title: ["We Build", "Exceptional", "Hospitality"],
  subtitle: "Explore the full spectrum of hospitality transformation.",
  lead: "We build exceptional hospitality experiences through",
  image: "/images/hero-classic.webp",
  marquee: "hospitality management",
  rotating: [
    "World-Class Recruitment",
    "Strategic HR Solutions",
    "Empowering Training Programs",
    "End-to-End Project Setup",
    "Revenue Turnaround Expertise",
    "Smart Sales & Digital Branding",
    "Professional Property Management",
    "Franchise & Leasing Models",
    "Accreditation & Star Ratings",
    "Hospitality Academies",
    "Signature Events & Catering",
  ],
  primaryCta: { label: "Job Seeker", href: site.jobsPath },
  secondaryCta: { label: "Employer", href: "/contact" },
};

/* ----------------------------------------------------------------- stats */

/**
 * NOTE: the live site renders these as animated counters starting at 0,
 * so the real figures are not present in its markup. Confirm with client.
 */
export const stats = [
  { value: 12, suffix: "+", label: "Countries" },
  { value: 12, suffix: "", label: "Services" },
  { value: 2500, suffix: "+", label: "Placements" },
  { value: 15, suffix: "K+", label: "Databases" },
];

/* ----------------------------------------------------------------- about */

export const about = {
  label: "Company Story",
  script: "Three decades",
  title: ["About Innspireo", "Hospitality Management"],
  body: [
    "INNSPIREO HOSPITALITY MANAGEMENT LLP is a 360-degree hospitality solutions provider headquartered in Kochi, Kerala. We draw on nearly three decades of industry expertise to support hotels, restaurants, cafes, function halls and catering businesses.",
    "From recruitment and training to project execution, branding, operations and profitability management — every service you need, under one roof.",
  ],
  cta: { label: "Read More", href: "/about" },
  collage: [
    "/images/gallery-cocktail.webp",
    "/images/gallery-coffee.webp",
    "/images/gallery-salmon.webp",
    "/images/gallery-dessert.webp",
  ],
  portrait: "/images/portrait-arch.webp",
};

/* -------------------------------------------------------------- services */

export type Service = {
  n: string;
  title: string;
  tagline: string;
  body: string;
  image: string;
};

export const services: Service[] = [
  {
    n: "01",
    title: "Recruitment & Talent Acquisition",
    tagline: "Hire the Best, Build the Best",
    body: "Recruitment of skilled hospitality staff across every department, from chefs to front-office teams. Tailored staffing for hotels, restaurants, cafes, function halls and catering businesses.",
    image: "/images/svc-recruitment.webp",
  },
  {
    n: "02",
    title: "HR Consultancy & Statutory Compliance",
    tagline: "Strong HR Systems. Stronger Business",
    body: "Payroll, compliance, employee policies and workforce planning — built to keep you on the right side of labour law while your people stay motivated.",
    image: "/images/svc-hr.webp",
  },
  {
    n: "03",
    title: "Training And Development Solutions",
    tagline: "Service That Guests Remember",
    body: "Customised training in guest handling, communication, leadership and service. Technical training, soft skills and corporate workshops, delivered on your floor.",
    image: "/images/svc-training.webp",
  },
  {
    n: "04",
    title: "New Hotel, Restaurant & Cafe Projects",
    tagline: "Turn Your Hospitality Dream Into Reality",
    body: "Concept planning, feasibility studies, design support, menu development, SOP creation and pre-opening operations — from blank page to first cover.",
    image: "/images/svc-projects.webp",
  },
  {
    n: "05",
    title: "Turnaround & Profit Management",
    tagline: "Fix What Is Broken. Grow What Works",
    body: "Audits, cost control and revenue strategy for loss-making or low-rated businesses. We optimise revenue, reduce costs and revive underperforming operations.",
    image: "/images/svc-turnaround.webp",
  },
  {
    n: "06",
    title: "Sales, Branding & Digital Marketing",
    tagline: "Make Your Brand Impossible to Ignore",
    body: "SEO, social media, advertising, print and PR campaigns — branding and digital media that turns attention into covers and bookings.",
    image: "/images/svc-marketing.webp",
  },
  {
    n: "07",
    title: "Third-Party Management, Franchising & Leasing",
    tagline: "Grow Big Without Growing Stress",
    body: "Management contracts, franchise models and leasing arrangements for hotels, restaurants, cafes or catering properties.",
    image: "/images/svc-franchise.webp",
  },
  {
    n: "08",
    title: "Classification & Star-Rating Guidance",
    tagline: "Get the Stars Your Property Deserves",
    body: "Documentation, audits and compliance for official star ratings and accreditation — guidance through every inspection.",
    image: "/images/svc-rating.webp",
  },
  {
    n: "09",
    title: "Events & Outdoor Catering",
    tagline: "Your Event. Our Execution. Zero Stress.",
    body: "Weddings, private parties, corporate events and customised outdoor catering — complete solutions for social and hospitality events.",
    image: "/images/svc-events.webp",
  },
  {
    n: "10",
    title: "Pre-Opening, Soft Launch & Grand Opening",
    tagline: "A Launch Worth Talking About",
    body: "End-to-end planning and execution for launching hotels, restaurants, cafes, function halls and kitchens.",
    image: "/images/svc-projects.webp",
  },
  {
    n: "11",
    title: "Hospitality Training Institutions & Academies",
    tagline: "Build the Next Generation",
    body: "Developing talent through specialised training institutes and hospitality academies.",
    image: "/images/svc-training.webp",
  },
  {
    n: "12",
    title: "Hotels & Restaurants",
    tagline: "Our Own Table",
    body: "Our own branded chain of hotels, restaurants and signature cafes — we run what we recommend.",
    image: "/images/gallery-dessert.webp",
  },
];

export const servicesIntro = {
  label: "What We Offer",
  script: "All under one roof",
  title: ["All-In-One Hospitality", "Management Services"],
  body: "Complete solutions spanning recruitment, HR consulting, training, hotel projects, sales, marketing, events, catering and profit optimisation — including pre-opening setup, franchising, compliance and training academies.",
};

/** Three feature tiles, in the style of the reference theme's menu tiles. */
export const tiles = [
  {
    kicker: "Recruitment",
    title: "Find Right Staff",
    href: "/services",
    image: "/images/svc-recruitment.webp",
  },
  {
    kicker: "Projects",
    title: "Launch Support",
    href: "/services",
    image: "/images/svc-projects.webp",
  },
  {
    kicker: "Events",
    title: "Outdoor Catering",
    href: "/services",
    image: "/images/svc-events.webp",
  },
];

/* ------------------------------------------------------------ recruitment */

export const recruitment = {
  label: "Discover the Perfect Talent",
  script: "Your global partner",
  title: ["Your Global Partner in", "Hospitality & Catering", "Recruitment"],
  body: [
    "Permanent staff placements, with talent sourced from India for global needs — hospitality staff, skilled chefs and cooks.",
    "Innspireo opens doors to global hospitality and culinary careers, connecting candidates with hotels, resorts and fine-dining brands worldwide through exclusive listings.",
  ],
  cta: { label: "Find Right Staff", href: "/contact" },
  image: "/images/banner-wide.webp",
};

/* ------------------------------------------------------------------- faq */

export const faqs = [
  {
    q: "What is Innspireo Hospitality and what does Innspireo do?",
    a: "Innspireo is a 360-degree hospitality-solutions provider based in Kochi, offering end-to-end services for hotels, restaurants, cafes, function halls and catering businesses.",
  },
  {
    q: "What services can I get if I run a restaurant or hotel?",
    a: "Staffing and talent acquisition; HR consultancy and statutory compliance; training and development; new hotel, restaurant and cafe projects; turnaround and profit management; branding, digital marketing, print, media and PR; management, franchising or leasing; and event management and catering.",
  },
  {
    q: "Do you provide staffing services for hospitality businesses?",
    a: "Yes — for permanent, long-term staff, including chefs and hospitality staff across every department.",
  },
  {
    q: "Do you only work in Kerala and India, or also internationally?",
    a: "We are headquartered in Kochi and work as a global partner, connecting Indian talent with opportunities worldwide.",
  },
  {
    q: "Can Innspireo help launch a new hotel or restaurant from scratch?",
    a: "Yes — feasibility, design, pre-opening, soft launch and grand opening.",
  },
  {
    q: "Do you offer training and development for staff?",
    a: "Yes — technical training, soft skills, leadership and corporate workshops.",
  },
];

export const faqIntro = {
  label: "Know More",
  script: "Questions",
  title: ["Know More About", "Innspireo"],
};

/* ---------------------------------------------------------- testimonials */

/**
 * NOTE: placeholder testimonials — the live site does not publish any.
 * Replace with real, attributable client quotes before launch.
 */
export const testimonials = [
  {
    quote:
      "They rebuilt our kitchen brigade in six weeks and the floor has never run smoother. The training stuck because they ran it on our floor, with our team.",
    name: "Hotel General Manager",
    role: "Boutique Hotel, Kochi",
    image: "/images/gallery-cocktail.webp",
  },
  {
    quote:
      "We went from a loss-making restaurant to a profitable one in two quarters. The audit was blunt, the plan was practical, and they stayed until the numbers moved.",
    name: "Managing Partner",
    role: "Fine Dining, Kerala",
    image: "/images/gallery-coffee.webp",
  },
  {
    quote:
      "From feasibility to grand opening they handled every detail of our cafe launch. SOPs, menu costing, hiring — all of it in one place.",
    name: "Founder",
    role: "Specialty Cafe, Ernakulam",
    image: "/images/gallery-salmon.webp",
  },
];

export const testimonialsIntro = {
  label: "They Say",
  script: "Kind words",
  title: ["Our Clients", "Say About Us"],
};

/* --------------------------------------------------------------- gallery */

export const gallery = [
  "/images/gallery-cocktail.webp",
  "/images/gallery-coffee.webp",
  "/images/gallery-salmon.webp",
  "/images/gallery-dessert.webp",
  "/images/gallery-prawns.webp",
];

/* ------------------------------------------------------------------- cta */

export const cta = {
  label: "Partner With Innspireo",
  script: "Let us talk",
  title: ["Where Hospitality", "Meets Growth"],
  body: "We build partnerships, not just service contracts.",
  quote:
    "Whether you are starting fresh or scaling up, we are here to elevate your entire hospitality journey.",
  button: { label: "Connect With Us", href: "/contact" },
  image: "/images/banner-wide.webp",
};

/* ------------------------------------------------------------ about page */

export const aboutPage = {
  label: "About Innspireo",
  script: "Who we are",
  title: ["Your Trusted Partners in", "Hospitality Excellence"],
  intro: [
    "We are partners in sustainable hospitality growth. Based in Kochi, we serve clients locally and globally with nearly three decades of expertise — from boutique cafes to full-service hotels and large-scale events.",
  ],
  portrait: "/images/portrait-arch.webp",
  keyServices: [
    "Franchise, Management & Leasing Models",
    "Event Management & Catering Services",
    "Hospitality Recruitment & Talent Acquisition",
    "HR Consultancy & Statutory Compliance",
    "Staff Training & Development Programs",
    "End-to-End Project Setup & Launch Support",
    "Sales, Marketing & Digital Branding Solutions",
    "Revenue Turnaround & Profit Optimization",
  ],
  mission: {
    title: "Mission",
    body: "To make hospitality businesses profitable and hospitality careers rewarding — through screened placements, operational support such as menu costing and pre-opening, and on-the-floor training. We measure success by whether the numbers move.",
  },
  vision: {
    title: "Vision",
    body: "To be the first call for hotel and restaurant owners across India and the Gulf, and to help Indian chefs and hospitality professionals reach international kitchens — with no fees ever charged to candidates.",
  },
  team: {
    label: "Our Team",
    script: "The people",
    title: ["Professional", "Team"],
    body: "Founded and led by experienced hospitality professionals with careers across hotels, restaurants, catering, recruitment and training.",
    members: [
      {
        name: "Biju Mohamed",
        role: "Director of Hospitality — Culinary & F&B Operations",
        bio: "Thirty years of experience in culinary and F&B operations across India and the Middle East.",
        // NOTE: a kitchen scene, not a photograph of this person. Replace with
        // a real portrait before launch.
        image: "/images/team-kitchen.webp",
      },
    ],
  },
};

/* --------------------------------------------------------- services page */

export const servicesPage = {
  label: "Why Choose Innspire",
  script: "Premium quality",
  title: ["Build Exceptional Hospitality", "All Under One Roof"],
  intro:
    "Premium quality hospitality services for hotels, resorts, restaurants and catering businesses.",
};

/* ---------------------------------------------------------- contact page */

export const contactPage = {
  label: "Get In Touch",
  script: "Say hello",
  title: ["Innspire Hospitality", "Consultants"],
  intro:
    "Tell us about your property, your team or your launch. We will come back to you with a plan, not a brochure.",
};

/* ------------------------------------------------------------ jobs page */

export const jobCategories = [
  "Culinary & Kitchen",
  "F&B Service",
  "Front Office & Reception",
  "Hotel Management & Operations",
  "Event & Banquet",
  "Housekeeping & Laundry",
  "Spa, Wellness & Recreation",
  "Maintenance & Facilities",
] as const;

export type JobCategory = (typeof jobCategories)[number];

export type Job = {
  id: string;
  title: string;
  category: JobCategory;
  location: string;
  type: string;
  experience: string;
  summary: string;
};

/**
 * NOTE: sample vacancies. Replace with the real openings (or wire this page
 * to whatever system the team keeps them in) before launch.
 */
export const jobs: Job[] = [
  {
    id: "sous-chef-dubai",
    title: "Sous Chef",
    category: "Culinary & Kitchen",
    location: "Dubai, UAE",
    type: "Full time",
    experience: "5+ years",
    summary:
      "Run the pass alongside the Head Chef in a 120-cover modern European kitchen. Ownership of sections, rosters and food cost.",
  },
  {
    id: "chef-de-partie-kochi",
    title: "Chef de Partie",
    category: "Culinary & Kitchen",
    location: "Kochi, Kerala",
    type: "Full time",
    experience: "2-4 years",
    summary:
      "Lead a section in a busy hotel kitchen. Strong fundamentals in Indian and continental cookery, and a steady hand in service.",
  },
  {
    id: "pastry-chef-muscat",
    title: "Pastry Chef",
    category: "Culinary & Kitchen",
    location: "Muscat, Oman",
    type: "Full time",
    experience: "4+ years",
    summary:
      "Own the dessert menu and viennoiserie programme for a five-star property, including banquets and in-room dining.",
  },
  {
    id: "commis-kochi",
    title: "Commis I",
    category: "Culinary & Kitchen",
    location: "Kochi, Kerala",
    type: "Full time",
    experience: "1-2 years",
    summary:
      "Prep, mise en place and section support. A first step into a structured brigade with real training behind it.",
  },
  {
    id: "bartender-goa",
    title: "Bartender",
    category: "F&B Service",
    location: "Goa",
    type: "Full time",
    experience: "2-4 years",
    summary:
      "Craft cocktails and classics for a high-volume resort bar. Confident with guests and quick behind the station.",
  },
  {
    id: "steward-kochi",
    title: "F&B Service Steward",
    category: "F&B Service",
    location: "Kochi, Kerala",
    type: "Full time",
    experience: "0-2 years",
    summary:
      "Floor service across restaurant and room service. Training provided; attitude matters more than the CV.",
  },
  {
    id: "front-office-kochi",
    title: "Front Office Executive",
    category: "Front Office & Reception",
    location: "Kochi, Kerala",
    type: "Full time",
    experience: "1-3 years",
    summary:
      "Check-in, check-out and everything in between. Comfortable on a PMS and calm at a busy desk.",
  },
  {
    id: "guest-relations-doha",
    title: "Guest Relations Executive",
    category: "Front Office & Reception",
    location: "Doha, Qatar",
    type: "Full time",
    experience: "2+ years",
    summary:
      "Look after VIP arrivals and resolve guest issues before they become complaints. A second language is welcome.",
  },
  {
    id: "restaurant-manager-bengaluru",
    title: "Restaurant Manager",
    category: "Hotel Management & Operations",
    location: "Bengaluru, Karnataka",
    type: "Full time",
    experience: "6+ years",
    summary:
      "P&L responsibility for a standalone fine-dining restaurant: covers, costs, rosters and the guest experience.",
  },
  {
    id: "banquet-captain-kochi",
    title: "Banquet Captain",
    category: "Event & Banquet",
    location: "Kochi, Kerala",
    type: "Full time",
    experience: "3+ years",
    summary:
      "Run weddings and corporate functions end to end, from setup through service to teardown.",
  },
  {
    id: "housekeeping-supervisor-tvm",
    title: "Housekeeping Supervisor",
    category: "Housekeeping & Laundry",
    location: "Thiruvananthapuram, Kerala",
    type: "Full time",
    experience: "3+ years",
    summary:
      "Supervise room attendants and laundry, hold the standard on inspections, and manage linen and amenity stock.",
  },
  {
    id: "spa-therapist-kochi",
    title: "Spa Therapist",
    category: "Spa, Wellness & Recreation",
    location: "Kochi, Kerala",
    type: "Full time",
    experience: "2+ years",
    summary:
      "Deliver Ayurvedic and contemporary treatments in a resort spa. Certification required.",
  },
];

export const jobsPage = {
  label: "Careers",
  script: "Your next move",
  title: ["Find Your Next Role", "In Hospitality"],
  intro:
    "We place permanent hospitality and culinary talent with hotels, resorts and fine-dining brands in India and abroad.",
  image: "/images/jobs-banner.webp",
  promise: {
    label: "Our Promise",
    script: "No fees. Ever.",
    title: ["We Never Charge", "A Candidate"],
    body: "Our fee is paid by the employer, never by you. If anyone asks you for money in our name at any stage of a placement, report it to us and we will act on it.",
  },
  steps: [
    {
      n: "01",
      title: "Send Your CV",
      body: "Email your CV with the role and location you are after. One page is plenty — we care about sections worked and covers handled.",
    },
    {
      n: "02",
      title: "A Real Conversation",
      body: "We screen properly: a call about your experience, your notice period and what you actually want next.",
    },
    {
      n: "03",
      title: "Matched & Introduced",
      body: "We put you in front of employers who fit, brief you before every interview, and tell you where you stand.",
    },
    {
      n: "04",
      title: "Offer & Onboarding",
      body: "We handle the offer, documentation and, for overseas roles, the visa and mobilisation paperwork.",
    },
  ],
  cta: {
    title: ["Not Seeing", "Your Role?"],
    body: "Send your CV anyway. We fill roles that never reach this page, and we keep good people on file.",
  },
};
