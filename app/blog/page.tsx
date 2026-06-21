import React from "react";
import Link from "next/link";
import Image from "next/image";

// ==========================================
// 1. DATA DICTIONARIES (Clean & Structured)
// ==========================================

const CATEGORIES = [
  { name: "How To's", href: "#how-tos" },
  { name: "About Products", href: "#about-products" },
  { name: "For Your Industry", href: "#for-your-industry" },
  { name: "Miscellaneous & Trending", href: "#miscellaneous-trending" },
  { name: "Materials Used", href: "#materials-used" },
  { name: "Case Studies", href: "#case-studies" },
];

const HOW_TO_ARTICLES = [
  {
    id: "ht-1",
    badge: "Design Tips",
    title: "Spring Into Success: Why Your Business Signage Needs a Refresh",
    excerpt: "Spring is in the air! The world is shaking off winter's chill, vibrant colors are returning and a sense of renewal is sweeps through markets...",
    image: "cro1", 
    alt: "Spring cherry blossoms around outdoor campus signage",
    href: "#"
  },
  {
    id: "ht-2",
    badge: "Brand Plan",
    title: "How to Create a Sign and Graphics Plan For Your Business",
    excerpt: "Whether your business is well-established or just getting started, signs and graphics are a key component to building your authentic brand authority...",
    image: "cro2", 
    alt: "FASTSIGNS logo on a solid red background",
    href: "#"
  },
  {
    id: "ht-3",
    badge: "Event Planning",
    title: "How Directories Are the Heart of a Better Experience at Big Events",
    excerpt: "Planning an event involves many moving pieces. Like an intricate matrix of signals, clear directories orchestrate visitor movement flawlessly...",
    image: "cro3", 
    alt: "An event directory map layout",
    href: "#"
  }
];

const ABOUT_PRODUCTS_ARTICLES = [
  {
    id: "ap-1",
    badge: "Retail Display",
    title: "Beyond the Storefront: How Interior Retail Signage Influences Consumer Behavior and Boosts Sales",
    excerpt: "As a retail business owner, the journey is filled with highs and lows. As you daily open your doors, you're constantly finding ways to satisfy customer needs, balance inventory and outpace fierce competition. While retail marketing can feel uncertain in a world of financial instability, the good news is that current findings reveal that the landscape isn't set to negatively impact consumer spending. In fact, projects show visual communication is more vital than ever to captivate custom eyes safely...",
    image: "cro1", 
    alt: "Person holding retail shopping bags walking down street",
    href: "#"
  },
  {
    id: "ap-2",
    badge: "Outdoor Signs",
    title: "A Behind-the-Scenes Look at How Sign Installation Works",
    excerpt: "A marketing leader can spend months perfecting a brand from determining the right logo color to selecting the ideal typography structure...",
    image: "cro2", 
    alt: "Worker in boom lift crane installing exterior brick building banner signage",
    href: "#"
  },
  {
    id: "ap-3",
    badge: "Exhibits & Displays",
    title: "Bringing an Event to Life: The Ultimate Signage Playbook for Summer Events",
    excerpt: "Picture the sun setting on a perfect summer evening, painting the sky above a stunning outdoor venue. The music is pulsing, the layout crisp...",
    image: "cro3", 
    alt: "Interior arena or airport event terminal directory and graphics wrap display",
    href: "#"
  }
];

const FOR_YOUR_INDUSTRY_ARTICLES = [
  {
    id: "fyi-1",
    badge: "Logistics & Supply",
    title: "Beyond the Boxes: How Strategic Visual Solutions Unlock Warehouse Efficiency",
    excerpt: "Employ inspirational wall murals to communicate employee gratitude. For a busy warehouse to be successful, it must become optimized...",
    image: "cro4",
    alt: "Warehouse dynamic graphical wall wraps with motivational text",
    href: "#"
  },
  {
    id: "fyi-2",
    badge: "Education Facilities",
    title: "Custom Signs to Create Engaging Learning Spaces",
    excerpt: "Engaging learning environments enhance the student experience. While summer brings to mind images of travel, back-to-school setups thrive...",
    image: "cro1",
    alt: "Modern educational facility lobby with corporate branding and layout signs",
    href: "#"
  },
  {
    id: "fyi-3",
    badge: "Corporate Strategy",
    title: "Biophilic Design: A Key to Unlocking Well-Being",
    excerpt: "FASTSIGNS brings a creative wall mural to life at a Colorado community. Photo credit: Buddy Williams in our last design deep dive...",
    image: "cro2",
    alt: "Interior multi-panel wall installation displaying an epic mountain forest vista",
    href: "#"
  }
];

