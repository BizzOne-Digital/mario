import { PAGE_IMAGES } from "@/lib/media";

/**
 * Registry of every admin-editable section on the public pages.
 * Defaults equal the text/images that were originally hardcoded, so the site looks
 * identical until someone edits a section in Admin > Pages.
 */
export type SectionDefaults = {
  /** What this section controls, shown to the editor in the admin. */
  hint: string;
  eyebrow?: string;
  heading?: string;
  subheading?: string;
  paragraphs?: string[];
  bullets?: string[];
  ctaText?: string;
  ctaUrl?: string;
  image?: string;
  backgroundImage?: string;
  imageAlt?: string;
};

export type PageDefaults = {
  title: string;
  sections: Record<string, SectionDefaults>;
};

const h = PAGE_IMAGES.home;
const a = PAGE_IMAGES.about;

export const PAGE_DEFAULTS: Record<string, PageDefaults> = {
  home: {
    title: "Home",
    sections: {
      hero: {
        hint: "Top banner. Heading: use a new line to break it in two. Background image = big photo. CTA = main button.",
        eyebrow: "Riverside's Trusted Glass Specialists",
        heading: "Clear Craftsmanship.\nLasting Results.",
        subheading:
          "Custom shower enclosures, window and door glass replacement, mirrors, patio doors, and small 1st-floor storefront glass — licensed mobile glass work across Riverside, Corona, and surrounding Southern California communities.",
        ctaText: "Request a Free Estimate",
        ctaUrl: "/contact",
        backgroundImage: "/images/hero-background.png",
        imageAlt: "Express Glass residential and small commercial glass craftsmanship",
      },
      services: {
        hint: "Heading above the service cards (cards come from Admin > Services).",
        eyebrow: "Services",
        heading: "Glass solutions that fit",
        subheading:
          "Residential and light commercial glass — showers, windows, doors, and small storefront work across Southern California.",
      },
      shower: {
        hint: "Shower glass feature block. Image = left photo.",
        eyebrow: "Shower Glass",
        heading: "Custom shower doors & enclosures",
        paragraphs: [
          "Frameless and sliding configurations measured for your opening, with hardware finishes chosen for daily durability and a finished look.",
        ],
        image: h.showerFeature,
        imageAlt: "Frameless shower door",
      },
      windows: {
        hint: "Windows, doors and mirrors block. Image = window photo, Background image = patio door photo.",
        eyebrow: "Windows · Doors · Mirrors",
        heading: "Clarity where it matters",
        paragraphs: [
          "From fogged window units to patio door panels and custom mirrors, Express Glass restores light and finish with professional measurement and installation.",
        ],
        image: h.window,
        backgroundImage: h.patio,
        imageAlt: "Window replacement",
      },
      mirror: {
        hint: "Wide mirror photo inside the windows block.",
        image: h.mirror,
        imageAlt: "Custom mirror",
      },
      segments: {
        hint: "Heading above the Residential / Commercial cards.",
        heading: "Residential & light commercial",
        subheading:
          "Mobile service for homes and small businesses — showers, window and door glass, and 1st-floor storefront door lites across Riverside, Corona, and nearby communities.",
      },
      residential: {
        hint: "Residential card.",
        heading: "Residential",
        paragraphs: ["Showers, windows, doors, mirrors, and custom in-home glass projects."],
        ctaText: "Residential services →",
        ctaUrl: "/services/residential-glass-installation",
        image: h.residential,
        imageAlt: "Residential glass",
      },
      commercial: {
        hint: "Commercial card.",
        heading: "Commercial",
        paragraphs: [
          "Small 1st-floor storefronts, door lites, and business window or door glass — not high-rise or large building glazing.",
        ],
        ctaText: "Commercial services →",
        ctaUrl: "/services/commercial-glass-installation",
        image: h.commercial,
        imageAlt: "Commercial glass",
      },
      why: { hint: "Heading of the 'Why choose us' block.", heading: "Why choose Express Glass" },
      process: {
        hint: "Heading of the 'Our process' block.",
        heading: "Our process",
        subheading: "From first call to final review — clear steps, careful workmanship.",
      },
      beforeafter: {
        hint: "Before & after slider. Image = BEFORE photo, Background image = AFTER photo.",
        heading: "Before & after",
        subheading: "See how precise measurement and installation transform everyday glass openings.",
        image: h.beforeAfter.before,
        backgroundImage: h.beforeAfter.after,
      },
      areas: {
        hint: "Service areas block (the area list is in Admin > Settings).",
        heading: "Service areas",
        subheading:
          "Mobile residential and commercial glass service across Riverside County, Orange County, and nearby communities.",
      },
      gallery: { hint: "Gallery preview heading.", heading: "Gallery preview" },
      testimonials: { hint: "Testimonials heading.", heading: "What customers say" },
      faq: {
        hint: "FAQ block on the home page.",
        heading: "FAQ",
        subheading: "Quick answers about estimates, appointments, and service.",
      },
      cta: {
        hint: "Bottom call-to-action banner. Image = banner background.",
        heading: "Ready for clearer results?",
        subheading: "Request a free estimate or call Express Glass today.",
        ctaText: "Request Free Estimate",
        ctaUrl: "/contact",
        image: h.cta,
      },
    },
  },
  about: {
    title: "About",
    sections: {
      hero: {
        hint: "Top banner. Heading = page title, Subheading = text under it. Leave Subheading empty to use the 'years of experience' line from Settings.",
        eyebrow: "About",
        heading: "About Express Glass",
        subheading: "",
        image: a.hero,
        imageAlt: "Express Glass residential installation",
      },
      story: {
        hint: "Company story. First paragraph empty = uses 'Company history' from Settings. Image = right photo.",
        heading: "Company story",
        paragraphs: [
          "",
          "With more than 50 years of industry experience behind the Express Glass name, we focus on customer service, careful measurement, and lasting workmanship for residential and commercial projects across Riverside, Corona, and surrounding Southern California communities.",
        ],
        image: a.story,
        imageAlt: "Precision glass measurement",
      },
      owner: {
        hint: "Message from the owner. Heading empty = 'Message from <owner name>'. Image = owner photo.",
        heading: "",
        paragraphs: [
          "Every project starts with listening—understanding how you use the space, what failed, and what “done right” looks like for you. Whether it’s a shower enclosure, a fogged window, or a storefront panel, we bring mobile service and clear communication to Riverside, Corona, and surrounding communities.",
        ],
        image: a.mario,
        imageAlt: "Owner of Express Glass",
      },
      experience: {
        hint: "Card 1 of 3 (Experience).",
        heading: "Experience",
        paragraphs: ["Decades of glass industry heritage with Southern California service since 2003."],
        image: a.experience,
      },
      craft: {
        hint: "Card 2 of 3 (Craftsmanship).",
        heading: "Craftsmanship",
        paragraphs: [
          "Precise measurement, careful installation, and attention to seals, alignment, and finish.",
        ],
        image: a.craft,
      },
      mobile: {
        hint: "Card 3 of 3 (Mobile service).",
        heading: "Mobile service",
        paragraphs: ["We come to your home or business across our regional service area."],
        image: a.mobile,
      },
      scope: {
        hint: "Residential & light commercial block. Paragraph 1 = main text, 2 = 'Mobile service model', 3 = 'Values'.",
        heading: "Residential & light commercial",
        paragraphs: [
          "From custom shower doors and window glass to door lites and small 1st-floor storefronts, Express Glass supports home and small-business projects with licensed, bonded, and insured service — we do not take on high-rise or large commercial building glazing.",
          "appointment-based visits to your property—no need to haul broken glass across town.",
          "clear estimates, honest repair-vs-replace advice, and workmanship you can inspect at final walk-through.",
        ],
      },
      areas: {
        hint: "Where we serve block.",
        heading: "Where we serve",
        subheading:
          "Mobile coverage across Riverside County, parts of Orange County, and nearby Southern California communities.",
      },
      cta: {
        hint: "Bottom call-to-action banner. Image = banner background.",
        heading: "Plan your next glass project",
        subheading: "Request a free estimate or call Express Glass to discuss your opening.",
        image: a.hero,
      },
    },
  },
  services: {
    title: "Services",
    sections: {
      hero: {
        hint: "Top banner. Leave Subheading empty for the automatic text that lists your service areas.",
        eyebrow: "Services",
        heading: "Glass Services",
        subheading: "",
        image: PAGE_IMAGES.services.hero,
        imageAlt: "Express Glass residential and light commercial services",
      },
    },
  },
  gallery: {
    title: "Gallery",
    sections: {
      hero: {
        hint: "Top banner (photos themselves are managed in Admin > Gallery).",
        eyebrow: "Portfolio",
        heading: "Project Gallery",
        subheading:
          "Residential and commercial glass projects — filter by category and open images for a closer look. Showcase photos illustrate the work we do; project-specific photos appear as they are published from the admin gallery.",
        image: PAGE_IMAGES.gallery.hero,
        imageAlt: "Express Glass project gallery",
      },
    },
  },
  testimonials: {
    title: "Testimonials",
    sections: {
      hero: {
        hint: "Top banner (reviews are managed in Admin > Testimonials).",
        eyebrow: "Reviews",
        heading: "Testimonials",
        subheading:
          "Feedback from approved customers. We do not invent public reviews—approved testimonials appear here after admin review.",
        image: PAGE_IMAGES.testimonials.hero,
        imageAlt: "Express Glass customer testimonials",
      },
    },
  },
  faq: {
    title: "FAQ",
    sections: {
      hero: {
        hint: "Top banner (questions are managed in Admin > FAQs).",
        eyebrow: "Help",
        heading: "Frequently Asked Questions",
        subheading: "Browse by category or search by keyword. Need something specific? Call or use the contact form.",
        image: PAGE_IMAGES.faq.hero,
        imageAlt: "Express Glass FAQ",
      },
    },
  },
  "service-areas": {
    title: "Service Areas",
    sections: {
      hero: {
        hint: "Top banner. Leave Subheading empty to use the 'Mobile service notice' from Settings.",
        eyebrow: "Coverage",
        heading: "Service Areas",
        subheading: "",
        image: PAGE_IMAGES.serviceAreas.hero,
        imageAlt: "Southern California glass service area",
      },
    },
  },
  blog: {
    title: "Blog",
    sections: {
      hero: {
        hint: "Top banner (posts are managed in Admin > Blogs).",
        eyebrow: "Insights",
        heading: "Blog",
        subheading:
          "Practical guidance on shower doors, windows, and glass care for Riverside-area homes and businesses.",
        image: PAGE_IMAGES.blog.hero,
        imageAlt: "Express Glass blog",
      },
    },
  },
  contact: {
    title: "Contact",
    sections: {
      hero: {
        hint: "Top banner of the contact page (no photo on this banner).",
        eyebrow: "Get in touch",
        heading: "Contact Express Glass",
        subheading:
          "Fully mobile service — call for the fastest response, or send a message with your project details.",
      },
    },
  },
};
