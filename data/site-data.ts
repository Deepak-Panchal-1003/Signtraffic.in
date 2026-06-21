// data/site-data.ts
// Single source of truth for all nav sections and their pages

export type SiteItem = {
  name: string;
  slug: string;
  description?: string;
};

export type SiteSection = {
  title: string;
  slug: string;
  section: "products" | "services" | "about" | "support" | "explore";
  description?: string;
  items: SiteItem[];
};

export const siteData: SiteSection[] = [
  // ─── PRODUCTS ────────────────────────────────────────────────
  {
    title: "Exterior Signage",
    slug: "exterior-signage",
    section: "products",
    description: "Make a bold first impression with custom exterior signs built to last.",
    items: [
      { name: "Awning Signage", slug: "awning-signage", description: "Custom awnings that brand your storefront and provide weather protection." },
      { name: "Building Signs", slug: "building-signs", description: "Large-format signs mounted to your building facade for maximum visibility." },
      { name: "Curbside Pickup and Service Signs", slug: "curbside-pickup-service-signs", description: "Clear, durable signs to direct customers to your curbside service area." },
      { name: "Monument and Free Standing Signs", slug: "monument-free-standing-signs", description: "Ground-level monument signs that anchor your brand at the entrance." },
      { name: "Pylon Signs", slug: "pylon-signs", description: "Tall freestanding pylon signs that maximize visibility from roads and parking areas." },
      { name: "Channel Letters", slug: "channel-letters", description: "Individually crafted 3D letters, illuminated or non-illuminated." },
      { name: "Wall Graphics", slug: "wall-graphics", description: "Large-scale wall graphics that transform exterior surfaces into brand statements." },
    ],
  },
  {
    title: "Interior Decor Design",
    slug: "interior-decor-design",
    section: "products",
    description: "Create an immersive branded environment inside your space.",
    items: [
      { name: "ADA Compliant Signs", slug: "ada-compliant-signs", description: "Braille and tactile signs that meet ADA standards." },
      { name: "Dimensional Letters", slug: "dimensional-letters", description: "Raised letters and logos that add depth and prestige to interior walls." },
      { name: "Directories", slug: "directories", description: "Building and suite directories to guide visitors with ease." },
      { name: "Floor Graphics", slug: "floor-graphics", description: "Durable floor decals for wayfinding, branding, and promotions." },
      { name: "Window Graphics", slug: "window-graphics", description: "Perforated or frosted window graphics for privacy and branding." },
    ],
  },
  {
    title: "Custom Banners Signs and Graphics",
    slug: "custom-banners-signs-graphics",
    section: "products",
    description: "Eye-catching banners and graphics for any occasion.",
    items: [
      { name: "Banners", slug: "banners", description: "Full-color vinyl banners for events, promotions, and storefronts." },
      { name: "Flags", slug: "flags", description: "Custom feather, teardrop, and rectangular flags that wave your brand." },
      { name: "Retractable Banners", slug: "retractable-banners", description: "Portable pull-up banners ideal for trade shows and retail." },
      { name: "Step and Repeat Banners", slug: "step-and-repeat-banners", description: "Red-carpet style backdrops for events and brand activations." },
    ],
  },
  {
    title: "Exhibits and Displays",
    slug: "exhibits-and-displays",
    section: "products",
    description: "Professional display systems that command attention at any venue.",
    items: [
      { name: "Pop Up Displays", slug: "pop-up-displays", description: "Lightweight curved or straight displays that set up in minutes." },
      { name: "Tabletop Displays", slug: "tabletop-displays", description: "Compact displays perfect for registration desks and counters." },
      { name: "Trade Show Displays", slug: "trade-show-displays", description: "Full booth solutions designed to stand out on the trade show floor." },
      { name: "Tension Fabric Displays", slug: "tension-fabric-displays", description: "Seamless fabric graphics stretched over aluminum frames." },
    ],
  },
  {
    title: "Point of Purchase Signs",
    slug: "point-of-purchase-signs",
    section: "products",
    description: "Drive in-store decisions with strategic point-of-purchase signage.",
    items: [
      { name: "Counter Cards", slug: "counter-cards", description: "Small-format signs placed at checkout to promote offers." },
      { name: "Foam Board Signs", slug: "foam-board-signs", description: "Lightweight, rigid foam board signs for indoor displays." },
      { name: "POP Displays", slug: "pop-displays", description: "Freestanding display units that highlight products and specials." },
      { name: "Posters", slug: "posters", description: "High-resolution printed posters for walls, windows, and frames." },
    ],
  },
  {
    title: "Sign Hardware and Accessories",
    slug: "sign-hardware-and-accessories",
    section: "products",
    description: "Everything you need to mount, display, and secure your signs.",
    items: [
      { name: "Acrylic Sign Holders", slug: "acrylic-sign-holders", description: "Clear holders for menus, notices, and promotional materials." },
      { name: "A-Frame Signs", slug: "a-frame-signs", description: "Sidewalk sandwich boards that capture foot traffic." },
      { name: "Easels", slug: "easels", description: "Adjustable easel stands for posters and framed displays." },
      { name: "Sign Frames", slug: "sign-frames", description: "Snap, poster, and lightbox frames for quick sign swaps." },
    ],
  },
  {
    title: "Message Boards Digital Signs and Displays",
    slug: "message-boards-digital-signs-and-displays",
    section: "products",
    description: "Dynamic digital solutions that update your message in real time.",
    items: [
      { name: "Digital Signage", slug: "digital-signage", description: "Content-managed screens that deliver your message dynamically." },
      { name: "LED Message Boards", slug: "led-message-boards", description: "Programmable LED boards for storefronts and lobbies." },
      { name: "Menu Boards", slug: "menu-boards", description: "Digital menu boards for restaurants, cafes, and quick-service." },
      { name: "Indoor & Outdoor LED Signs", slug: "indoor-and-outdoor-led-signs", description: "Weatherproof LED signs visible day and night." },
      { name: "Air Quality Management System", slug: "air-quality-management-system", description: "Digital displays that monitor and communicate indoor air quality in real time." },
      { name: "Integrated Passenger Information System", slug: "integrated-passenger-information-system", description: "Real-time digital displays for transit schedules, arrivals, and passenger guidance." },
    ],
  },
  {
    title: "Promotional Items and Products",
    slug: "promotional-items-and-products",
    section: "products",
    description: "Branded merchandise that keeps your business top of mind.",
    items: [
      { name: "Apparel", slug: "apparel", description: "Custom t-shirts, polos, and jackets branded with your logo." },
      { name: "Bags", slug: "bags", description: "Tote bags, backpacks, and drawstring bags with your brand." },
      { name: "Drinkware", slug: "drinkware", description: "Custom mugs, bottles, and tumblers for daily brand exposure." },
      { name: "Promotional Giveaways", slug: "promotional-giveaways", description: "Pens, keychains, and branded items for events and campaigns." },
    ],
  },
  {
    title: "Printing and Mailing",
    slug: "printing-and-mailing",
    section: "products",
    description: "Professional print and direct mail solutions that deliver results.",
    items: [
      { name: "Brochures", slug: "brochures", description: "Tri-fold, bi-fold, and custom brochures for any marketing need." },
      { name: "Business Cards", slug: "business-cards", description: "Premium business cards that make a lasting first impression." },
      { name: "Direct Mail", slug: "direct-mail", description: "Targeted mailing campaigns that reach the right audience." },
      { name: "Postcards", slug: "postcards", description: "Full-color postcards for promotions, announcements, and events." },
    ],
  },
  {
    title: "Germ Prevention Signage",
    slug: "germ-prevention-signage",
    section: "products",
    description: "Keep your space safe with clear health and safety signage.",
    items: [
      { name: "Directional Signs", slug: "directional-signs", description: "Arrow and wayfinding signs to manage crowd flow." },
      { name: "Floor Markers", slug: "floor-markers", description: "Social distancing floor decals for queues and open spaces." },
      { name: "Hand Sanitizer Stations", slug: "hand-sanitizer-stations", description: "Branded sanitizer stands for lobbies and high-traffic areas." },
      { name: "Safety Signs", slug: "safety-signs", description: "OSHA-compliant safety and hygiene reminder signs." },
    ],
  },
  {
    title: "Medical Signage",
    slug: "medical-signage",
    section: "products",
    description: "Clear, compliant signage solutions for healthcare environments.",
    items: [
      { name: "Clinic Wayfinding", slug: "clinic-wayfinding", description: "Intuitive wayfinding systems for clinics and medical offices." },
      { name: "Hospital Directories", slug: "hospital-directories", description: "Multi-tenant directories for hospitals and medical campuses." },
      { name: "Patient Room Signs", slug: "patient-room-signs", description: "Room identification and information signs for patient areas." },
      { name: "Waiting Room Signs", slug: "waiting-room-signs", description: "Informational and calming signage for patient waiting areas." },
    ],
  },
  {
    title: "Explore by Industry",
    slug: "explore-by-industry",
    section: "products",
    description: "Find signage solutions tailored to your specific industry.",
    items: [
      { name: "Education", slug: "education", description: "Signs for schools, colleges, and educational institutions." },
      { name: "Healthcare", slug: "healthcare", description: "Compliant signage for hospitals, clinics, and wellness centers." },
      { name: "Hospitality", slug: "hospitality", description: "Branded signage for hotels, restaurants, and resorts." },
      { name: "Retail", slug: "retail", description: "Sales-driving signage for stores, malls, and pop-up shops." },
    ],
  },

  // ─── SERVICES ────────────────────────────────────────────────
  {
    title: "Design Services",
    slug: "design-services",
    section: "services",
    description: "Creative design expertise to bring your brand vision to life.",
    items: [
      { name: "Graphic Design", slug: "graphic-design", description: "Custom graphics crafted by our in-house design team." },
      { name: "Brand Identity", slug: "brand-identity", description: "Logo, color, and typography systems built for consistency." },
      { name: "Signage Consultation", slug: "signage-consultation", description: "Expert advice on the right sign solutions for your goals." },
      { name: "Digital Content Creation", slug: "digital-content-creation", description: "Motion graphics and content for digital signage screens." },
    ],
  },
  {
    title: "Installation Services",
    slug: "installation-services",
    section: "services",
    description: "Professional installation done right, the first time.",
    items: [
      { name: "Professional Installation", slug: "professional-installation", description: "Certified installers who handle every sign type safely." },
      { name: "Site Surveys", slug: "site-surveys", description: "Pre-installation surveys to plan the perfect sign placement." },
      { name: "Permit Assistance", slug: "permit-assistance", description: "We handle the permit process so you don't have to." },
      { name: "Maintenance & Repair", slug: "maintenance-repair", description: "Ongoing sign maintenance and repair to keep your signs looking great." },
    ],
  },
  {
    title: "Production Services",
    slug: "production-services",
    section: "services",
    description: "In-house production capabilities for fast turnaround and quality output.",
    items: [
      { name: "Wide Format Printing", slug: "wide-format-printing", description: "Large-scale printing for banners, wraps, and wall graphics." },
      { name: "Vehicle Wraps", slug: "vehicle-wraps", description: "Full and partial wraps that turn every vehicle into a moving billboard." },
      { name: "Digital Printing", slug: "digital-printing", description: "High-resolution digital printing for any substrate." },
      { name: "Screen Printing", slug: "screen-printing", description: "Vibrant screen printing for apparel and promotional products." },
    ],
  },

  // ─── ABOUT US ────────────────────────────────────────────────
  {
    title: "Our Company",
    slug: "our-company",
    section: "about",
    description: "Learn about the people and mission behind SIGNTRAFFIC.",
    items: [
      { name: "Our Story", slug: "our-story", description: "How SIGNTRAFFIC grew from a single location to a nationwide network." },
      { name: "Leadership Team", slug: "leadership-team", description: "Meet the team driving SIGNTRAFFIC's vision and growth." },
      { name: "Community Involvement", slug: "community-involvement", description: "How we give back to the communities we serve." },
      { name: "SIGNTRAFFIC Cares", slug: "signtraffic-cares", description: "Our social responsibility programs and charitable initiatives." },
    ],
  },
  {
    title: "Franchise",
    slug: "franchise",
    section: "about",
    description: "Own a SIGNTRAFFIC franchise and build your future with us.",
    items: [
      { name: "Franchise Opportunities", slug: "franchise-opportunities", description: "Explore available territories and investment details." },
      { name: "Why SIGNTRAFFIC", slug: "why-signtraffic", description: "The competitive advantages of joining the SIGNTRAFFIC network." },
      { name: "Training & Support", slug: "training-support", description: "Comprehensive training programs and ongoing franchisor support." },
      { name: "Franchisee Stories", slug: "franchisee-stories", description: "Real stories from SIGNTRAFFIC franchise owners." },
    ],
  },

  // ─── HELP & SUPPORT ──────────────────────────────────────────
  {
    title: "Customer Support",
    slug: "customer-support",
    section: "support",
    description: "We're here to help every step of the way.",
    items: [
      { name: "FAQs", slug: "faqs", description: "Answers to the most common questions about our products and services." },
      { name: "Contact Us", slug: "contact-us", description: "Reach our team by phone, email, or live chat." },
      { name: "Order Status", slug: "order-status", description: "Track your order from production to delivery." },
      { name: "Returns & Refunds", slug: "returns-refunds", description: "Understand our return policy and how to start a return." },
    ],
  },
  {
    title: "Resources",
    slug: "resources",
    section: "support",
    description: "Tools and guides to prepare your files and plan your project.",
    items: [
      { name: "File Preparation", slug: "file-preparation", description: "Step-by-step guides to preparing print-ready artwork files." },
      { name: "Templates", slug: "templates", description: "Downloadable templates for common sign sizes and formats." },
      { name: "Sizing Guides", slug: "sizing-guides", description: "Find the right dimensions for every sign type." },
      { name: "Material Specs", slug: "material-specs", description: "Technical specs for substrates, inks, and finishes." },
    ],
  },

  // ─── EXPLORE POSSIBILITIES ───────────────────────────────────
  {
    title: "Industries",
    slug: "industries",
    section: "explore",
    description: "Signage solutions built for the unique demands of every industry.",
    items: [
      { name: "Healthcare", slug: "healthcare", description: "Wayfinding, compliance, and patient-centered signage." },
      { name: "Education", slug: "education", description: "Campus identity, safety, and event signage." },
      { name: "Retail", slug: "retail", description: "Promotional, seasonal, and brand signage for retailers." },
      { name: "Corporate", slug: "corporate", description: "Office branding, lobbies, and executive suite signage." },
      { name: "Hospitality", slug: "hospitality", description: "Guest experience signage for hotels and restaurants." },
      { name: "Real Estate", slug: "real-estate", description: "Property signs, riders, and open house displays." },
    ],
  },
  {
    title: "Solutions",
    slug: "solutions",
    section: "explore",
    description: "Strategic signage programs that solve real business problems.",
    items: [
      { name: "Wayfinding", slug: "wayfinding", description: "Intuitive directional systems for large spaces and campuses." },
      { name: "Safety & Compliance", slug: "safety-compliance", description: "ADA, OSHA, and code-compliant signage programs." },
      { name: "Branding & Identity", slug: "branding-identity", description: "Cohesive visual identity applied across every touchpoint." },
      { name: "Events & Promotions", slug: "events-promotions", description: "Full-service event signage from concept to teardown." },
    ],
  },
];

// ─── LOOKUP HELPERS ───────────────────────────────────────────

/** Find a parent section by its slug */
export function findSection(sectionSlug: string): SiteSection | undefined {
  return siteData.find((s) => s.slug === sectionSlug);
}

/** Find a child item by parent slug + item slug */
export function findItem(
  sectionSlug: string,
  itemSlug: string
): { section: SiteSection; item: SiteItem } | undefined {
  const section = findSection(sectionSlug);
  if (!section) return undefined;
  const item = section.items.find((i) => i.slug === itemSlug);
  if (!item) return undefined;
  return { section, item };
}

/** Section label map for breadcrumbs */
export const sectionLabels: Record<SiteSection["section"], string> = {
  products: "Products",
  services: "Services",
  about: "About Us",
  support: "Help & Support",
  explore: "Explore Possibilities",
};