const MISC_TRENDING_ARTICLES = [
  {
    id: "mt-1",
    badge: "Trends & Insights",
    title: "2026 Pantone Color and Pantone Colors Through the Years",
    excerpt: "First Off, What Are Pantone Colors? It is a universal vocabulary of color that facilitates color-specific choices through every layer of production...",
    image: "cro3",
    alt: "Minimalist fashion photo highlighting Pantone color swatch coordinates",
    href: "#"
  },
  {
    id: "mt-2",
    badge: "Color Psychology",
    title: "The Best Colors for Business Signs: What Attracts Customers",
    excerpt: "Up to 90% of purchasing decisions are based on color alone. Up to 90% of product selections are founded strictly on ambient color palettes...",
    image: "cro4",
    alt: "Silhouette profile look inside a bright, colorful retail store aisle display",
    href: "#"
  },
  {
    id: "mt-3",
    badge: "Wayfinding Systems",
    title: "Wayfinding Signs: 5 Holiday Retail Solutions for a Seamless Shopping Experience",
    excerpt: "Wayfinding signage at shopping centers improves visibility and brand identity, making the global customer experience highly intuitive...",
    image: "cro1",
    alt: "Customers looking at a large outdoor digital directory totem sign structure",
    href: "#"
  }
];

const CASE_STUDIES_ARTICLES = [
  {
    id: "cs-1",
    badge: "Entertainment Space",
    title: "Del Mar Horsepark Makeover Story",
    excerpt: "Custom Visuals Take the Reins in Horsepark's Makeover The Challenge: Del Mar Horsepark, a sprawling 65-acre premier destination venue...",
    image: "cro2",
    alt: "Show jumper on horseback riding alongside customized grand prix branded perimeter banners",
    href: "#"
  },
  {
    id: "cs-2",
    badge: "Public Commission",
    title: "Hattiesburg Convention Commission Scale",
    excerpt: "Commemorating History with High-Impact Visuals at Scale The Challenge: Hattiesburg Convention Commission wanted to make a bold statement...",
    image: "cro3",
    alt: "Vibrant architectural historical image installation outside public plaza walk",
    href: "#"
  },
  {
    id: "cs-3",
    badge: "Wholesale Strategy",
    title: "Walker Lumber Branding Makeover",
    excerpt: "Designing a Warehouse that Wow's from the Outside In The Challenge: Walker Lumber is a top contractor and retailer seeking transformation...",
    image: "cro4",
    alt: "Exterior corporate storefront warehouse design showing custom commercial vehicle graphics wraps",
    href: "#"
  }
];

// Helper function to dynamically pull requested placeholders cleanly 
const getImgSrc = (imgName: string): string => {
  const images: Record<string, string> = {
    cro1: "/cro1.jpg",
    cro2: "/cro2.jpg",
    cro3: "/cro3.jpg",
    cro4: "/cro4.jpg",
  };

  return images[imgName] || "/cro1.jpg";
};

