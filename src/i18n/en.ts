import type { Dict } from "./es";

/**
 * Site copy in English (served at "/en").
 * Must have exactly the same keys as `es.ts` (TypeScript complains if one is missing).
 *
 * Markup inside the texts:
 *   *word*   → gradient italic (<em>)
 *   **word** → bold (<strong>)
 */
export const en: Dict = {
  lang: "en",
  htmlLang: "en",
  path: "/en",

  meta: {
    title: "LumaDev - Make your brand real",
    description:
      "LumaDev: brand identity, animated websites, online stores, booking systems and AI assistants for small businesses and startups. Landing pages, full websites, redesigns and maintenance.",
    shareDescription:
      "Branding, websites with motion and tools that work for you, for small businesses that don't want to look like everyone else.",
    ogLocale: "en_US",
    ogImage: "/og-image-en.jpg",
  },

  waText: "Hi LumaDev! I saw your website and I'd like to ask about a project.",
  emailSubject: "LumaDev inquiry",

  langSwitch: { label: "Language", es: "Español", en: "English" },

  nav: {
    homeLabel: "LumaDev, home",
    menuLabel: "Main",
    links: [
      ["#estudio", "Studio"],
      ["#servicios", "Services"],
      ["#conceptos", "Concepts"],
      ["#proceso", "Process"],
      ["#proba", "Try it"],
      ["#faq", "FAQ"],
    ],
    cta: "Let's talk",
  },

  loader: { meta: "Design & development · Buenos Aires" },

  hero: {
    status: "Available for new projects",
    city: "Buenos Aires",
    label: "Brand · Web · AI",
    title: ["Make your", "brand *real.*"],
    sub: "Branding, websites with **motion** and tools that work for you, for small businesses that don't want to look like everyone else.",
    ctaMain: "Start your project",
    ctaSecondary: "See services",
    badgeLabel: "Let's talk",
    badgeText: "LET'S TALK · LET'S TALK · LET'S TALK · ",
    scroll: "Scroll to explore",
  },

  design: {
    title: ["Design that", "*shines.*"],
    manifest:
      "A website isn't a box to tick: it's your brand's first impression. That's why we design every page as an experience, with *motion,* with *intent* and with details that make people remember you.",
    link: "See services",
  },

  rules: {
    services: ["Services", "What we do"],
    concepts: ["Concepts", "Sample websites"],
    includes: ["Included", "No fine print"],
    process: ["Process", "Four steps"],
    tryBrand: ["Try your brand", "Your site in 10 seconds"],
    faq: ["FAQ", "Common questions"],
    contact: ["Contact", "Let's talk"],
  },

  services: {
    title: "What we *do*",
    sub: "Branding, websites and tools that work for you.",
    note: "Keep scrolling →",
    idealFor: "Ideal for",
    cards: [
      {
        tag: "Brand",
        title: "Brand identity",
        text: "Logo, colors and typefaces so your business is recognized everywhere: your website, your socials and your storefront.",
        bullets: ["Logo and its variations", "Color palette and typefaces", "A short guide to use your brand right"],
        ideal: "New ventures or brands that need a refresh",
      },
      {
        tag: "Web",
        title: "Custom website",
        text: "From a high-impact landing page to a full website, or a redesign of the one you already have. Always with motion.",
        bullets: ["Landing page to launch or present your business", "Full website with all your sections", "Redesign of your current website"],
        ideal: "Businesses that want a website that doesn't look like all the rest",
      },
      {
        tag: "Sell",
        title: "Online store",
        text: "Sell around the clock: your products with photos, prices and a cart, with payments straight through Mercado Pago.",
        bullets: ["Catalog with categories and stock", "Cart and checkout with Mercado Pago", "A WhatsApp or email alert for every sale"],
        ideal: "Fashion, shops and brands that sell products",
      },
      {
        tag: "Book",
        title: "Bookings & appointments",
        text: "Your clients book on their own, at any time, and you stop coordinating over the phone.",
        bullets: ["Online calendar with your hours", "Automatic reminders", "Digital menu and table bookings for restaurants"],
        ideal: "Health, beauty, professionals and restaurants",
      },
      {
        tag: "AI",
        title: "AI assistant",
        text: "Answers for you on WhatsApp and on your website, any time of day, with your business's information and tone.",
        bullets: ["FAQs, prices and opening hours", "Takes orders and bookings", "Hands the chat over when a person is needed"],
        ideal: "Businesses that get lots of repeat questions",
      },
    ],
    extraTitle: "Monthly maintenance",
    extraText:
      "You run your business and we keep everything working: changes whenever you need them, backups and direct support over WhatsApp.",
  },

  zoom: {
    label: "This is how your brand could look",
    word: "YOUR BRAND",
    hint: "Step inside",
  },

  concepts: {
    title: "This is how *your brand* could look.",
    sectionsLabel: "Sections",
    c1: {
      bar: "Concept · Brewery",
      tagline: "Beers · Tap room · Events",
      h1: "Real",
      h2: "craft beer.",
      sub: "Craft beer, poured fresh. Live music on Thursdays.",
      badge: ["Tap room", "open"],
      beersTitle: "Our beers",
      beers: [
        ["IPA", "6.2% · Hoppy"],
        ["Golden", "4.8% · Refreshing"],
        ["Stout", "5.9% · Coffee & cocoa"],
        ["Honey", "5.4% · Wildflower honey"],
      ],
      agendaTitle: "What's on",
      events: [
        ["THU", "Live music", "9 pm"],
        ["FRI", "Beer trivia", "8 pm"],
        ["SAT", "Rooftop DJ set", "10 pm"],
      ],
      book: "Book",
      footQ: "Stopping by tonight?",
      footCta: "Book a table →",
      phoneCta: "Book a table",
      name: "Ámbar Norte",
      type: "Craft brewery · Animated landing page",
      desc: "A landing page full of personality for a tap room: giant type, moving bubbles, the beer menu and the events calendar always at hand.",
      secs: "Home · Beers · What's on · Bookings",
      tags: ["Landing page", "Events", "WhatsApp bookings"],
    },
    c2: {
      bar: "Concept · Fashion",
      navLeft: "Collection",
      cart: "Cart (0)",
      h: ["New", "*autumn*", "collection."],
      link: "See collection",
      strip: "NATIONWIDE SHIPPING · 3 INTEREST-FREE PAYMENTS · FREE RETURNS · ",
      bestTitle: "Most *loved*",
      seeAll: "See all →",
      newBadge: "New",
      items: [
        ["Nube Blazer", "$189"],
        ["Linen Shirt", "$79"],
        ["Duna Trousers", "$98"],
        ["Bruma Knit", "$115"],
      ],
      madeIn: ["Made in", "*Buenos Aires.*"],
      madeText: "Timeless pieces, made in small workshops with fine fabrics.",
      madeLink: "Meet the brand →",
      nlTitle: "Join *Mora*",
      nlText: "New drops and pre-sales before anyone else.",
      nlInput: "Your email",
      nlBtn: "Subscribe",
      phoneH: ["New", "*collection*"],
      phoneCta: "Shop",
      name: "Mora",
      type: "Fashion · Full website",
      desc: "An editorial website to launch collections: photos that slide in as you scroll, a catalog of best sellers, the brand's story and a newsletter.",
      secs: "Home · Catalog · The brand · Newsletter",
      tags: ["Store", "Editorial", "Self-managed"],
    },
    c3: {
      bar: "Concept · Architecture",
      navLinks: "Projects · Studio · Contact",
      h: ["Spaces that", "tell *stories.*"],
      list: ["01 Residential", "02 Commercial", "03 Interiors"],
      worksTitle: "Selected projects",
      works: [
        ["Casa Nogal", "Residential · 2025"],
        ["Alba Store", "Commercial · 2024"],
        ["Trama Offices", "Interiors · 2024"],
      ],
      howTitle: "How we work",
      steps: [
        ["Idea", "We listen to how you want to live the space."],
        ["Design", "Plans, materials and renders."],
        ["Build", "On-site management until handover."],
      ],
      foot: ["Let's talk about", "your project."],
      footCta: "Contact →",
      phoneH: "Spaces that tell *stories.*",
      phoneCta: "See projects",
      name: "Plano",
      type: "Architecture studio · Redesign",
      desc: "A minimal, precise redesign: clean grids, projects front and center, the work process explained and a direct way to get in touch.",
      secs: "Home · Projects · Process · Contact",
      tags: ["Portfolio", "Minimal", "Redesign"],
    },
  },

  includes: {
    title: "Everything your project needs, *included.*",
    note: "Every project ships ready to use. No hidden extras, no fine print.",
    items: [
      ["Custom design", "Built from scratch for your business. Zero templates."],
      ["Made for mobile", "Everything looks and works perfectly where your customers are."],
      ["Animations", "Smooth motion that makes your brand memorable."],
      ["Straight to your WhatsApp", "Questions, orders and bookings reach you in one tap."],
      ["Ready for Google", "Basic SEO so people find you when they search for you."],
      ["We teach you how to use it", "A simple guide to run your store, your calendar or your assistant."],
      ["Domain and hosting", "If your project includes a website, they're already in the price."],
      ["Secure payments and data", "HTTPS from day one and, if you sell, payments through Mercado Pago."],
    ],
  },

  code: {
    title: ["Code", "that *works.*"],
    text: "Fast, lightweight and built mobile-first. It looks amazing and it actually works.",
    link: "See how we work",
    file: "your-brand.html",
    writing: "Typing",
    done: "Online",
    h1: "Your brand, in motion.",
    btn: "Contact us",
    sectionClass: "products",
    comment: "// ready to publish ✓",
    pvBrand: "your brand",
    pvH: ["Your brand,", "*in motion.*"],
  },

  process: {
    title: "From idea to project, *in four steps.*",
    note: "A clear process with no surprises: you always know what stage your project is at.",
    freePill: "Website at no cost",
    steps: [
      ["Chat", "You tell us about your business and your goals, and we recommend what will really help: brand, website, store, bookings or assistant. No jargon."],
      ["Design", "We show you the proposal (how your website will look, how your assistant will answer or the first ideas for your brand) and you approve it before we move on. The initial website design is free; brand identity is quoted separately."],
      ["Build", "We build everything: the website and its animations, the store, the calendar or the assistant. We test every detail on mobile before handing it over."],
      ["Launch", "We publish, leave everything up and running and teach you how to use it. If you want, we keep working together with the monthly maintenance plan."],
    ],
  },

  tryBrand: {
    title: "Try *your brand.*",
    note: "Type your business name, pick an industry, a color and a style, and see how your website could look. If you like it, send it to us on WhatsApp.",
    nameLabel: "Your business name",
    rubroLabel: "Industry",
    colorLabel: "Color",
    styleLabel: "Style",
    wantIt: "I want a site like this",
    shuffle: "Surprise me",
    disclaimer: "This is an automatic preview to help you picture the idea. Your real website is custom-designed from scratch.",
    fallbackName: "Your brand",
    previewLabel: "Preview of {name}'s website",
    domain: ".com",
    slugFallback: "yourbrand",
    defaultName: "Aurora Café",
    waMessage: "Hi LumaDev! I tried the preview for \"{name}\" (industry: {rubro}, color: {color}, style: {estilo}) and I want a website like that.",
    waNameFallback: "my business",
    rubros: {
      gastro: { n: "Food & drink", k: "Signature kitchen", sub: "Check the menu, book your table and order online, hassle-free.", cta: "Book a table", nav: ["Menu", "Bookings", "About"], cards: ["The menu", "Bookings", "Delivery"] },
      moda: { n: "Fashion", k: "New collection", sub: "Clothes made to last. Shipping nationwide.", cta: "See collection", nav: ["Collection", "Shop", "Contact"], cards: ["This season", "Best sellers", "Shipping"] },
      salud: { n: "Health & wellness", k: "Your care comes first", sub: "Personal attention and online appointments whenever you need them.", cta: "Book a visit", nav: ["Services", "Booking", "Team"], cards: ["Services", "Online booking", "Team"] },
      prof: { n: "Professional services", k: "Consulting & advice", sub: "Clear solutions for your business, with real support.", cta: "Schedule a call", nav: ["Services", "Cases", "Contact"], cards: ["Consulting", "Cases", "Contact"] },
      inmo: { n: "Real estate", k: "Your next home", sub: "Homes for sale and rent, with free valuations.", cta: "See listings", nav: ["Listings", "Valuations", "Contact"], cards: ["For sale", "For rent", "Valuations"] },
      comercio: { n: "Retail", k: "Everything in one place", sub: "Products, deals and direct support over WhatsApp.", cta: "See products", nav: ["Products", "Deals", "Contact"], cards: ["Products", "Deals", "Shipping"] },
    },
    colores: { ambar: "Amber", coral: "Coral", bosque: "Forest", oceano: "Ocean", lavanda: "Lavender", grafito: "Graphite" },
    estilos: { moderno: "Modern", elegante: "Elegant", audaz: "Bold" },
    exampleNames: ["Aurora Café", "Ember Bistro", "Olive House", "Nomad Studio", "Vital Physio", "Green Block", "North Tailors", "Root Point", "Mystic Decor", "Lighthouse Studio"],
  },

  faq: {
    title: "What people *always* ask us.",
    note: "Got another question? Message us and we'll get back to you.",
    items: [
      { q: "How long until my project is ready?", a: "It depends on what you need: a landing page doesn't take the same time as an online store or a full brand. In our first chat we define the scope and give you an estimated timeline before we start." },
      { q: "How much does it cost?", a: "Every project is quoted based on what you need. After our first chat we send you a fixed quote, with no hidden costs." },
      { q: "What do I need to get started?", a: "Just your idea. If you already have a logo, copy or photos, great; if not, we help you put them together." },
      { q: "Do you also design logos and brand identities?", a: "Yes. If you don't have a brand yet or want to refresh it, we design the logo, colors and typefaces. You can order it on its own or together with the website, in which case the website is designed with your new identity from the start. Since the brand design is the work itself, it's quoted from the beginning." },
      { q: "Can I sell and get paid through my website?", a: "Yes. We build your online store with a catalog, cart and payments through Mercado Pago, and you get an alert for every sale. If your business works with appointments or bookings, we can also add an online calendar so your clients book on their own." },
      { q: "How does the AI assistant work?", a: "We load it with your business's information (products, prices, opening hours and FAQs) and it answers on WhatsApp and on your website at any time. If a question needs a person, it passes it to you. Before turning it on you review how it answers, and the monthly cost based on message volume is detailed in the quote." },
      { q: "Can I ask for changes after it's live?", a: "Yes. With the monthly maintenance plan you send us whatever you want to change (copy, photos, promos) and we update it for you. It's a separate service with a monthly fee." },
      { q: "Do animations make the website slow?", a: "No. We optimize them so your website loads fast and runs smoothly, even on mid-range phones." },
      { q: "What if I don't like the design?", a: "The design is approved before moving forward. If something doesn't convince you, we adjust it. For websites, the initial proposal is free; brand identity is quoted separately from the start." },
      { q: "Do you take care of the domain and hosting?", a: "Yes, we handle everything and it's already included in your website's price: we register the domain, set up hosting and the security certificate, and leave it published and running." },
    ],
  },

  contact: {
    title: ["Shall we start", "*your project?*"],
    sub: "Tell us your idea. If it's a website, we show you the design at no cost and only move forward once you approve it.",
    cta: "Let's talk",
  },

  footer: { location: "Buenos Aires, Argentina", top: "Back to top ↑" },

  luma: {
    sections: {
      hero: "Hi! I'm Luma. I'll keep you company while you look around.",
      estudio: "Websites with motion, designed to make your brand stand out.",
      servicios: "Branding, websites, stores, bookings and even an AI assistant for your WhatsApp. Which one fits you?",
      conceptos: "Keep scrolling: each sample website scrolls by itself.",
      proba: "Type your business name and see how it would look.",
      proceso: "Fun fact: your website's initial design is free. You see it before you decide.",
      faq: "Still have questions? Tap me and let's talk.",
      contacto: "We're waiting for you! Message us anytime.",
    },
    rubro: {
      gastro: "Mmm… now I'm hungry.",
      moda: "With that style, the collection sells itself.",
      salud: "Online booking: fewer calls, more time for you.",
      prof: "Clear and trustworthy, just as it should be.",
      inmo: "A good photo sells the house. So does a good website.",
      comercio: "WhatsApp in one tap: that's how people buy today.",
    },
    color: {
      ambar: "Amber: warm, like a good beer.",
      coral: "Coral: fresh and full of energy.",
      bosque: "Forest green: natural and trustworthy.",
      oceano: "Ocean, my favorite. It's LumaDev's color.",
      lavanda: "Lavender: soft and unlike anything else.",
      grafito: "Graphite: minimal and elegant.",
    },
    estilo: {
      moderno: "Modern: clean and straight to the point.",
      elegante: "Elegant, serifs and all. How classy.",
      audaz: "Bold! Nobody will miss this one.",
    },
    name: ["“{name}”… I like the sound of that.", "I can already picture the {name} sign.", "{domain}… have you registered it yet?", "{name} sounds like a big brand."],
    shuffle: ["Surprise! What do you think of this one?", "I rolled the dice. Does it work for you?", "I like this one. Another?"],
    wa: "Great! See you on the other side.",
    idleTop: "Still there? Scroll down, the best part is further down.",
    idle: "Still there? Tap me and I'll take you wherever you want.",
    zoom: "Hold on, we're going in!",
    menuTitle: "How can I help?",
    menuWa: "Message us on WhatsApp",
    menuTry: "Try your brand",
    menuConcepts: "See sample websites",
    menuTop: "Back to top",
    botLabel: "Luma, LumaDev's assistant. Open menu",
  },
};
