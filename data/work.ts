export type DrawingKind = "clinic" | "people" | "stock";

export type WorkVisual =
  | { type: "capture"; finished: string; drawing: string }
  | { type: "drawing"; kind: DrawingKind };

export interface WorkItem {
  slug: string;
  title: string;
  summary: string;
  dates: string;
  stack: string[];
  problem: string;
  built: string[];
  decisions: string[];
  visual: WorkVisual;
  liveUrl?: string;
  code?: { caption: string; source: string };
}

/**
 * To swap an interface drawing for a real screenshot, add two 1440×900 images
 * to public/work and change `visual` to { type: "capture", finished, drawing }.
 */
export const work: readonly WorkItem[] = [
  {
    slug: "spectrum-sports",
    title: "Spectrum Sports",
    summary: "A Chennai cricket ground and gear shop where teams check free slots and request a match on WhatsApp.",
    dates: "Dec 2026",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "GSAP", "Supabase"],
    problem:
      "A 20-over match and a 50-over match need very different lengths of time on the same pitch. Teams needed to see which start times were free, and what each would cost, before messaging the ground.",
    built: [
      "Slot booking for 20, 25 and 50 over matches, with prices and availability by date",
      "Booking requests over WhatsApp",
      "A shop for cricket gear",
      "Match listings that link to CricHeroes scorecards",
      "Pages for bat care, jersey printing and trophies, plus a ground gallery",
    ],
    decisions: [
      "Format comes first, then date, then start time, so teams only see times that fit their match.",
      "Nothing is charged online. A slot is held as requested until the owner confirms it on WhatsApp.",
      "Today's open slots, the latest match and a shop item sit in the first screen, one tap from the detail.",
    ],
    visual: { type: "capture", finished: "/work/spectrum.webp", drawing: "/work/spectrum-drawing.webp" },
    liveUrl: "https://spectrum-sports.vercel.app/",
  },
  {
    slug: "popcorn-company",
    title: "Popcorn & Company",
    summary: "A popcorn shop that delivers to your cinema seat, or sends sealed tins and gift boxes home.",
    dates: "Nov – Dec 2025",
    stack: ["Angular", "TypeScript", "RxJS", "GSAP", "CSS"],
    problem:
      "Someone in a cinema wants hot popcorn before the film starts. Someone at home wants a tin or a gift. One shop has to serve both, with different menus and delivery charges and a total that is always right.",
    built: [
      "A cinema menu for ordering to a screen and seat",
      "Gourmet tins for home delivery",
      "Gift boxes, with a card message and ribbon the customer chooses",
      "A bag that handles the coupon, member discount, GST and delivery",
      "Guest checkout, and order tracking by order or mobile number",
    ],
    decisions: [
      "The first screen asks one question: order to my seat, or shop tins. Each answer leads to its own menu.",
      "Cart state lives in a BehaviorSubject and is saved on the device, so a refresh doesn't empty the bag.",
      "GSAP drives the scroll animation, and the page respects the reduced-motion setting.",
    ],
    visual: { type: "capture", finished: "/work/popcorn-cinema.webp", drawing: "/work/popcorn-cinema-drawing.webp" },
    liveUrl: "https://popcorn-mocha.vercel.app/",
    code: {
      caption: "The discount rule, simplified: the coupon takes 20% off orders of ₹350 or more and replaces the 10% member discount.",
      source: `function discount(subtotal: number, promo: boolean, member: boolean): number {
  if (promo && subtotal >= 350) return subtotal * 0.2;
  if (member) return subtotal * 0.1;
  return 0;
}`,
    },
  },
  {
    slug: "fifusion-studio",
    title: "FiFusion Studio",
    summary: "A gym and recovery studio site where members book spin classes and cold plunges.",
    dates: "Jul 2026",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    problem:
      "Gym sites tend to publish a fixed timetable and leave people to phone in. FiFusion needed members to see what is free and take the slot themselves.",
    built: [
      "Spin arena booking with slot availability",
      "Cryotherapy and sauna reservations",
      "Trial pass sign-up with a QR code",
      "A sideways-scrolling tour of the training arenas",
    ],
    decisions: [
      "Next.js App Router, with Framer Motion handling the moves between arenas.",
      "Booking state is kept on the client, so choosing a slot responds at once.",
      "One loud green on near-black. Everything else stays quiet so the booking button is easy to find.",
    ],
    visual: { type: "capture", finished: "/work/fifusion.webp", drawing: "/work/fifusion-drawing.webp" },
    liveUrl: "https://gym-indol-delta-68.vercel.app/",
  },
  {
    slug: "chaiwala-co",
    title: "Chaiwala Co.",
    summary: "A specialty tea shop with steep timers, an origin map and tasting reservations.",
    dates: "Jul – Aug 2026",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    problem:
      "Good tea is easy to ruin at home. The shop needed to sell the leaf and also show people how to brew it.",
    built: [
      "Interactive steep timers for each kind of tea",
      "Origin mapping, from estate to cup",
      "Tasting reservations",
      "Browsing by tea family",
    ],
    decisions: [
      "Pages are statically generated, so product stories load quickly.",
      "Water temperature and steep time sit in one small widget beside the product.",
      "Colour tokens come from the subject: clay cups, amber liquor, green leaf.",
    ],
    visual: { type: "capture", finished: "/work/chaiwala.webp", drawing: "/work/chaiwala-drawing.webp" },
    liveUrl: "https://tea-website-eta.vercel.app/",
  },
  {
    slug: "shiyarah-weddings-photography",
    title: "Shiyarah Weddings",
    summary: "A Chennai wedding photography and cinema site that takes couples from gallery to booking.",
    dates: "May – Jun 2026",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    problem:
      "Photography sites carry heavy images and long enquiry forms, and couples leave before finishing either one.",
    built: [
      "Session booking from start to finish, with automated scheduling",
      "Photo galleries and a film showcase",
      "Booking enquiries over WhatsApp",
      "A service and pricing calculator",
    ],
    decisions: [
      "Static generation and Next.js image optimisation carry the full-size galleries.",
      "Enquiries open in WhatsApp, where clients already talk to the studio.",
      "A dark-room palette keeps attention on the photographs.",
    ],
    visual: { type: "capture", finished: "/work/shiyarah.webp", drawing: "/work/shiyarah-drawing.webp" },
    liveUrl: "https://photo-website-chi-sooty.vercel.app/",
  },
  {
    slug: "clinical-management-system",
    title: "Clinical Management System",
    summary: "Patient registration, appointments and medical records in one place for clinic staff.",
    dates: "Jan – Mar 2024",
    stack: ["Angular", "RxJS", "ASP.NET Core", "C#", "SQL Server"],
    problem:
      "Patient records, appointments and reports lived apart, and not everyone in a clinic should be able to open all of them.",
    built: [
      "Patient registration for daily intake",
      "Appointment scheduling",
      "Storage and retrieval of electronic medical records",
      "Clinical reporting",
      "Role-based access",
    ],
    decisions: [
      "Permissions are checked twice: by Angular route guards and by filters on the API.",
      "Registration and clinical entry share one approach to form state.",
      "The SQL schema is shaped around the two commonest lookups, a patient's record and a day's appointments.",
    ],
    visual: { type: "drawing", kind: "clinic" },
  },
  {
    slug: "human-resource-management-system",
    title: "HR Management System",
    summary: "Hiring, leave, reviews and payroll for a whole company, behind one login.",
    dates: "May – Jul 2024",
    stack: ["Angular", "ASP.NET Core", "Entity Framework", "SQL Server"],
    problem:
      "Staff records were scattered and leave was tracked by hand, so nobody could follow a person from application to payslip.",
    built: [
      "Employee profile management",
      "Recruitment pipeline",
      "Leave management and performance evaluation",
      "Payroll calculation",
      "REST APIs secured with JWT",
    ],
    decisions: [
      "Leave, payroll and recruitment are separate Angular modules, so each can change on its own.",
      "Every HTTP service goes through the same token-based authorisation.",
      "Entity Framework queries were tuned for the reports that total up performance and pay.",
    ],
    visual: { type: "drawing", kind: "people" },
  },
  {
    slug: "order-inventory-management",
    title: "Order & Inventory System",
    summary: "Fast product search, order entry and a warning before stock runs out.",
    dates: "Mar – Jul 2025",
    stack: ["Angular", "RxJS", ".NET Web API", "SQL Server"],
    problem:
      "Slow product lookup holds up every order after it, and a stockout is usually noticed one order too late.",
    built: [
      "Fast product search across inventory SKUs",
      "Order creation",
      "Real-time stock updates",
      "Low-stock alerts",
    ],
    decisions: [
      "Search input is debounced with RxJS, so results keep up with typing without flooding the API.",
      "Stock levels have their own endpoints, separate from orders, because they are read far more often.",
      "The layout works on a desktop at the counter and a tablet in the aisle.",
    ],
    visual: { type: "drawing", kind: "stock" },
  },
];
