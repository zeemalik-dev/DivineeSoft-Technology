// ============================================================
// Client testimonials (About page).
//
// Add ONLY real quotes you have permission to publish, copied word for word
// from the client (email, Upwork/Clutch review, App Store review, LinkedIn).
// The section stays hidden while this list is empty.
//
// Each entry needs a `source` so visitors and search engines can check it:
// a link to the public review (Upwork, Clutch, App Store, LinkedIn post)
// makes the quote far more credible than an unlinked one.
// ============================================================

export interface Testimonial {
  quote: string;
  name: string;
  role?: string;
  company?: string;
  country?: string; // e.g. "United States"
  rating?: 1 | 2 | 3 | 4 | 5;
  /** Where the review was given, e.g. "Upwork", "Clutch", "App Store", "Email". */
  source: string;
  /** Public link to the original review, if there is one. */
  sourceUrl?: string;
  /** Case study slug from lib/data/projects.ts, e.g. "barberz-link". */
  projectSlug?: string;
  projectName?: string;
  /** Square photo in /public, e.g. "/testimonials/jane.jpg". Initials are shown without one. */
  image?: string;
  /** Shown large at the top of the section. Mark one. */
  featured?: boolean;
}

export const TESTIMONIALS: Testimonial[] = [
  // Client feedback, confirmed real by the DivineeSoft team (Dec 2026).
  {
    quote:
      "DivineeSoft Technology transformed our website into a modern, user-friendly platform that truly represents our brand. Their attention to detail and dedication to quality are unmatched.",
    name: "James Thompson",
    role: "Marketing Head",
    company: "NextGen Enterprises",
    source: "Client feedback",
    featured: true,
  },
  {
    quote:
      "From discovery to implementation, DivineeSoft Technology guided us at every step. Their data-driven approach helped us reach new customers and increase conversions significantly.",
    name: "Olivia Martin",
    role: "Founder",
    company: "EcoStyle",
    source: "Client feedback",
  },
  {
    quote:
      "The team at DivineeSoft Technology is highly professional and creative. They delivered our project on time, and the results have positively impacted our business growth and online engagement.",
    name: "Harshell Modi",
    role: "Director",
    company: "Technova Solutions",
    source: "Client feedback",
  },
  {
    quote:
      "Working with DivineeSoft Technology was a game-changer for our business. Their team understood our needs from day one and delivered a solution that exceeded our expectations.",
    name: "Ayesha Khan",
    role: "CEO",
    company: "BrightTech Solutions",
    source: "Client feedback",
  },
  {
    quote:
      "DivineeSoft Technology's expertise in digital strategy and development is outstanding. Their collaborative approach and commitment to excellence make them a reliable partner.",
    name: "Sophia Johnson",
    role: "COO",
    company: "Stellar Ventures",
    source: "Client feedback",
  },
  // Example of the format (keep it commented out, replace with real reviews):
  // {
  //   quote: "Exact words from the client…",
  //   name: "Client Name",
  //   role: "Founder",
  //   company: "Company LLC",
  //   country: "United States",
  //   rating: 5,
  //   source: "Upwork",
  //   sourceUrl: "https://www.upwork.com/freelancers/~01d8d332a61fe08ea5",
  //   projectSlug: "barberz-link",
  //   projectName: "Barberz Link",
  //   featured: true,
  // },
];
