/* =========================================================
   CONTENT — edit everything here. No build step needed.
   Rule kept from the original site: no invented revenue,
   ROAS, client results or awards.
   ========================================================= */
window.SITE_DATA = (function () {
  const IMG = "";

  const expertise = [
    { no: "01", title: "Performance Marketing", body: "Meta Ads, campaign management, creative testing, funnel analysis and optimisation.", tags: ["Meta Ads", "Creative testing", "Funnels"], proof: "Aúreal Roots creatives", link: "aureal-roots", icon: "perf" },
    { no: "02", title: "Growth Marketing", body: "Growth strategy, customer acquisition, experimentation and business development.", tags: ["Acquisition", "Experiments", "BizDev"], proof: "Kivokora", link: "kivokora", icon: "growth" },
    { no: "03", title: "Social Media Marketing", body: "Instagram, Facebook, Twitter/X, content calendars and audience development.", tags: ["Instagram", "Twitter/X", "Calendars"], proof: "CryptoCruize — 0 to 3,000+", link: "cryptocruize", icon: "social" },
    { no: "04", title: "Brand Strategy", body: "Positioning, visual identity, messaging and brand building.", tags: ["Positioning", "Identity", "Messaging"], proof: "Lufit", link: "lufit", icon: "brand" },
    { no: "05", title: "Content Creation", body: "Copywriting, storytelling, social media graphics, reels and content strategy.", tags: ["Copy", "Graphics", "Reels"], proof: "Creative Archive", link: "#archive", icon: "content" },
    { no: "06", title: "E-commerce", body: "Shopify, marketplace operations, Flipkart SEO, product listings and optimisation.", tags: ["Shopify", "Flipkart SEO", "Listings"], proof: "Lufit — Flipkart Gold Seller", link: "lufit", icon: "ecom" }
  ];

  const projects = [
    {
      slug: "lufit", index: "01", name: "Lufit", kind: "Own brand · D2C streetwear",
      role: "Marketing & E-commerce Manager / Growth Marketer", period: "Nov 2025 – Present", url: "https://lufit.in",
      description: "Building an Indian D2C streetwear brand from concept to execution — brand identity, product design, content and marketing.",
      cover: IMG + "age-the-page-instagram-post.jpg", accent: "#F2A93B",
      milestone: { label: "LufitFashion — Flipkart Gold Seller", detail: "Certificate valid September 2026 – November 2026.", image: IMG + "flipkart-gold-seller-certificate.jpg" },
      highlights: [{ v: "Gold", l: "Flipkart seller tier" }, { v: "77.1K", l: "Impressions · Sep 2026" }, { v: "358", l: "Units sold (₹1.98L)" }],
      scope: ["Product design", "Oversized tees", "Hoodie campaigns", "Acid-wash collections", "Textured polos", "Product creatives", "Shopify", "Flipkart operations", "SEO & keywords", "Promotions"],
      sections: [
        { t: "The brand", b: "Lufit is an Indian D2C streetwear label — oversized tees, hoodies, acid-wash pieces and textured polos. I built it from concept to execution: brand identity, product design, content and marketing, largely solo." },
        { t: "What I did", l: ["Designed product creatives, advertisements and promotional campaigns across Instagram, Shopify and marketplaces.", "Executed Meta advertising campaigns and managed ongoing performance optimisation.", "Managed SEO and keyword ranking strategy on Flipkart to improve product visibility.", "Generated the brand's first organic and paid orders through content-led growth, with zero external team."] },
        { t: "Flipkart performance", b: "On Flipkart Seller Hub for September 2026: 77.1K impressions, a 0.46% conversion rate and 358 gross units sold (₹1.98L). 63% of impressions came from search — the payoff of keyword-led listings." },
        { t: "Flipkart Gold Seller", b: "LufitFashion was recognised as a Gold Seller on Flipkart. The certificate is valid for September 2026 – November 2026." }
      ],
      gallery: [
        { src: IMG + "lufit-growth-dashboard.jpg", c: "Marketplace & D2C growth board" },
        { src: IMG + "age-the-page-instagram-post.jpg", c: "Age the Page — oversized tee" },
        { src: IMG + "summer-vacation-polo-post.jpg", c: "Summer Vacation — polos" },
        { src: IMG + "spun-hoodie-ad-creative.jpg", c: "Spun Hoodie — ad creative" },
        { src: IMG + "pick-any-three-meta-ad.jpg", c: "Pick Any Three — Meta ad" },
        { src: IMG + "ivory-white-hoodie-drop.jpg", c: "Ivory White Hoodie drop" },
        { src: IMG + "heatstreet-campaign.jpg", c: "HEATSTREET campaign" }
      ],
      tools: ["Shopify", "Meta Ads Manager", "Canva", "Instagram", "Meta Business Suite"]
    },
    {
      slug: "kivokora", index: "02", name: "Kivokora", kind: "Own business · Agency",
      role: "Performance Marketer", period: "Ongoing", url: "https://kivokora.com",
      description: "Building a marketing agency focused on helping businesses grow through performance marketing, social media and digital experiences.",
      accent: "#FF713D", glyph: "K",
      highlights: [{ v: "Agency", l: "Performance Marketer" }, { v: "Performance", l: "Core service" }, { v: "Live", l: "kivokora.com" }],
      scope: ["Agency identity", "Website", "Social media work", "Client acquisition", "Service positioning", "Creative production", "Performance marketing", "Business development"],
      sections: [
        { t: "The idea", b: "Kivokora is a marketing agency built around one belief: growth comes from connecting creative, media and the business behind it. The agency offers performance marketing, social media and digital experiences for growing businesses." },
        { t: "My role", l: ["Agency building and service positioning", "Client acquisition and business development", "Performance marketing and social media marketing", "Creative strategy and production"] }
      ],
      gallery: [],
      tools: ["Meta Ads Manager", "Canva", "ChatGPT", "Notion", "Claude Code"]
    },
    {
      slug: "cryptocruize", index: "03", name: "CryptoCruize", kind: "Web3 media platform",
      role: "Social Media & Content Head", period: "Sep 2024 – Nov 2025", url: "https://x.com/cryptocruizeHQ",
      description: "Building a Web3 media platform through research, news, content and community.",
      accent: "#7C8CFF", glyph: "CC",
      highlights: [{ v: "3,000+", l: "X followers, from zero" }, { v: "₹0", l: "Paid promotion" }, { v: "8–9/day", l: "Articles from the team" }, { v: "14 mo", l: "Timeline" }],
      scope: ["Twitter/X growth", "Editorial content", "News graphics", "Memes", "Thread covers", "Team leadership", "Content strategy"],
      sections: [
        { t: "The platform", b: "CryptoCruize (@cryptocruizeHQ) is a Web3 media platform built on research, news, content and community." },
        { t: "What I did", l: ["Grew X from zero to 3,000+ followers organically — no paid promotion, across 14 months.", "Led writers producing 8–9 blockchain, fintech and crypto articles daily.", "Designed breaking news graphics, viral memes and thread cover images.", "Developed thread-writing and content strategies using contest-winning hooks and narrative structure."] }
      ],
      gallery: [],
      tools: ["Twitter / X", "Canva", "Telegram", "ChatGPT", "Notion"]
    },
    {
      slug: "aureal-roots", index: "04", name: "Aúreal Roots", kind: "Client · Natural skincare",
      role: "Creative strategy & Meta Ads creatives", period: "Client work",
      description: "Creative strategy meets execution — Meta Ads creatives, Instagram content and product storytelling for a natural skincare brand.",
      cover: IMG + "c-lume-vitamin-c-serum.jpg", accent: "#C9A24A",
      highlights: [{ v: "3", l: "Creative directions" }, { v: "Meta", l: "Ads & Instagram" }, { v: "Skincare", l: "Category" }],
      scope: ["Meta Ads creatives", "Instagram content", "Product advertising", "Promotional campaigns", "Carousels", "Product storytelling", "Creative strategy", "Funnel analysis", "Campaign optimisation"],
      sections: [
        { t: "The client", b: "Aúreal Roots is a skincare brand with an ingredient-first, natural positioning — saffron, Kumkumadi, vitamin C, oud." },
        { t: "My work", l: ["Meta Ads creative development and product advertising.", "Instagram content, carousels and promotional campaigns.", "Product storytelling and creative strategy.", "Funnel analysis and campaign optimisation."] },
        { t: "Three creative directions", l: ["Promotional — Winter Glow: a seasonal sale built around a clear 'up to 50% off' offer.", "Product hero — C-Lumé: a vitamin C serum told through a citrus composition in green and gold.", "Educational — 'Know what you are putting on your skin': ingredient awareness as brand positioning."] }
      ],
      gallery: [
        { src: IMG + "winter-glow-skincare-sale.jpg", c: "Winter Glow — seasonal sale" },
        { src: IMG + "c-lume-vitamin-c-serum.jpg", c: "C-Lumé — product hero" },
        { src: IMG + "know-your-skin-educational.jpg", c: "Look Beyond the Label — educational" }
      ],
      tools: ["Meta Ads Manager", "Canva", "Meta Business Suite", "Instagram", "ChatGPT"]
    },
    {
      slug: "irl-amigo", index: "05", name: "IRL Amigo", kind: "Own project · Web3 community",
      role: "Growth Marketer", period: "2023 – 2024",
      description: "Exploring Web3 entrepreneurship through community building, educational initiatives and offline engagement.",
      accent: "#3DD6A0", glyph: "IRL",
      highlights: [{ v: "IRL", l: "Offline Web3 community" }, { v: "Algorand", l: "& Octaloop partners" }, { v: "Colleges", l: "Onboarding events" }],
      scope: ["Community building", "Educational sessions", "Panel discussions", "College onboarding", "Algorand & Octaloop"],
      sections: [
        { t: "The project", b: "IRL Amigo (UniteWithCrypto) built one of India's early IRL Web3 communities through educational sessions and panel discussions — taking Web3 off the timeline and into rooms full of students." },
        { t: "What I did", l: ["Drove growth and engagement for the community.", "Hosted educational sessions and panel discussions.", "Organised college onboarding events in partnership with Algorand and Octaloop."] }
      ],
      gallery: [],
      tools: ["Telegram", "Twitter / X", "Canva", "Instagram"]
    }
  ];

  const categories = ["Meta Ads", "Instagram", "E-commerce", "Product Ads", "Brand Campaigns", "Educational", "Proof"];

  const creatives = [
    { src: IMG + "winter-glow-skincare-sale.jpg", w: 1024, h: 1536, title: "Winter Glow Sale", brand: "Aúreal Roots", cats: ["Meta Ads", "Product Ads", "Brand Campaigns"], objective: "Seasonal skincare promotion — announce an up to 50% off sale.", concept: "Winter-themed product stage: frosted podiums, gift boxes and snowfall frame three hero products under one dominant offer.", role: "Creative development — concept, layout and offer hierarchy.", format: "Static ad / post · 2:3 portrait", project: "aureal-roots", thinking: ["The offer leads. '50%' is the largest element so it reads in a thumb-stop glance.", "Three products on staggered podiums show the range without crowding the frame.", "A cool winter palette separates the sale from the brand's usual green-and-gold look, so it feels like an event.", "One clear CTA — 'Shop Now' — anchored at the bottom."] },
    { src: IMG + "c-lume-vitamin-c-serum.jpg", w: 1080, h: 1350, title: "C-Lumé Vitamin C Serum", brand: "Aúreal Roots", cats: ["Product Ads", "Instagram", "Meta Ads"], objective: "Introduce the C-Lumé vitamin C face serum as a hero product.", concept: "A sliced orange forms a 'C' behind the bottle — the ingredient becomes the letter and the frame.", role: "Creative development — product storytelling and art direction.", format: "Static post · 4:5 feed", project: "aureal-roots", thinking: ["Citrus = vitamin C, instantly. No copy needed to explain the ingredient.", "Deep green and gold carry the brand's natural-luxury cues.", "Benefit line kept to three words: brighter, clearer, healthier-looking."] },
    { src: IMG + "spun-hoodie-ad-creative.jpg", w: 736, h: 946, title: "Spun Hoodie — Dark Iron Grey", brand: "Lufit", cats: ["E-commerce", "Product Ads", "Meta Ads"], objective: "Product ad for the Spun Hoodie.", concept: "Oversized bubble type behind a folded hoodie — streetwear attitude with a clean product read.", role: "Designed the product creative.", format: "Static ad · portrait", project: "lufit", thinking: ["Monochrome keeps attention on the garment's colour and texture.", "Purchase details (unisex, sizes, free shipping) live in a footer strip so the hero stays clean."] },
    { src: IMG + "know-your-skin-educational.jpg", w: 1600, h: 1999, title: "Know What You Are Putting On Your Skin", brand: "Aúreal Roots", cats: ["Educational", "Instagram", "Brand Campaigns"], objective: "Position the brand around ingredient awareness rather than a discount.", concept: "A single drop falls from a leaf into an open bottle — nature into formulation. 'Look Beyond the Label.'", role: "Creative development — educational messaging and layout.", format: "Static post · 4:5 feed", project: "aureal-roots", thinking: ["Educational content builds trust that sale creatives can't.", "Lots of white space so the message feels calm and credible.", "The copy asks the viewer to think — which is the brand's positioning in one line."] },
    { src: IMG + "age-the-page-instagram-post.jpg", w: 543, h: 724, title: "Age the Page", brand: "Lufit", cats: ["Instagram", "Brand Campaigns", "E-commerce"], objective: "Launch the 'Age the Page' oversized tee graphic.", concept: "The tee's graphic scaled up into the headline — the product and the campaign speak the same type.", role: "Designed the creative.", format: "Instagram post · 3:4", project: "lufit", thinking: ["Repeating the print as the headline makes the design itself the hook.", "Warm beige palette matches the tee and reads as a lifestyle shot, not a catalogue image."] },
    { src: IMG + "pick-any-three-meta-ad.jpg", w: 432, h: 540, title: "Pick Any Three — ₹1499", brand: "Lufit", cats: ["Meta Ads", "E-commerce", "Product Ads"], objective: "Bundle offer ad — any three limited-edition tees for ₹1499.", concept: "Three tees fanned out under one price, with 'Buy More, Pay Less' as the closing line.", role: "Designed the ad creative.", format: "Meta ad · 4:5", project: "lufit", thinking: ["Bundle offers raise order value; the price is the headline.", "Showing three different prints tells the viewer they get to choose."] },
    { src: IMG + "summer-vacation-polo-post.jpg", w: 543, h: 724, title: "Summer Vacation", brand: "Lufit", cats: ["Instagram", "Brand Campaigns"], objective: "Seasonal post for Lufit polos.", concept: "Editorial serif + italic over a sunlit court — 'polos that won't go unnoticed in the summers'.", role: "Designed the creative.", format: "Instagram post · 3:4", project: "lufit", thinking: ["A fashion-magazine type treatment lifts a basic polo into a lifestyle story."] },
    { src: IMG + "heatstreet-campaign.jpg", w: 432, h: 562, title: "HEATSTREET Campaign", brand: "Lufit", cats: ["Brand Campaigns", "Instagram"], objective: "Streetwear campaign for the 'Work Hard! Stay Humble' tee.", concept: "Low-angle city shot wrapped in repeating LUFIT tape — urban, loud, branded.", role: "Designed the campaign creative.", format: "Instagram feed frame · portrait", project: "lufit", thinking: ["Brand-name tape works as a pattern and a watermark at the same time."] },
    { src: IMG + "ivory-white-hoodie-drop.jpg", w: 432, h: 396, title: "Ivory White Hoodie Drop", brand: "Lufit", cats: ["Instagram", "E-commerce"], objective: "Announce a new hoodie colourway.", concept: "A white hoodie over distressed 'New Hoodie Lufit' type — the product cuts through the noise.", role: "Designed the creative.", format: "Instagram post · square", project: "lufit", thinking: ["High contrast white-on-black makes the colourway the whole message."] },
    { src: IMG + "flipkart-gold-seller-certificate.jpg", w: 1241, h: 1754, title: "Flipkart Gold Seller Certificate", brand: "Lufit", cats: ["Proof"], objective: "Proof: LufitFashion recognised as a Gold Seller on Flipkart.", concept: "Marketplace recognition — certificate issued by Flipkart.", role: "Marketplace operations, listings and Flipkart SEO for the store that earned it.", format: "Certificate · valid Sep 2026 – Nov 2026", project: "lufit", thinking: ["Included as documentary proof, not as a design piece. The certificate itself is issued by Flipkart."] }
  ];

  const experience = [
    { company: "Kivokora", title: "Performance Marketer", period: "Ongoing", project: "kivokora", points: ["Agency building & client acquisition", "Performance & social media marketing", "Creative strategy & business development"] },
    { company: "Lufit (lufit.in)", title: "Marketing and Ecom Manager", period: "Nov 2025 – Present", current: true, project: "lufit", points: ["Built an Indian D2C streetwear brand from concept to execution — identity, product design, content and marketing, largely solo.", "Designed product creatives, ads and promotional campaigns across Instagram, Shopify and marketplaces.", "Executed Meta advertising campaigns and managed ongoing performance optimisation.", "Managed SEO and keyword ranking strategy on Flipkart; earned Gold Seller tier.", "Generated first organic and paid orders through content-led growth with zero external team."] },
    { company: "CryptoCruize (@cryptocruizeHQ)", title: "Social Media & Content Head", period: "Sep 2024 – Nov 2025", project: "cryptocruize", points: ["Grew Twitter/X from 0 to 3,000+ followers organically — zero paid promotion across 14 months.", "Led a team of writers producing 8–9 blockchain, fintech and crypto articles daily.", "Designed all visual content: breaking news graphics, viral memes and thread covers.", "Wrote high-performing threads using contest-winning hooks and narrative structure."] },
    { company: "CoinDCX — Maxis Program", title: "Official Content Creator", period: "Apr 2024 – Dec 2024", points: ["Selected as an official creator for CoinDCX's BharatForWeb3 national campaign.", "Produced educational, trend-driven crypto content for a mass audience."] },
    { company: "IRL Amigo", title: "Growth Marketer", period: "2023 – 2024", project: "irl-amigo", points: ["Built one of India's early IRL Web3 communities through educational sessions and panel discussions.", "Organised college onboarding events in partnership with Algorand and Octaloop."] },
    { company: "Desi Crypto", title: "Senior Marketing Executive", period: "2021 – 2023", points: ["Ran guerrilla marketing campaigns across Reddit, Twitter and Telegram during the bull cycle.", "Collaborated with blockchain clients including Chromia, Fetch.ai and APYSwap on growth campaigns."] }
  ];

  const tools = [
    { name: "Claude Code", cat: "AI & Productivity", desc: "AI-assisted website development, coding and workflow creation.", used: ["Built this portfolio", "Workflow automation", "Prototyping"], color: "#D97757" },
    { name: "ChatGPT", cat: "AI & Productivity", desc: "Research, brainstorming, content strategy and marketing workflows.", used: ["Research", "Brainstorming", "Content workflows"], color: "#10A37F" },
    { name: "Canva", cat: "Creative Production", desc: "Social media creatives, ad posters, branding and presentations.", used: ["Ad creatives", "Social posts", "Brand assets"], color: "#00C4CC" },
    { name: "CapCut Pro", cat: "Creative Production", desc: "Video editing, reels, short-form content and visual storytelling.", used: ["Reels", "Short-form video", "Edits"], color: "#F4F1EA" },
    { name: "Meta Ads Manager", cat: "Advertising & Growth", desc: "Campaign setup, audience testing, creative testing and optimisation.", used: ["Campaign setup", "Audience testing", "Creative testing"], color: "#3B8BFF" },
    { name: "Meta Business Suite", cat: "Advertising & Growth", desc: "Social media management and publishing.", used: ["Scheduling", "Publishing", "Inbox"], color: "#3B8BFF" },
    { name: "Flipkart Seller Hub", cat: "E-commerce & Community", desc: "Listings, catalog, PLA ads, keyword tracking and performance reports.", used: ["Listings", "PLA ads", "Reports"], color: "#F7C531" },
    { name: "Shopify", cat: "E-commerce & Community", desc: "E-commerce management and storefront operations.", used: ["Storefront", "Catalogue", "Operations"], color: "#7AB55C" },
    { name: "Notion", cat: "AI & Productivity", desc: "Organisation and workflow management.", used: ["Content calendars", "Team workflows", "Planning"], color: "#F4F1EA" },
    { name: "Twitter / X", cat: "E-commerce & Community", desc: "Content distribution and community engagement.", used: ["Threads", "News", "Community"], color: "#F4F1EA" },
    { name: "Instagram", cat: "E-commerce & Community", desc: "Social media marketing and content publishing.", used: ["Posts", "Carousels", "Reels"], color: "#FF4F8B" },
    { name: "Telegram", cat: "E-commerce & Community", desc: "Community communication.", used: ["Community", "Announcements"], color: "#26A5E4" }
  ];

  const experiments = [
    { no: "001", title: "E-commerce", subject: "Building Lufit.", explore: ["Inventory management", "Product pricing", "Marketplace fees", "Returns", "Cash flow", "Revenue vs profitability"], lesson: "Revenue and profitability are two different things.", project: "lufit" },
    { no: "002", title: "Performance Marketing", subject: "Campaign testing and funnel optimisation.", explore: ["Creative testing", "Landing page experience", "Tracking issues", "Checkout friction", "Add-to-cart vs purchase", "Campaign optimisation"], lesson: "Optimising ads without understanding the entire funnel is incomplete marketing.", project: "aureal-roots" },
    { no: "003", title: "Agency Building", subject: "Building Kivokora.", explore: ["Client acquisition", "Pricing", "Sales", "Team responsibilities", "Delivery", "Cash flow"], lesson: "A good service isn't automatically a good business.", project: "kivokora" },
    { no: "004", title: "Web3 Entrepreneurship", subject: "Building Web3 projects.", explore: ["Community building", "Consistency", "Positioning", "Execution", "Sustainability"], lesson: "Attention is temporary. Consistent value builds communities.", project: "irl-amigo" }
  ];

  return { expertise, projects, categories, creatives, experience, tools, experiments };
})();
