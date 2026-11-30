import Link from "next/link";
import Image from "next/image";
import { Arrow, SectionLabel, sectionStyles } from "./ui";

const capabilities = [
  { title: "Photography & videography", text: "From concept and scripting to production and publishing. Product shoots, portraits, fashion, food, architecture, events, corporate films, commercials, testimonials and brand documentaries." },
  { title: "Content creation", text: "Words that give your brand a voice. Website copy, brochures, blogs, articles, case studies, white papers, annual reports, press releases and campaign collateral." },
  { title: "Social media management", text: "Build a consistent presence with content planning, creative posts and community engagement across Facebook, Instagram, LinkedIn, YouTube, Pinterest and X." },
  { title: "Web development & UI/UX", text: "Website design, development and app design shaped around your business, with accessible experiences that make it easier for customers to connect." },
  { title: "Public relations", text: "Corporate communication, media and community relations, press releases, events, crisis communication and brand campaigns that bring your story to the right people." },
  { title: "Artist management", text: "Talent partnerships across entertainment and music. Our portfolio includes work with Tollywood artists and musicians such as EPR Iyer and Cizzy, alongside brand collaborations and jingles." },
];

export function BrochureCapabilities() {
  return <section aria-labelledby="more-capabilities" className={`${sectionStyles} border-t border-line`}>
    <SectionLabel>ONE TEAM. A WIDER CREATIVE WORLD.</SectionLabel>
    <h2 id="more-capabilities" className="mt-5 text-4xl font-semibold tracking-tight md:text-5xl">More ways to move <span className="text-brand">your brand.</span></h2>
    <p className="mt-6 max-w-2xl text-sm leading-7 text-muted">Beyond individual campaigns, we bring content, design, web, video and digital together. From a new brand launch to an ongoing creative partnership, we build around what your business needs.</p>
    <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">{capabilities.map(({ title, text }) => <article key={title} className="rounded-2xl border border-line p-6 md:p-8"><h3 className="text-xl font-semibold">{title}</h3><p className="mt-4 text-sm leading-7 text-muted">{text}</p><Link href={`/contact?service=${encodeURIComponent(title)}`} className="mt-6 inline-flex items-center gap-4 text-sm text-brand hover:underline">Talk to us <Arrow /></Link></article>)}</div>
  </section>;
}

const partnerships = [
  { brand: "A N John Salons & Academy", sector: "FASHION & LIFESTYLE", text: "Social media management, graphics and content creation brought together in a complete media partnership.", image: "/work/projects/anjohn/01.webp", href: "/work/anjohn", tags: ["Social content", "Creative direction"] },
  { brand: "Infinity Jewels", sector: "JEWELLERY", text: "PR, shoots and motion graphics supporting the brand's presence and ongoing audience engagement.", image: null, href: null, tags: ["Public relations", "Shoots", "Motion graphics"] },
  { brand: "WOW! Momo Foods", sector: "FOOD & BEVERAGE", text: "Media and influencer campaigns across WOW! Momo Instant, WOW! Kulfi, WOW! China and Coco Charge.", image: "/work/projects/wow-kulfi/01.webp", href: "/work/wow-kulfi", tags: ["Media campaigns", "Influencer marketing"] },
  { brand: "Ambuja Neotia", sector: "HOSPITALITY & RETAIL", text: "Campaigns for Afraa, Conclave Club, Loafers Cafe, Sonar Tori and The Orient, alongside project work for malls.", image: null, href: null, tags: ["Hospitality campaigns", "Retail creatives"] },
  { brand: "Turtle", sector: "FASHION & E-COMMERCE", text: "Product shoots, graphics, social content and reels supporting the clothing brand's e-commerce presence.", image: "/work/projects/turtle/01.webp", href: "/work/turtle", tags: ["Product shoots", "Social content", "Reels"] },
  { brand: "Times Music Bangla", sector: "FILMS & MUSIC", text: "Influencer campaigns for songs from Sentimentaal and Bohurupi, connecting film music with creator communities.", image: null, href: null, tags: ["Influencer marketing", "Music campaigns"] },
];