// ==========================================
// 2. MAIN ENHANCED COMPONENT
// ==========================================
export default function BlogPage() {
  return (
    <div className="bg-[#fcfcfd] min-h-screen antialiased text-slate-900 selection:bg-ink selection:text-white">
      
      {/* HERO HERO CONTAINER HEADER REGION */}
      <header className="w-full bg-gradient-to-b from-slate-50 to-transparent border-b border-slate-100/80 mb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-10">
          
          {/* Breadcrumb Navigation Row */}
          
          {/* Master Title & Subheading layout setup */}
          <div className="max-w-4xl mb-10">
            <h1 className="text-slate-900 text-2xl md:text-3xl font-black tracking-tight leading-none mb-4">
              The <span className="text-[#0066a6]">SIGNTRAFFIC</span><span className="text-[#a6192e]">&reg;</span> Blog
            </h1>
            <p className="text-slate-600 text-base sm:text-lg lg:text-xl font-normal leading-relaxed">
              Actionable visual strategy tips, graphics trends, design industry advice, and layout inspiration to elevate your storefront brand footprint.
            </p>
          </div>

          {/* Modern Categorized Filter Sticky Grid Navigation Wrapper */}
          <div className="bg-slate-900 text-white rounded-2xl p-2 sm:p-3 flex flex-col md:flex-row items-center justify-between gap-4 shadow-xl shadow-slate-950/10">
            <div className="flex items-center gap-3 pl-3 py-2">
              <span className="w-2 h-2 rounded-full bg-ink animate-pulse"></span>
              <span className="text-xs font-bold text-slate-300 uppercase tracking-widest">Explore Categories:</span>
            </div>
            <nav className="w-full md:w-auto">
              <ul className="flex flex-wrap items-center justify-center md:justify-end gap-1.5 text-xs font-bold">
                {CATEGORIES.map((cat) => (
                  <li key={cat.name}>
                    <Link 
                      href={cat.href} 
                      className="inline-block px-4 py-2 rounded-xl bg-slate-800/60 text-slate-200 hover:text-white hover:bg-ink transition-all duration-200 shadow-sm"
                    >
                      {cat.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

        </div>
      </header>

      {/* COMPONENT BODY ELEMENT FEEDS CONTAINER */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24 pb-28">
        
        {/* =========================================================================
            FEATURED BLOCK: MOST RECENT POSTS (Stunning Split Focus Layout Layout)
            ========================================================================= */}
        <section className="scroll-mt-10">
          <div className="flex items-center justify-between mb-8 pb-3 border-b border-slate-200">
            <div className="flex items-center gap-3">
              <span className="w-1.5 h-6 bg-[#0066a6] rounded-full"></span>
              <h2 className="text-2xl md:text-3xl font-black text-slate-950 tracking-tight">Most Recent Insights</h2>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            
            {/* Massive Hero Highlight Card Container (cro1) */}
            <article className="lg:col-span-7 flex flex-col justify-between group bg-canvas border border-slate-100 rounded-3xl p-5 shadow-sm hover:shadow-xl hover:border-slate-200/60 transition-all duration-300">
              <div>
                <div className="relative w-full aspect-[16/10] sm:aspect-[16/9] rounded-2xl overflow-hidden mb-6 bg-slate-100 shadow-inner">
                  <Image 
                    src={getImgSrc(ABOUT_PRODUCTS_ARTICLES[0].image)} 
                    alt={ABOUT_PRODUCTS_ARTICLES[0].alt}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 55vw"
                    className="object-cover transition-transform duration-500 scale-100 group-hover:scale-[1.02]"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-slate-950/80 backdrop-blur-md text-white text-[10px] font-extrabold px-3 py-1.5 rounded-lg uppercase tracking-widest shadow-sm">
                      {ABOUT_PRODUCTS_ARTICLES[0].badge}
                    </span>
                  </div>
                </div>
                <h3 className="text-xl sm:text-2xl font-black text-slate-900 mb-4 leading-snug group-hover:text-[#0066a6] transition-colors">
                  <Link href={ABOUT_PRODUCTS_ARTICLES[0].href}>
                    {ABOUT_PRODUCTS_ARTICLES[0].title}
                  </Link>
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed mb-6">
                  {ABOUT_PRODUCTS_ARTICLES[0].excerpt}
                </p>
              </div>
              <div className="pt-2 border-t border-slate-50">
                <Link href={ABOUT_PRODUCTS_ARTICLES[0].href} className="inline-flex items-center font-bold text-xs uppercase text-[#a6192e] tracking-widest group-hover:translate-x-1 transition-transform">
                  Read Article Details <span className="ml-2 text-sm font-light">&rarr;</span>
                </Link>
              </div>
            </article>

            {/* Right Mini Stack Sidebar Column Frame Layout (cro2 & cro3) */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-6">
              {ABOUT_PRODUCTS_ARTICLES.slice(1).map((article) => (
                <article key={article.id} className="group bg-canvas border border-slate-100 rounded-2xl p-4 flex flex-col sm:flex-row gap-5 items-center flex-1 shadow-sm hover:shadow-md transition-all">
                  <div className="relative w-full sm:w-40 md:w-48 aspect-[16/10] sm:aspect-square rounded-xl overflow-hidden bg-slate-50 flex-shrink-0">
                    <Image 
                      src={getImgSrc(article.image)} 
                      alt={article.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, 200px"
                      className="object-cover"
                    />
                  </div>
                  <div className="flex flex-col justify-between h-full py-1">
                    <div>
                      <span className="inline-block text-[9px] font-black tracking-wider text-[#0066a6] uppercase bg-blue-50 text-blue-700 px-2.5 py-0.5 rounded mb-2">
                        {article.badge}
                      </span>
                      <h3 className="text-sm font-bold text-slate-950 mb-2 leading-snug group-hover:text-[#a6192e] transition-colors line-clamp-2">
                        <Link href={article.href}>{article.title}</Link>
                      </h3>
                    </div>
                    <Link href={article.href} className="inline-flex items-center text-xs font-bold text-slate-500 hover:text-slate-900 mt-2">
                      Read Post <span className="ml-1 text-xs transition-transform group-hover:translate-x-0.5">&rarr;</span>
                    </Link>
                  </div>
                </article>
              ))}
            </div>

          </div>
        </section>

        {/* SECTION 2: HOW TO'S (Dynamic Grid) */}
        <section id="how-tos" className="scroll-mt-28">
          <div className="flex justify-between items-end mb-8 pb-3 border-b border-slate-200">
            <div className="flex items-center gap-3">
              <span className="w-1.5 h-6 bg-ink rounded-full"></span>
              <h2 className="text-2xl md:text-3xl font-black text-slate-950 tracking-tight">How To's</h2>
            </div>
            <Link href="#" className="px-5 py-2 border-2 border-slate-200 text-slate-700 rounded-xl text-xs font-bold hover:bg-slate-900 hover:text-white hover:border-slate-900 transition-all duration-200">
              View Category Feed
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {HOW_TO_ARTICLES.map((article) => (
              <article key={article.id} className="flex flex-col bg-canvas border border-slate-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 group">
                <div className="relative w-full aspect-[16/10] bg-slate-100">
                  <Image src={getImgSrc(article.image)} alt={article.alt} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover" />
                </div>
                <div className="p-6 flex flex-col flex-grow">
                  <span className="self-start text-[10px] font-black text-slate-500 bg-slate-100 rounded px-2.5 py-1 mb-3.5 uppercase tracking-wider">{article.badge}</span>
                  <h3 className="text-base sm:text-lg font-bold mb-2.5 leading-snug tracking-tight text-slate-900 group-hover:text-[#0066a6] transition-colors">
                    <Link href={article.href}>{article.title}</Link>
                  </h3>
                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mb-5 flex-grow line-clamp-3">{article.excerpt}</p>
                  <Link href={article.href} className="inline-flex items-center text-xs font-black uppercase tracking-wider text-[#a6192e] group-hover:translate-x-0.5 transition-transform">
                    Read Story <span className="ml-1">&rarr;</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* SECTION 3: ABOUT PRODUCTS */}
        <section id="about-products" className="scroll-mt-28">
          <div className="flex justify-between items-end mb-8 pb-3 border-b border-slate-200">
            <div className="flex items-center gap-3">
              <span className="w-1.5 h-6 bg-[#0066a6] rounded-full"></span>
              <h2 className="text-2xl md:text-3xl font-black text-slate-950 tracking-tight">About Products</h2>
            </div>
            <Link href="#" className="px-5 py-2 border-2 border-slate-200 text-slate-700 rounded-xl text-xs font-bold hover:bg-slate-900 hover:text-white hover:border-slate-900 transition-all duration-200">
              View Category Feed
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {ABOUT_PRODUCTS_ARTICLES.map((article) => (
              <article key={article.id} className="flex flex-col bg-canvas border border-slate-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 group">
                <div className="relative w-full aspect-[16/10] bg-slate-100">
                  <Image src={getImgSrc(article.image)} alt={article.alt} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover" />
                </div>
                <div className="p-6 flex flex-col flex-grow">
                  <span className="self-start text-[10px] font-black text-slate-500 bg-slate-100 rounded px-2.5 py-1 mb-3.5 uppercase tracking-wider">{article.badge}</span>
                  <h3 className="text-base sm:text-lg font-bold mb-2.5 leading-snug tracking-tight text-slate-900 group-hover:text-[#0066a6] transition-colors">
                    <Link href={article.href}>{article.title}</Link>
                  </h3>
                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mb-5 flex-grow line-clamp-3">{article.excerpt}</p>
                  <Link href={article.href} className="inline-flex items-center text-xs font-black uppercase tracking-wider text-[#a6192e] group-hover:translate-x-0.5 transition-transform">
                    Read Story <span className="ml-1">&rarr;</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* SECTION 4: FOR YOUR INDUSTRY */}
        <section id="for-your-industry" className="scroll-mt-28">
          <div className="flex justify-between items-end mb-8 pb-3 border-b border-slate-200">
            <div className="flex items-center gap-3">
              <span className="w-1.5 h-6 bg-ink rounded-full"></span>
              <h2 className="text-2xl md:text-3xl font-black text-slate-950 tracking-tight">For Your Industry</h2>
            </div>
            <Link href="#" className="px-5 py-2 border-2 border-slate-200 text-slate-700 rounded-xl text-xs font-bold hover:bg-slate-900 hover:text-white hover:border-slate-900 transition-all duration-200">
              View Category Feed
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {FOR_YOUR_INDUSTRY_ARTICLES.map((article) => (
              <article key={article.id} className="flex flex-col bg-canvas border border-slate-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 group">
                <div className="relative w-full aspect-[16/10] bg-slate-100">
                  <Image src={getImgSrc(article.image)} alt={article.alt} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover" />
                </div>
                <div className="p-6 flex flex-col flex-grow">
                  <span className="self-start text-[10px] font-black text-slate-500 bg-slate-100 rounded px-2.5 py-1 mb-3.5 uppercase tracking-wider">{article.badge}</span>
                  <h3 className="text-base sm:text-lg font-bold mb-2.5 leading-snug tracking-tight text-slate-900 group-hover:text-[#0066a6] transition-colors">
                    <Link href={article.href}>{article.title}</Link>
                  </h3>
                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mb-5 flex-grow line-clamp-3">{article.excerpt}</p>
                  <Link href={article.href} className="inline-flex items-center text-xs font-black uppercase tracking-wider text-[#a6192e] group-hover:translate-x-0.5 transition-transform">
                    Read Story <span className="ml-1">&rarr;</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* SECTION 5: MISCELLANEOUS & TRENDING */}
        <section id="miscellaneous-trending" className="scroll-mt-28">
          <div className="flex justify-between items-end mb-8 pb-3 border-b border-slate-200">
            <div className="flex items-center gap-3">
              <span className="w-1.5 h-6 bg-[#0066a6] rounded-full"></span>
              <h2 className="text-2xl md:text-3xl font-black text-slate-950 tracking-tight">Miscellaneous &amp; Trending</h2>
            </div>
            <Link href="#" className="px-5 py-2 border-2 border-slate-200 text-slate-700 rounded-xl text-xs font-bold hover:bg-slate-900 hover:text-white hover:border-slate-900 transition-all duration-200">
              View Category Feed
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {MISC_TRENDING_ARTICLES.map((article) => (
              <article key={article.id} className="flex flex-col bg-canvas border border-slate-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 group">
                <div className="relative w-full aspect-[16/10] bg-slate-100">
                  <Image src={getImgSrc(article.image)} alt={article.alt} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover" />
                </div>
                <div className="p-6 flex flex-col flex-grow">
                  <span className="self-start text-[10px] font-black text-slate-500 bg-slate-100 rounded px-2.5 py-1 mb-3.5 uppercase tracking-wider">{article.badge}</span>
                  <h3 className="text-base sm:text-lg font-bold mb-2.5 leading-snug tracking-tight text-slate-900 group-hover:text-[#0066a6] transition-colors">
                    <Link href={article.href}>{article.title}</Link>
                  </h3>
                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mb-5 flex-grow line-clamp-3">{article.excerpt}</p>
                  <Link href={article.href} className="inline-flex items-center text-xs font-black uppercase tracking-wider text-[#a6192e] group-hover:translate-x-0.5 transition-transform">
                    Read Story <span className="ml-1">&rarr;</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* SECTION 6: MATERIALS USED (Special Spotlight Callout Card) */}
        <section id="materials-used" className="scroll-mt-28">
          <div className="mb-8 pb-3 border-b border-slate-200">
            <div className="flex items-center gap-3">
              <span className="w-1.5 h-6 bg-slate-800 rounded-full"></span>
              <h2 className="text-2xl md:text-3xl font-black text-slate-950 tracking-tight">Materials Used Spotlight</h2>
            </div>
          </div>

          <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-blue-950 rounded-3xl overflow-hidden shadow-xl border border-slate-800 p-6 sm:p-10 flex flex-col lg:flex-row items-center gap-8 lg:gap-12">
            <div className="relative w-full lg:w-1/2 aspect-[16/10] rounded-2xl overflow-hidden shadow-md">
              <Image 
                src={getImgSrc('cro4')} 
                alt="Creative Vinyl Wrap Signs on industrial vehicles" 
                fill 
                className="object-cover" 
              />
            </div>
            <div className="w-full lg:w-1/2 flex flex-col justify-center">
              <span className="self-start text-[10px] font-extrabold text-[#0066a6] bg-blue-500/10 border border-blue-500/20 rounded-full px-3 py-1 mb-4 uppercase tracking-widest">
                Premium Vinyl
              </span>
              <h3 className="text-2xl font-black text-white mb-4 leading-tight">
                Creative Fleet Vinyl Wrap Signs
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed mb-6 max-w-xl">
                You see them turning heads on the highway and command presence in crowded parking lots: local service vehicles securely wrapped in colorful premium vinyl, instantly transforming everyday commutes into high-converting rolling promotional canvases.
              </p>
              <div>
                <Link href="#" className="inline-flex items-center text-xs font-bold uppercase tracking-widest text-white bg-ink px-5 py-3 rounded-xl hover:opacity-80 shadow-md transition-colors">
                  Explore Material Features <span className="ml-2">&rarr;</span>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 7: CASE STUDIES */}
        <section id="case-studies" className="scroll-mt-28">
          <div className="flex justify-between items-end mb-8 pb-3 border-b border-slate-200">
            <div className="flex items-center gap-3">
              <span className="w-1.5 h-6 bg-ink rounded-full"></span>
              <h2 className="text-2xl md:text-3xl font-black text-slate-950 tracking-tight">Real-World Case Studies</h2>
            </div>
            <Link href="#" className="px-5 py-2 border-2 border-slate-200 text-slate-700 rounded-xl text-xs font-bold hover:bg-slate-900 hover:text-white hover:border-slate-900 transition-all duration-200">
              View Case Studies
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {CASE_STUDIES_ARTICLES.map((article) => (
              <article key={article.id} className="flex flex-col bg-canvas border border-slate-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 group">
                <div className="relative w-full aspect-[16/10] bg-slate-100">
                  <Image src={getImgSrc(article.image)} alt={article.alt} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover" />
                </div>
                <div className="p-6 flex flex-col flex-grow">
                  <span className="self-start text-[10px] font-black text-slate-500 bg-slate-100 rounded px-2.5 py-1 mb-3.5 uppercase tracking-wider">{article.badge}</span>
                  <h3 className="text-base sm:text-lg font-bold mb-2.5 leading-snug tracking-tight text-slate-900 group-hover:text-[#0066a6] transition-colors">
                    <Link href={article.href}>{article.title}</Link>
                  </h3>
                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mb-5 flex-grow line-clamp-3">{article.excerpt}</p>
                  <Link href={article.href} className="inline-flex items-center text-xs font-black uppercase tracking-wider text-[#a6192e] group-hover:translate-x-0.5 transition-transform">
                    Read Case Study <span className="ml-1">&rarr;</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>

      </main>
    </div>
  );
}