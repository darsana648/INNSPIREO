/**
 * Careers data: categories, vacancies and the copy for the careers pages.
 *
 * NOTE: these are sample vacancies. Replace them with real openings, or point
 * this module at whatever system the team keeps them in, before launch.
 *
 * Employers are described by profile — "five-star beach resort", "independent
 * fine-dining restaurant" — rather than named. Inventing company names risks
 * colliding with real businesses and putting words in their mouths. Swap in
 * real client names when they are confirmed.
 *
 * Employer blocks deliberately carry NO contact details. Candidates apply
 * through us, which is both the agency model and the right privacy posture
 * for a client's hiring data.
 */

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

export type Employer = {
  /** What kind of operation it is, in place of a company name. */
  profile: string;
  size: string;
  location: string;
  established: string;
  about: string;
  highlights: string[];
};

export type Job = {
  id: string;
  title: string;
  category: JobCategory;
  location: string;
  type: string;
  experience: string;
  /** ISO date; rendered through a formatter so it never reads as stale prose. */
  posted: string;
  salary: string;
  summary: string;
  responsibilities: string[];
  requirements: string[];
  employer: Employer;
};

export const jobs: Job[] = [
  {
    id: "sous-chef-dubai",
    title: "Sous Chef",
    category: "Culinary & Kitchen",
    location: "Dubai, UAE",
    type: "Full time",
    experience: "5+ years",
    posted: "2026-11-18",
    salary: "AED 7,000 – 9,000 per month, plus accommodation",
    summary:
      "Run the pass alongside the Head Chef in a 120-cover modern European kitchen. Ownership of sections, rosters and food cost.",
    responsibilities: [
      "Run service on the pass and hold the standard on every plate leaving the kitchen",
      "Write rotas for a brigade of fourteen and cover the Head Chef on days off",
      "Own food cost, ordering and supplier relationships for the section",
      "Train commis and chefs de partie, and run the induction for new starters",
      "Keep HACCP records current and lead the kitchen through audits",
    ],
    requirements: [
      "Five years in a professional kitchen, at least two as Chef de Partie or above",
      "Modern European repertoire with confident knife and sauce work",
      "Comfortable costing a menu and reading a P&L",
      "HACCP Level 3 or equivalent, or willing to complete it on arrival",
      "Transferable visa or eligible for sponsorship",
    ],
    employer: {
      profile: "Five-star city hotel",
      size: "320 rooms, five F&B outlets",
      location: "Downtown Dubai, UAE",
      established: "Opened 2016",
      about:
        "A international-branded property with a modern European flagship restaurant, an all-day dining room, a rooftop bar and a busy banqueting operation. The kitchen runs a classical brigade with a strong training culture.",
      highlights: [
        "Shared accommodation and transport provided",
        "Annual flight home and 30 days leave",
        "Medical insurance from day one",
        "Structured promotion path to Junior Sous and Sous",
      ],
    },
  },
  {
    id: "chef-de-partie-kochi",
    title: "Chef de Partie",
    category: "Culinary & Kitchen",
    location: "Kochi, Kerala",
    type: "Full time",
    experience: "2-4 years",
    posted: "2026-11-21",
    salary: "₹28,000 – 36,000 per month",
    summary:
      "Lead a section in a busy hotel kitchen. Strong fundamentals in Indian and continental cookery, and a steady hand in service.",
    responsibilities: [
      "Run your own section through breakfast, lunch and dinner service",
      "Prepare mise en place to spec and keep wastage down",
      "Supervise one or two commis and check their prep",
      "Follow recipe cards and portion control without being chased",
      "Keep your station clean and compliant through every shift",
    ],
    requirements: [
      "Two to four years in a hotel or standalone restaurant kitchen",
      "Confident across Indian and continental sections",
      "Diploma in hotel management or culinary arts preferred, not essential",
      "Able to work split shifts and weekends",
    ],
    employer: {
      profile: "Business hotel",
      size: "140 rooms, three outlets",
      location: "Kochi, Kerala",
      established: "Operating since 2009",
      about:
        "A well-established business hotel with a multi-cuisine restaurant, a coffee shop and banquet halls serving corporate and wedding bookings. Kitchens run at a steady, high volume rather than fine-dining pace.",
      highlights: [
        "Duty meals and uniform provided",
        "Provident fund and ESI from confirmation",
        "In-house training programme",
        "Day shift rotation, one weekly off",
      ],
    },
  },
  {
    id: "pastry-chef-muscat",
    title: "Pastry Chef",
    category: "Culinary & Kitchen",
    location: "Muscat, Oman",
    type: "Full time",
    experience: "4+ years",
    posted: "2026-11-12",
    salary: "OMR 450 – 600 per month, plus accommodation",
    summary:
      "Own the dessert menu and viennoiserie programme for a five-star property, including banquets and in-room dining.",
    responsibilities: [
      "Design and cost the dessert menu across all outlets",
      "Run the daily viennoiserie and bread programme for breakfast service",
      "Produce banquet desserts at volume without dropping quality",
      "Manage a team of four and their training plan",
      "Control pastry stock, ordering and wastage",
    ],
    requirements: [
      "Four years in pastry, with at least one leading a section",
      "Strong chocolate, sugar and plated dessert work",
      "Experience producing for banquets as well as à la carte",
      "Gulf experience welcome but not required",
    ],
    employer: {
      profile: "Five-star beach resort",
      size: "210 rooms, four outlets and a banqueting suite",
      location: "Muscat, Oman",
      established: "Opened 2013",
      about:
        "A resort property with a strong leisure and wedding trade. The pastry section supports breakfast, two restaurants, in-room dining and a banqueting calendar that runs year round.",
      highlights: [
        "Single accommodation and transport provided",
        "Annual flight home and 30 days leave",
        "Medical cover and end-of-service gratuity",
        "Creative control of the dessert menu",
      ],
    },
  },
  {
    id: "commis-kochi",
    title: "Commis I",
    category: "Culinary & Kitchen",
    location: "Kochi, Kerala",
    type: "Full time",
    experience: "1-2 years",
    posted: "2026-11-24",
    salary: "₹18,000 – 22,000 per month",
    summary:
      "Prep, mise en place and section support. A first step into a structured brigade with real training behind it.",
    responsibilities: [
      "Prepare mise en place for your section before service",
      "Support the Chef de Partie through service",
      "Keep storage, labelling and stock rotation correct",
      "Clean down thoroughly at the end of every shift",
    ],
    requirements: [
      "One to two years in a professional kitchen, or a culinary diploma with internship",
      "Basic knife skills and a willingness to be corrected",
      "Reliable timekeeping and a steady temperament under pressure",
    ],
    employer: {
      profile: "Boutique hotel",
      size: "60 rooms, one restaurant and a rooftop bar",
      location: "Fort Kochi, Kerala",
      established: "Operating since 2018",
      about:
        "A heritage-property boutique hotel with a single, well-regarded restaurant. Small brigade, so a commis here sees every section rather than being parked on one.",
      highlights: [
        "Direct mentoring from the Head Chef",
        "Rotation across all sections within the first year",
        "Duty meals and uniform provided",
      ],
    },
  },
  {
    id: "bartender-goa",
    title: "Bartender",
    category: "F&B Service",
    location: "Goa",
    type: "Full time",
    experience: "2-4 years",
    posted: "2026-11-19",
    salary: "₹25,000 – 32,000 per month, plus tips",
    summary:
      "Craft cocktails and classics for a high-volume resort bar. Confident with guests and quick behind the station.",
    responsibilities: [
      "Build classics and the house cocktail list to spec, at speed",
      "Open and close the bar, including cash-up and stock count",
      "Keep the station clean and the garnish prep ready through service",
      "Upsell thoughtfully and read what a table actually wants",
    ],
    requirements: [
      "Two to four years behind a busy bar",
      "Solid grounding in classic cocktails and spirit categories",
      "Comfortable on late shifts through the season",
      "Food-safety and responsible-service awareness",
    ],
    employer: {
      profile: "Beachfront resort",
      size: "180 rooms, two bars and three dining outlets",
      location: "North Goa",
      established: "Operating since 2011",
      about:
        "A seasonal resort with a beach bar and a cocktail bar off the lobby. Volume peaks hard from November to February, with a quieter monsoon season.",
      highlights: [
        "Shared staff accommodation on site",
        "Tips pooled and shared across the bar team",
        "Season bonus on completion of contract",
      ],
    },
  },
  {
    id: "steward-kochi",
    title: "F&B Service Steward",
    category: "F&B Service",
    location: "Kochi, Kerala",
    type: "Full time",
    experience: "0-2 years",
    posted: "2026-11-25",
    salary: "₹16,000 – 20,000 per month",
    summary:
      "Floor service across restaurant and room service. Training provided; attitude matters more than the CV.",
    responsibilities: [
      "Lay up, serve and clear across restaurant and in-room dining",
      "Take orders accurately and relay them to the kitchen",
      "Handle guest requests and escalate what you cannot resolve",
      "Support the bar and banquets at busy periods",
    ],
    requirements: [
      "No formal experience required, though a service background helps",
      "Presentable, punctual and willing to learn",
      "Conversational English; Malayalam or Hindi an advantage",
    ],
    employer: {
      profile: "Business hotel",
      size: "140 rooms, three outlets",
      location: "Kochi, Kerala",
      established: "Operating since 2009",
      about:
        "The same well-established business hotel as the Chef de Partie posting. Service training is structured and new starters are paired with a senior steward for their first month.",
      highlights: [
        "Full induction and service training",
        "Provident fund and ESI from confirmation",
        "Clear progression to Senior Steward and Captain",
      ],
    },
  },
  {
    id: "front-office-kochi",
    title: "Front Office Executive",
    category: "Front Office & Reception",
    location: "Kochi, Kerala",
    type: "Full time",
    experience: "1-3 years",
    posted: "2026-11-22",
    salary: "₹22,000 – 28,000 per month",
    summary:
      "Check-in, check-out and everything in between. Comfortable on a PMS and calm at a busy desk.",
    responsibilities: [
      "Handle arrivals, departures and room allocation",
      "Take reservations by phone and manage OTA bookings",
      "Settle bills, handle cash and reconcile the shift",
      "Coordinate with housekeeping on room readiness",
    ],
    requirements: [
      "One to three years on a hotel front desk",
      "Confident on a property management system such as Opera or IDS",
      "Clear spoken English and a presentable manner",
      "Willing to work rotational shifts including nights",
    ],
    employer: {
      profile: "Mid-scale city hotel",
      size: "95 rooms",
      location: "Ernakulam, Kochi",
      established: "Operating since 2014",
      about:
        "A city hotel with a mix of corporate and transit guests. The front desk runs three shifts with two executives on each through the day.",
      highlights: [
        "Rotational shift allowance",
        "Provident fund and ESI",
        "Uniform and duty meals provided",
      ],
    },
  },
  {
    id: "guest-relations-doha",
    title: "Guest Relations Executive",
    category: "Front Office & Reception",
    location: "Doha, Qatar",
    type: "Full time",
    experience: "2+ years",
    posted: "2026-11-15",
    salary: "QAR 4,500 – 5,500 per month, plus accommodation",
    summary:
      "Look after VIP arrivals and resolve guest issues before they become complaints. A second language is welcome.",
    responsibilities: [
      "Meet and escort VIP and repeat guests on arrival",
      "Own in-stay issues through to resolution and log the outcome",
      "Monitor guest feedback channels and respond within target",
      "Brief departments on VIP preferences ahead of arrival",
    ],
    requirements: [
      "Two years in guest relations, front office or concierge",
      "Composed under pressure and genuinely warm with guests",
      "A second language — Arabic, French or Russian — is an advantage",
      "Transferable visa or eligible for sponsorship",
    ],
    employer: {
      profile: "Luxury city hotel",
      size: "260 rooms, including 40 suites",
      location: "West Bay, Doha, Qatar",
      established: "Opened 2019",
      about:
        "A luxury property with a high proportion of long-stay and repeat corporate guests. Guest relations sits between front office and the duty management team.",
      highlights: [
        "Accommodation and transport provided",
        "Annual flight home and 30 days leave",
        "Medical insurance and end-of-service gratuity",
        "Language allowance where applicable",
      ],
    },
  },
  {
    id: "restaurant-manager-bengaluru",
    title: "Restaurant Manager",
    category: "Hotel Management & Operations",
    location: "Bengaluru, Karnataka",
    type: "Full time",
    experience: "6+ years",
    posted: "2026-11-14",
    salary: "₹70,000 – 95,000 per month, plus performance bonus",
    summary:
      "P&L responsibility for a standalone fine-dining restaurant: covers, costs, rosters and the guest experience.",
    responsibilities: [
      "Own the restaurant P&L, from covers and average spend to labour cost",
      "Lead a floor team of eighteen across two shifts",
      "Work with the Head Chef on menu pricing and changes",
      "Handle escalated guest issues and review responses personally",
      "Keep licences, audits and compliance current",
    ],
    requirements: [
      "Six years in restaurant management, at least two with P&L ownership",
      "Fine-dining or premium casual background",
      "Fluent with reservation and POS systems and their reporting",
      "Evidence of improving a restaurant's numbers, not just running it",
    ],
    employer: {
      profile: "Independent fine-dining restaurant",
      size: "90 covers, plus a 30-cover private room",
      location: "Central Bengaluru, Karnataka",
      established: "Opened 2021",
      about:
        "A chef-led independent restaurant with a seasonal menu and a strong local following. Ownership is hands-off operationally and wants a manager who can run it as their own.",
      highlights: [
        "Performance bonus tied to restaurant profit",
        "Genuine autonomy over floor operations and hiring",
        "Five-day week",
      ],
    },
  },
  {
    id: "banquet-captain-kochi",
    title: "Banquet Captain",
    category: "Event & Banquet",
    location: "Kochi, Kerala",
    type: "Full time",
    experience: "3+ years",
    posted: "2026-11-20",
    salary: "₹30,000 – 38,000 per month",
    summary:
      "Run weddings and corporate functions end to end, from setup through service to teardown.",
    responsibilities: [
      "Read the function sheet and set the room to spec",
      "Brief and run a casual team of up to twenty-five on event days",
      "Coordinate timings with the kitchen and the client's coordinator",
      "Manage breakdown, equipment returns and damage reporting",
    ],
    requirements: [
      "Three years in banqueting, with at least one as a captain or supervisor",
      "Calm with clients on the day and firm with the team",
      "Comfortable with long event days and weekend work",
    ],
    employer: {
      profile: "Convention and banqueting venue",
      size: "Three halls, largest seating 600",
      location: "Kochi, Kerala",
      established: "Operating since 2012",
      about:
        "A dedicated banqueting venue handling weddings, conferences and corporate events. Peak season runs through the wedding calendar with several functions a week.",
      highlights: [
        "Event-day allowance on top of salary",
        "Compensatory off after peak weekends",
        "Clear path to Banquet Operations Manager",
      ],
    },
  },
  {
    id: "housekeeping-supervisor-tvm",
    title: "Housekeeping Supervisor",
    category: "Housekeeping & Laundry",
    location: "Thiruvananthapuram, Kerala",
    type: "Full time",
    experience: "3+ years",
    posted: "2026-11-17",
    salary: "₹26,000 – 32,000 per month",
    summary:
      "Supervise room attendants and laundry, hold the standard on inspections, and manage linen and amenity stock.",
    responsibilities: [
      "Allocate rooms and inspect to checklist before release",
      "Supervise a team of twelve attendants plus laundry",
      "Manage linen par levels, amenities and cleaning stock",
      "Log maintenance faults and chase them to closure",
    ],
    requirements: [
      "Three years in housekeeping, at least one supervising",
      "Eye for detail and willing to re-do a room that is not right",
      "Basic record-keeping and stock control",
    ],
    employer: {
      profile: "Resort and ayurveda retreat",
      size: "120 rooms and villas",
      location: "Kovalam, Thiruvananthapuram",
      established: "Operating since 2007",
      about:
        "A leisure resort with a long-stay wellness clientele, so room standards and consistency matter more than fast turnover. Housekeeping works closely with the spa and villas teams.",
      highlights: [
        "Accommodation available on site",
        "Provident fund and ESI",
        "Low turnover team with long-serving staff",
      ],
    },
  },
  {
    id: "spa-therapist-kochi",
    title: "Spa Therapist",
    category: "Spa, Wellness & Recreation",
    location: "Kochi, Kerala",
    type: "Full time",
    experience: "2+ years",
    posted: "2026-11-23",
    salary: "₹24,000 – 30,000 per month, plus treatment incentive",
    summary:
      "Deliver Ayurvedic and contemporary treatments in a resort spa. Certification required.",
    responsibilities: [
      "Deliver the treatment menu to protocol and to time",
      "Consult with guests and adapt treatments where appropriate",
      "Keep rooms, linen and product stock prepared between guests",
      "Recommend retail products honestly, without pressure",
    ],
    requirements: [
      "Recognised certification in Ayurvedic or spa therapy",
      "Two years in a hotel or resort spa",
      "Professional, discreet and comfortable with a diverse clientele",
    ],
    employer: {
      profile: "Hotel spa",
      size: "Six treatment rooms, plus a couples suite",
      location: "Kochi, Kerala",
      established: "Operating since 2016",
      about:
        "A hotel spa serving both in-house guests and a local membership. The treatment menu blends classical Ayurvedic therapies with contemporary massage and facials.",
      highlights: [
        "Incentive per treatment above target",
        "Continuing training in new protocols",
        "Predictable shift pattern with one weekly off",
      ],
    },
  },
];

/** Look a vacancy up by its slug. */
export const findJob = (id: string) => jobs.find((j) => j.id === id);

/** "18 November 2026" — formatted at render so a date never reads as stale prose. */
export const formatPosted = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