export function BrochurePartnerships() {
  return <section aria-labelledby="brand-partnerships" className={`${sectionStyles} border-t border-line`}>
    <div className="flex flex-col justify-between gap-7 lg:flex-row lg:items-end">
      <div><SectionLabel>BRANDS. STORIES. COLLABORATIONS.</SectionLabel><h2 id="brand-partnerships" className="mt-5 max-w-3xl text-[clamp(34px,4.5vw,64px)] leading-[1.08] font-semibold tracking-[-.045em]">A closer look at<br className="hidden md:block" /> <span className="text-brand">our partnerships.</span></h2></div>
      <p className="max-w-md text-sm leading-7 text-muted">From Kolkata businesses to national campaigns. Meet the brands we work with, and the creative work we build together.</p>
    </div>
    <div className="mt-10 grid gap-5 md:mt-12 md:grid-cols-2 xl:grid-cols-3">{partnerships.map(({ brand, sector, text, image, href, tags }, index) => <article key={brand} className="flex flex-col overflow-hidden rounded-2xl border border-line bg-[#101010]">
      <div className="relative aspect-[16/9] overflow-hidden border-b border-line bg-[#191919]">
        {image ? <Image src={image} alt={`${brand} selected creative work`} fill sizes="(max-width: 767px) 90vw, (max-width: 1279px) 45vw, 30vw" className="object-cover" /> : <div className="flex h-full items-center justify-center bg-[radial-gradient(ellipse_at_bottom_right,#ffda0015,transparent_70%)] px-8"><p className="max-w-[280px] text-center text-[clamp(26px,3vw,42px)] leading-tight font-semibold tracking-[-.04em] text-foreground/90">{brand}<span className="text-brand">.</span></p></div>}
        <span className="absolute top-4 left-4 rounded-full border border-white/15 bg-black/80 px-3 py-1.5 font-mono text-[10px] text-white">{String(index + 1).padStart(2, "0")}</span>
      </div>
      <div className="flex flex-1 flex-col p-6 md:p-7"><p className="text-[9px] tracking-[.16em] text-brand">{sector}</p><h3 className="mt-3 text-2xl leading-tight font-semibold tracking-tight">{brand}</h3><p className="mt-4 text-sm leading-7 text-muted">{text}</p><ul aria-label="Partnership services" className="mt-5 mb-7 flex flex-wrap gap-2">{tags.map(tag => <li key={tag} className="rounded-full border border-line px-3 py-1.5 text-[10px] text-foreground/75">{tag}</li>)}</ul>
        {href ? <Link href={href} className="mt-auto flex min-h-11 items-center justify-between gap-4 border-t border-line pt-4 text-xs text-brand transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand">{brand === "WOW! Momo Foods" ? "Explore Wow Kulfi" : "Explore the brand story"}<Arrow className="text-xl" /></Link> : <p className="mt-auto border-t border-line pt-4 font-mono text-[9px] tracking-[.12em] text-muted">RECYCLE BIN MEDIA / BRAND PARTNERSHIP</p>}
      </div>
    </article>)}</div>
    <div className="mt-8 grid gap-8 rounded-2xl border border-brand/20 bg-brand/[.035] p-6 md:mt-10 md:grid-cols-[1fr_1.4fr] md:p-8"><div><SectionLabel>MORE CONNECTIONS. MORE POSSIBILITIES.</SectionLabel><h3 className="mt-4 text-2xl font-semibold tracking-tight">Good company.<br /><span className="text-brand">Across industries.</span></h3><Link href="/contact" className="mt-5 inline-flex min-h-11 items-center gap-6 text-sm text-brand hover:underline focus-visible:outline-2 focus-visible:outline-brand">Let&apos;s work together <Arrow /></Link></div><div><p className="text-sm leading-7 text-muted">Our influencer work also includes store launches for Louis Philippe, beauty campaigns for NIVEA and L&apos;Oreal, and collaborations for Eveready and Style Baazar.</p><p className="mt-4 text-sm leading-7 text-muted">Our PR portfolio spans food, fashion, lifestyle, films and music, with coverage in t2, Indulge and UpperCrust.</p></div></div>
  </section>;
}
