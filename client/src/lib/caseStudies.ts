/**
 * Editorial Monochrome — case study content.
 * Sourced from namnum.net, lightly edited to be confident and client-facing.
 */
import { A } from "./assets";

export interface CaseStudySection {
  label: string; // e.g. "The Problem"
  heading: string;
  body: string[];
  bullets?: { title?: string; text: string }[];
  images?: { src: string; alt: string; caption?: string; fit?: "contain" | "cover" }[];
}

export interface CaseStudy {
  slug: string;
  index: string; // "01"
  title: string; // Project name
  headline: string; // Editorial headline on detail page
  oneLiner: string;
  industry: string; // tag
  tags: string[]; // multi-tag filter support
  hero: string;
  heroAlt: string;
  heroFit?: "contain" | "cover";
  heroPosition?: string;
  cardImage: string;
  details: { role: string; industry: string; timeline?: string; scope: string };
  problem: CaseStudySection;
  solution: CaseStudySection;
  beforeAfter?: {
    heading: string;
    body: string;
    before: { src: string; alt: string };
    after: { src: string; alt: string };
  };
  role?: CaseStudySection;
  metrics?: { value: string; suffix?: string; label: string }[];
  results: { label?: string; heading: string; body: string[] };
  testimonial?: { quote: string; name: string; title: string };
  userQuote?: { quote: string; attribution: string };
  featured?: boolean;
}
// Optional user quote (no named attribution required)
export interface UserQuote {
  quote: string;
  attribution: string;
}

export const caseStudies: CaseStudy[] = [
  {
    slug: "babcock-ranch",
    index: "01",
    title: "Babcock Ranch",
    headline: "A master-planned community, built to convert.",
    oneLiner:
      "A full redesign for America's first solar-powered town. Built to turn the community's story into qualified buyer leads.",
    industry: "Real Estate",
    tags: ["real-estate"],
    hero: A.babcockHero,
    heroAlt:
      "Babcock Ranch website redesign, mobile-first homepage with lifestyle imagery and lead capture",
    cardImage: A.babcockMobile2x,
    details: {
      role: "Lead Designer & Developer",
      industry: "Real Estate · Master-Planned Communities",
      timeline: "5 months",
      scope: "Strategy, Design & Development",
    },
    problem: {
      label: "The Problem",
      heading: "A premium community with a website that didn't match.",
      body: [
        "The Babcock Ranch website is the first impression for one of Florida's most ambitious master-planned communities. America's first solar-powered town. For prospective homebuyers, it's where the decision starts. For the marketing team, it's one of the most important sales tools in the business.",
        "The previous site wasn't pulling its weight. Babcock Ranch competes for serious buyers making one of the largest financial decisions of their lives, and the old site was costing the team opportunities.",
      ],
      bullets: [
        { text: "The community's biggest selling points were buried. The sustainability story, the master-planned scale. None of it was coming through." },
        { text: "Mobile performance was weak, even though most buyers were discovering the community on their phones first." },
        { text: "Lead capture was inefficient. The site generated volume, but not the quality of inquiries the sales team could actually close." },
        { text: "Brand presentation felt inconsistent, quietly undercutting the premium positioning the community had earned." },
      ],
    },
    solution: {
      label: "The Solution",
      heading: "A buyer experience designed to convert.",
      body: [
        "I rebuilt the site around one question: what does a serious buyer need to see, feel, and do to take the next step? Every decision worked backward from that.",
      ],
      bullets: [
        { title: "Lifestyle-led narrative", text: "Put the sustainability story and master-planned vision front and center. Made the community's differentiators into reasons to inquire." },
        { title: "Mobile-first experience", text: "Met buyers on the device they actually use, with fast, frictionless browsing." },
        { title: "Streamlined inquiry flows", text: "Designed to attract higher-intent buyers, not just more form fills." },
        { title: "Premium visual identity", text: "Matched the price point and aspiration of the community itself." },
        { title: "Scalable foundation", text: "The marketing team can launch new neighborhoods, campaigns, and landing pages without starting from scratch." },
      ],
      images: [
        { src: A.babcockMobile2x, alt: "Babcock Ranch mobile website design screens" },
        { src: A.babcockLayer2, alt: "Babcock Ranch website design, desktop layout" },
        { src: A.babcockLayer3, alt: "Babcock Ranch website design, interior page layouts" },
      ],
    },
    beforeAfter: {
      heading: "Before & After",
      body: "The original site had the right pieces. They just weren't working together. The story wasn't leading buyers anywhere, the important things got lost, and it wasn't built for the phones most people were on. The redesign fixed that. The story leads now, the right things come first, and it finally looks the part.",
      before: { src: A.babcockBefore, alt: "Babcock Ranch website before redesign" },
      after: { src: A.babcockAfter, alt: "Babcock Ranch website after redesign" },
    },
    role: {
      label: "How I Worked",
      heading: "A single partner from strategy through launch.",
      body: [
        "Babcock Ranch's marketing team got the efficiency of working with one person who handled the full project end to end: strategy, design, and build. Without the cost or coordination overhead of an agency.",
      ],
      bullets: [
        { title: "Buyer-focused strategy", text: "Restructured the site around the questions real prospects ask before they inquire." },
        { title: "Brand-aligned design", text: "Built a visual experience that matched Babcock Ranch's premium positioning." },
        { title: "Mobile-first build", text: "Designed and developed every page for the way buyers actually browse today." },
        { title: "Direct collaboration", text: "Worked hand in hand with marketing leadership to align the site with sales goals." },
      ],
    },
    results: {
      heading: "A website the marketing team trusted enough to reinvest in.",
      body: [
        "80% of Babcock Ranch's traffic came from mobile devices, so the entire UX architecture was rebuilt mobile-first.",
        "After launch, the site shifted both the volume and the quality of inbound interest. Engagement climbed, mobile performance jumped, and the sales team started getting inquiries from buyers who were further along in their decision.",
        "The clearest measure of success wasn't a metric. It was the client's behavior after launch. Babcock Ranch renewed for ongoing site maintenance, then commissioned a dedicated luxury landing page for a more affluent buyer segment. Two reinvestments, same partner.",
      ],
    },
    testimonial: {
      quote:
        "We redesigned our website and used Namnum Design Co because of their reputation for leading edge design. The process was smooth and easy, and our website now competes more effectively and looks best-in-class. I strongly recommend them to any brand looking to lead, rather than follow.",
      name: "Nicholas Parks",
      title: "CMO, Babcock Ranch",
    },
    featured: true,
},

  {
    slug: "penn-entertainment",
    index: "07",
    title: "PENN Entertainment",
    headline: "Kiosks That Work for the People Who Actually Use Them.",
    oneLiner:
      "A field-research-driven redesign of casino floor kiosks used by millions of guests. Backed by a design system spanning kiosk, app, and web.",
    industry: "Hospitality",
    tags: ["hospitality", "kiosks"],
    hero: A.pennCasinoFloor,
    heroAlt: "A PENN Play kiosk on the casino floor at Hollywood Casino",
    cardImage: A.pennCasinoFloor,
    details: {
      role: "Senior Product Designer",
      industry: "Hospitality · Casino · Kiosk",
      timeline: "1.5 years",
      scope: "Product & UX/UI Design · Design System",
    },
    problem: {
      label: "The Problem",
      heading: "Most guests are 55+. Most kiosks weren't designed for them.",
      body: [
        "Penn Entertainment runs self-service kiosks on casino floors around the country, and most of the guests using them are 55 and up. A lot of them aren't comfortable with a touchscreen. So before I designed anything, I watched. I paired real usability testing with hours on the floor, just observing people use the machines. Every change I made came from something I actually saw trip someone up.",
      ],
      bullets: [
        { text: "Balance display lacked clarity. Guests were confused about Gaming vs Non-Gaming balances." },
        { text: "Back navigation broke flow. Returning from a promo reset the scroll position." },
        { text: "Top menu placement blocked access. Shorter guests couldn't reach the nav tabs." },
        { text: "Start interaction was unclear. Guests tried tapping instead of swiping their card." },
        { text: "Download App banner misled. Guests tapped it thinking it was a button." },
        { text: "Multi-touch input caused missed taps. Guests used palm taps, a habit from slot machines." },
      ],
    },
    solution: {
      label: "The Solution",
      heading: "Seven fixes. All from watching real people use the machine.",
      body: [
        "That became seven fixes. A promo banner people kept mashing like a button, so I toned it down until it read as information. Buttons big enough to invite palm taps (a habit that comes right off the slot machines), so I sized them for a single finger. A menu sitting too high for shorter guests, so I dropped it to the bottom where everyone could reach it.",
        "I gave engineering the full set, ranked by effort and impact so they'd know where to start. I also run the design system tying the kiosk, the Penn Host app, and the web together, so none of these fixes live in just one place.",
      ],
    },
    beforeAfter: {
      heading: "Before & After",
      body: "The original interface stacked everything in a single column with a promotional banner that guests kept tapping like a button. The redesign introduced a two-column card grid, a bottom navigation bar reachable by everyone, and a clear visual hierarchy. Guests could find what they needed and act on it without confusion.",
      before: { src: A.pennBefore, alt: "PENN Entertainment kiosk, before redesign" },
      after: { src: A.pennAfter, alt: "PENN Entertainment kiosk, after redesign" },
    },
    metrics: [
      { value: "97", label: "Color tokens in the design system" },
      { value: "56", label: "Components built" },
      { value: "128", label: "Component variants" },
    ],
    results: {
      heading: "Validated on the floor. Shipped across the system.",
      body: [
        "Seven usability issues were identified through in-person observation on the casino floor, leading to a complete kiosk interface redesign.",
        "The redesign was validated by the people who actually use the machines. Guests navigated faster, made fewer errors, and told us they noticed the difference. The design system that came out of this work now spans the kiosk, the Penn Host app, and the web.",
      ],
    },
    userQuote: {
      quote: "Love how easy it was to use, much better than the old one.",
      attribution: "Casino guest, Hollywood Casino at The Meadows",
    },
    featured: true,
},

  {
    slug: "gl-homes",
    index: "02",
    title: "GL Homes",
    headline: "A smarter, more intuitive homebuying journey.",
    oneLiner:
      "A corporate website redesign for one of Florida's largest homebuilders. 30% lift in lead generation, 80% more mobile engagement.",
    industry: "Real Estate",
    tags: ["real-estate"],
    hero: A.glHero,
    heroAlt: "GL Homes corporate website redesign shown across devices",
    cardImage: A.glHero,
    details: {
      role: "Lead UX/UI Designer",
      industry: "Real Estate · PropTech",
      scope: "Website Design & Branding",
    },
    problem: {
      label: "The Problem",
      heading: "Bridging the gap between homebuyers and communities.",
      body: [
        "The GL Homes corporate website is the central hub for homebuyers: communities, home models, amenities, everything in between. Buyers needed a clear way to explore it all without feeling overwhelmed. The previous site was getting in their way.",
      ],
      bullets: [
        { text: "Disorganized navigation made it difficult for buyers to compare communities and homes." },
        { text: "Limited mobile optimization meant many users struggled on phones and tablets." },
        { text: "Inefficient lead capture. Buyers had difficulty finding contact forms or next steps." },
        { text: "No unified design system. Inconsistent branding, typography, and layout across pages." },
      ],
    },
    solution: {
      label: "The Solution",
      heading: "One clear path from browsing to inquiry.",
      body: [
        "The site was restructured and redesigned to help buyers explore communities, compare home options, and connect with sales teams without friction.",
      ],
      bullets: [
        { title: "Clear, user-friendly navigation", text: "Streamlined browsing across communities, floorplans, and amenities." },
        { title: "Mobile-first design", text: "A fully responsive experience across all devices." },
        { title: "Intuitive search & filtering", text: "Buyers find homes by price, location, and lifestyle preferences." },
        { title: "Optimized lead capture", text: "Forms strategically placed for increased inquiries and engagement." },
        { title: "Scalable design system", text: "Visual and brand consistency across every page, built to grow." },
      ],
      images: [
        { src: A.glCorporateMockup, alt: "GL Homes corporate website page designs" },
        { src: A.glStyleGuide, alt: "GL Homes design system and style guide" },
        { src: A.glIphone, alt: "GL Homes mobile experience on iPhone" },
        { src: A.glStyleGuideCon, alt: "GL Homes design system, components and patterns" },
      ],
    },
    beforeAfter: {
      heading: "Before & After",
      body: "The previous site had no clear navigation, no mobile optimization, and no real hierarchy. The redesign fixed all three.",
      before: { src: A.glOld, alt: "GL Homes website before redesign" },
      after: { src: A.glNew, alt: "GL Homes website after redesign" },
    },
    metrics: [
      { value: "30", suffix: "%", label: "Increase in lead generation" },
      { value: "80", suffix: "%", label: "Increase in mobile engagement" },
    ],
    results: {
      heading: "30% more leads from a clearer buying path.",
      body: [
        "The GL Homes website redesign delivered a 30% increase in lead generation and an 80% increase in mobile engagement.",
        "The redesigned site made it easier for buyers to explore communities, compare floorplans, and connect with sales teams. Better navigation, better lead capture, fully responsive. The numbers followed: a 30% increase in lead submissions and significantly higher engagement.",
        "The design system made future updates straightforward. New pages and features fit in without starting over.",
      ],
    },
    testimonial: {
      quote:
        "Danny was a critical part of GL Homes' online branding modernization for GLHomes.com, providing not only design but strategy as well.",
      name: "Mike San German",
      title: "Manager UX/UI & Digital Transformation, GL Homes",
    },
    featured: true,
},

  {
    slug: "payology-app",
    index: "04",
    title: "Payology App",
    headline: "An intuitive platform for financial transactions.",
    oneLiner:
      "Payology's first-ever financial platform. A scalable foundation for its entire suite of enterprise products.",
    industry: "Fintech",
    tags: ["saas"],
    hero: A.payAppDark,
    heroAlt: "Payology enterprise application interface in dark mode",
    cardImage: A.payAppDark,
    details: {
      role: "Lead UX/UI Designer",
      industry: "Fintech · Enterprise SaaS",
      scope: "Product & UX/UI Design",
    },
    problem: {
      label: "The Problem",
      heading: "Designing a platform for complex financial workflows.",
      body: [
        "Payology needed to build its first-ever financial platform. It would serve as the foundation for its entire suite of enterprise products. Everything had to be designed from scratch, and it had to be powerful without being complicated.",
      ],
      bullets: [
        { text: "No existing framework. The entire user journey, navigation, and workflow structure had to be designed from scratch." },
        { text: "Complex financial workflows. Enterprise users needed a clear interface that simplified transactions and approvals." },
        { text: "Brand flexibility. The platform had to support client-specific branding while staying cohesive." },
        { text: "Data-heavy interactions. Users needed structured data presentation to analyze reports and complete transactions quickly." },
      ],
    },
    solution: {
      label: "The Solution",
      heading: "A clear, scalable system for enterprise finance.",
      body: [
        "I designed a user-first financial platform that balanced structure, flexibility, and scalability.",
      ],
      bullets: [
        { title: "Structured workflows", text: "A step-by-step process that made financial operations clear and efficient." },
        { title: "Intuitive navigation", text: "Key actions surfaced to reduce cognitive load and improve transaction clarity." },
        { title: "Scalable UI framework", text: "Built to support future product expansion with a consistent experience." },
        { title: "Enterprise branding", text: "Clients integrate their own branding without disrupting usability." },
        { title: "Optimized data visualization", text: "Clean, structured dashboards for processing reports and transactions efficiently." },
      ],
      images: [
        { src: A.payAppIpads, alt: "Payology platform screens across tablets" },
        { src: A.payMenuBeforeAfter, alt: "Payology navigation menu, before and after redesign" },
        { src: A.payAppMobile, alt: "Payology mobile login experience" },
      ],
    },
        results: {
      heading: "The foundation of Payology's digital ecosystem.",
      body: [
        "The Payology platform design scaled across an entire suite of enterprise financial applications, with white-label branding support for every client.",
        "The Payology application became the foundation for the company's digital ecosystem. Enterprise clients can tailor their experience, and the product suite has room to grow without a redesign.",
      ],
    },
    featured: true,
},
  {
    slug: "payology-website",
    index: "03",
    title: "Payology Website",
    headline: "A digital identity for a growing fintech brand.",
    oneLiner:
      "A conversion-driven website and brand refresh that became the catalyst for Payology's entire digital ecosystem.",
    industry: "Fintech",
    tags: ["saas"],
    hero: A.payWebsiteHeroFresh,
    heroAlt: "Payology website displayed on a graphite laptop",
    heroFit: "contain",
    cardImage: A.payWebsiteHeroFresh,
    details: {
      role: "Lead UX/UI Designer",
      industry: "Fintech · SaaS · B2B",
      scope: "Website Design & Branding",
    },
    problem: {
      label: "The Problem",
      heading: "Establishing a cohesive digital identity.",
      body: [
        "Payology provides payment processing for businesses, with deep integrations into platforms like Salesforce. As the company moved from Check21 to Payology, it needed a brand and a digital presence that reflected where it was going. The old site couldn't carry that.",
      ],
      bullets: [
        { text: "Outdated branding and inconsistent messaging. The site didn't reflect the shift from Check21, which created real brand confusion." },
        { text: "Key product offerings were buried in complex menus, obscuring the value proposition." },
        { text: "No conversion strategy. The site wasn't optimized for lead generation." },
        { text: "No scalable design system, making updates and expansion difficult." },
      ],
    },
    solution: {
      label: "The Solution",
      heading: "A website that finally matched the product.",
      body: [
        "The new website was designed to be visually engaging, easy to navigate, and built to convert.",
      ],
      bullets: [
        { title: "Refreshed brand identity", text: "A modern, professional aesthetic that reinforced trust and credibility through the Check21-to-Payology transition." },
        { title: "Streamlined architecture", text: "Visitors quickly understand services, explore features, and find resources." },
        { title: "Conversion-focused design", text: "Clear calls-to-action, optimized lead capture, and persuasive content." },
        { title: "Scalable design system", text: "Reusable components for easy updates as Payology expands." },
        { title: "Mobile-first & responsive", text: "Fast, consistent performance across desktop, tablet, and mobile." },
      ],
      images: [
        { src: A.payColorType, alt: "Payology color palette and typography system" },
        { src: A.payWebsiteMockup2, alt: "Payology website page designs" },
      ],
    },
    beforeAfter: {
      heading: "Before & After",
      body: "The old website was text-heavy, outdated, and hard to navigate. The redesign brought a cleaner layout, better navigation, a refined color palette, and content placed where it actually moves people to act.",
      before: { src: A.payBefore, alt: "Check21 website before the Payology redesign" },
      after: { src: A.payAfter, alt: "Payology website after redesign" },
    },
    results: {
      heading: "The catalyst for an entire digital ecosystem.",
      body: [
        "The website redesign kicked off Payology's entire digital ecosystem. The design system it established now extends across the full suite of financial applications, keeping the experience consistent wherever customers interact with the brand.",
      ],
    },
  },

  {
    slug: "model-showcase",
    index: "05",
    title: "Model Showcase Kiosk",
    headline: "From inspiration to selection.",
    oneLiner:
      "A touchscreen home-customization experience deployed across 12 communities in 8 cities. Turning model home inspiration into upgrade revenue.",
    industry: "PropTech",
    tags: ["real-estate", "kiosks"],
    hero: A.modelShowcaseHeroFresh,
    heroAlt: "Model Showcase home-selection interface on a freestanding kiosk",
    heroFit: "contain",
    cardImage: A.modelShowcaseHeroFresh,
    details: {
      role: "Lead UX/UI Designer",
      industry: "Real Estate · PropTech",
      scope: "Product & UX/UI Design",
    },
    problem: {
      label: "The Problem",
      heading: "Helping buyers navigate hundreds of customization options.",
      body: [
        "After purchasing a new construction home, buyers enter the next phase: selecting finishes, fixtures, and upgrades. It's exciting and overwhelming. They're expected to remember what they liked from multiple model homes and make dozens of decisions quickly, often with limited guidance.",
        "Sales teams were relying on printed sheets, verbal descriptions, and the buyer's memory to close high-ticket upgrades: everything from flooring to faucets. The process lacked consistency, clarity, and a modern experience.",
      ],
    },
    solution: {
      label: "The Solution",
      heading: "The model home tour, continued on screen.",
      body: [
        "The Model Showcase was designed as a guided, digital continuation of the model home tour. Instead of relying on memory, buyers revisit every design detail room by room, product by product, with curated finishes and fixtures tied directly to available upgrades.",
        "I translated the showroom flow into a clean, responsive application. Easy to explore, zoom in, compare, and bookmark. The result: upgrades feel less like an upsell and more like a confident design decision.",
      ],
      images: [
        { src: A.kitchenIpad, alt: "Interactive kitchen design tool on iPad" },
        { src: A.modelShowcaseMobile, alt: "Model Showcase mobile experience" },
        { src: A.modelShowcaseDesktop, alt: "Model Showcase desktop application" },
        { src: A.kioskMockup, alt: "Model Showcase kiosk installed in a GL Homes sales center" },
      ],
    },
    metrics: [
      { value: "12", label: "GL Homes communities" },
      { value: "8", label: "Cities across South Florida" },
    ],
    results: {
      heading: "From pilot to essential sales tool.",
      body: [
        "The GL Homes sales center kiosk reduced buyer decision time by 60%.",
        "The Model Showcase changed how buyers engaged with their selections and how the business closed upgrade sales. It boosted conversions by giving buyers a clear, visual way to explore high-ticket options, reduced decision fatigue, and gave the sales team a better tool.",
        "What started as a tool for one community became a standard part of the GL Homes sales experience, deployed across 12 communities in 8 cities.",
      ],
    },
  },

  {
    slug: "options-catalog",
    index: "06",
    title: "Options Catalog",
    headline: "Confident selections, made simple.",
    oneLiner:
      "A digital catalog that organized 1,299 home customization options into a clear, browsable experience buyers could explore on their own time.",
    industry: "PropTech",
    tags: ["real-estate"],
    hero: A.optionsCatalogHeroFresh,
    heroAlt: "Options Catalog interface displayed on a modern tablet",
    heroFit: "contain",
    cardImage: A.optionsCatalogHeroFresh,
    details: {
      role: "Lead UX/UI Designer",
      industry: "Real Estate · PropTech",
      scope: "Product & UX/UI Design",
    },
    problem: {
      label: "The Problem",
      heading: "A vast selection with no way to navigate it.",
      body: [
        "At GL Homes, buyers visit the Design Studio to personalize their new homes, selecting finishes, layouts, and upgrades. But the traditional process worked against them.",
      ],
      bullets: [
        { text: "An overwhelming number of choices made comparing options difficult." },
        { text: "No centralized resource existed for buyers to browse selections before visiting the Design Studio." },
        { text: "Repetitive inquiries to design coordinators slowed everything down." },
        { text: "Decisions often had to be made on the spot, leading to hesitation." },
      ],
    },
    solution: {
      label: "The Solution",
      heading: "A structured digital catalog for every option.",
      body: [
        "The Options Catalog gave buyers an organized, visual way to explore every available customization: flooring, cabinetry, appliances, fixtures, exterior selections. Browse by category, zoom in on detail, arrive at the Design Studio already knowing what you want.",
        "For design coordinators, it changed the dynamic. Buyers came in prepared. Consultations moved faster.",
      ],
      images: [
        { src: A.optionsCatalogIpad, alt: "Options Catalog on iPad" },
        { src: A.optionsCatalogRecording, alt: "Options Catalog application interface" },
        { src: A.iphoneDesk, alt: "Options Catalog mobile experience" },
      ],
    },
    metrics: [
      { value: "1,299", label: "Available options organized" },
      { value: "12", label: "Option categories" },
    ],
    results: {
      heading: "1,299 options, zero guesswork.",
      body: [
        "With 1,299 options across 12 categories, home customization used to mean hours sorting through physical samples. The Options Catalog changed that. Buyers explore on their own time, arrive prepared, and make decisions faster.",
        "Faster decisions, shorter consultations, less back-and-forth.",
      ],
    },
  },

  {
    slug: "rollaway",
    index: "09",
    title: "RollAway",
    headline: "Helping first-time campers feel ready to go.",
    oneLiner:
      "RollAway paired a luxury electric Suite on Wheels with a complete guest journey. I connected booking, trip planning, lifecycle emails and human support.",
    industry: "Hospitality",
    tags: ["hospitality"],
    hero: A.rollawaySuite,
    heroAlt: "RollAway's electric Suite on Wheels with its rear door open in a forest setting",
    heroPosition: "51% 54%",
    cardImage: A.rollawaySuite,
    details: {
      role: "Co-Founder & Head of Product and Design",
      industry: "Hospitality · Electric Suite on Wheels rentals",
      timeline: "2023 to present",
      scope: "Service Design · Guest Journey · Lifecycle Communications",
    },
    problem: {
      label: "The Challenge",
      heading: "The Suite on Wheels was appealing. The trip still felt unfamiliar.",
      body: [
        "Most of the guests who booked with RollAway had never camped before. They liked the idea of a luxury electric Suite on Wheels, but still had practical questions: How does it work? Where can we park? What should we do? How do we get there?",
        "A booking flow couldn't answer all of that on its own. I needed to connect what guests saw online with the guidance and support they would receive before pickup, on the road and after the stay.",
      ],
    },
    solution: {
      label: "The Guest Journey",
      heading: "A plan before arrival. A person when it mattered.",
      body: [
        "I worked with our CEO and CTO on product direction and mapped the touchpoints across the guest journey. The website, emails, itinerary and staff welcome had to work as one service, rather than leave guests to connect the pieces themselves.",
      ],
      bullets: [
        { title: "Booking and pricing", text: "I configured the Squarespace site and existing Lodgify booking platform, shaping a mobile-first path through the listing, pricing presentation and checkout. The work used existing software, not a custom booking engine." },
        { title: "Emails that guide the journey", text: "I mapped the lifecycle in Mailchimp and designed email touchpoints across booking, cart recovery, pre-arrival, in-stay and post-stay communications." },
        { title: "A welcome before the drive", text: "At pickup, staff welcomed guests and gave them a guided walkthrough of the Suite on Wheels, making sure they understood how it worked and how to use it." },
        { title: "Help beyond pickup", text: "I worked across the customer-service side too. Guests had people to turn to during the trip, not just a set of screens and instructions." },
      ],
    },
    role: {
      label: "The Itinerary",
      heading: "Not just where to go. How to make the trip work.",
      body: [
        "I created personalized itineraries that mapped the journey, including stops, campgrounds, charging guidance and the details that made each day practical. Recommendations could go down to the exact campsite, and we helped guests with campground bookings.",
        "The editorial design brought the trip together in one guide: orientation, the route, camp setup, activity options and the return. It was part of preparing someone for an unfamiliar experience, not simply a list of attractions.",
        "AI assisted with research and sequencing. I drove the story and reviewed the guest-specific output before it reached the guest. It was a tool in the editorial process, not an autonomous itinerary product.",
      ],
      images: [
        { src: A.rollawayItineraryCover, alt: "RollAway Yosemite itinerary cover with editorial typography and a landscape photograph, shown without guest details", caption: "A personalized itinerary prepared guests before pickup. Cover shown with the guest-identifying footer omitted.", fit: "contain" },
      ],
    },
    metrics: [
      { value: "Sold out", label: "First season, in hours" },
      { value: "~70", suffix: "%", label: "Reported occupancy" },
      { value: "5", suffix: "/5", label: "Every guest review" },
    ],
    results: {
      heading: "A sold-out first season and five-star stays.",
      body: [
        "RollAway reported that its first season sold out in hours at about $400 per night. The business also reported about 70% occupancy and five stars in every guest review.",
        "Those are business-wide results, not an isolated measure of one UX change. My contribution was to connect the booking to the stay, so guests had a plan, understood their Suite on Wheels and knew there were people who could help.",
      ],
    },
  },

  {
    slug: "trip-genie",
    index: "08",
    title: "Trip Genie",
    headline: "Personalized itineraries. The host stays in control.",
    oneLiner:
      "My Stanford Engineering capstone explores AI-assisted itineraries for short-term rental teams, with the host in control. This is a design concept, not a launched product.",
    industry: "Hospitality",
    tags: ["hospitality"],
    hero: A.tripGenieSuggestions,
    heroAlt: "Trip Genie host view showing AI itinerary suggestions and why they were recommended",
    heroFit: "contain",
    cardImage: A.tripGenieSuggestions,
    details: {
      role: "UX Product Designer · Capstone",
      industry: "Hospitality · Short-term rentals",
      timeline: "May to June 2025",
      scope: "Research · AI product UX · Wireframes",
    },
    problem: {
      label: "The Problem",
      heading: "Hosts wanted to personalize. Guest context was scattered.",
      body: [
        "I surveyed six hospitality professionals with more than a decade of experience across hotels and short-term rentals. All six agreed that pre-arrival questions were the most time-consuming guest contact point and that centralizing preferences would save time. Much of that context lived in platform messages or other systems, often without enough detail to rely on.",
        "Most of the hosts surveyed were already personalizing messages or sharing recommendations and itineraries. The opportunity was to make those thoughtful touches easier to prepare, not to replace what hosts know about their guests and local area.",
      ],
      bullets: [
        { title: "Preferences are fragmented", text: "Guest details can be spread across booking messages and hosting tools, with context missing or incomplete." },
        { title: "Pre-arrival work takes time", text: "Everyone surveyed identified pre-arrival questions as the most time-consuming point of guest communication." },
        { title: "Good recommendations need context", text: "Travel pace, interests, group, occasion and practical needs all shape what feels right." },
      ],
    },
    solution: {
      label: "The Design",
      heading: "A host-facing assistant between guest intake and arrival.",
      body: [
        "Trip Genie fits into the itinerary-planning step after a guest submits a preference survey and before the host sends a pre-arrival message. It uses the guest's travel style and trip context to suggest two or three activities for the host to review.",
        "The wireframes show the host reviewing the rationale, accepting, editing or declining each suggestion, then previewing the itinerary before generating a guest-facing version. The AI does not send anything on its own.",
      ],
      bullets: [
        { title: "Suggestions tied to the guest", text: "Activities reflect stated interests, pace, travel group and occasion, with practical context such as dog-friendly options." },
        { title: "Reasoning in view", text: "Each suggestion includes a short explanation, with the concept also proposing links back to the guest intake or message context." },
        { title: "Host control at every step", text: "Accept, edit or decline individual ideas, then review the itinerary as a whole before it is prepared for the guest." },
      ],
      images: [
        { src: A.tripGenieEdit, alt: "Trip Genie wireframe for editing an AI itinerary suggestion", caption: "Inline editing lets the host adjust an activity, time and description.", fit: "contain" },
        { src: A.tripGenieReview, alt: "Trip Genie wireframe for reviewing selected itinerary suggestions before generating", caption: "The host reviews the selected moments before generating the itinerary.", fit: "contain" },
        { src: A.tripGeniePreview, alt: "Trip Genie guest-facing itinerary preview with a Yosemite Valley day plan", caption: "A concept for how host-approved activities could be presented to a guest before arrival.", fit: "contain" },
      ],
    },
    role: {
      label: "Trust & Ethics",
      heading: "Design for trust, not blind automation.",
      body: [
        "The ethics review treated privacy, recommendation quality and inclusion as product concerns. An itinerary can reveal where a guest plans to be and when. A plausible suggestion can still be wrong for a guest's needs or out of date. The host remains responsible for reviewing what reaches the guest.",
        "The capstone also proposed safeguards for future design work, including encrypted guest data, access controls, secure sharing, and preference fields for accessibility, price sensitivity and other needs. Those are recommendations in the project, not features I am claiming are implemented.",
      ],
      bullets: [
        { title: "Keep a person accountable", text: "Suggestions are not auto-sent. Hosts review the plan and approve the final itinerary." },
        { title: "Make the basis visible", text: "Explain why an idea fits and, where possible, show the guest input or source context behind it." },
        { title: "Plan for different needs", text: "The ethics review calls for accessibility and budget context, plus alternatives when an activity may not fit." },
      ],
    },
    results: {
      label: "Project Status",
      heading: "A capstone concept with clear boundaries.",
      body: [
        "This was my capstone for Stanford Online's UI/UX Design for AI Products certificate, sponsored by Stanford Engineering. The work includes discovery research, a guest-journey placement, host workflow wireframes and an ethics review. Trip Genie is a design concept, not a launched product, and I am not claiming live-use or performance results.",
        "The project shows how I approach AI product design: start with a real workflow, make recommendations understandable and editable, keep people accountable for consequential decisions, and surface privacy and inclusion risks early.",
      ],
    },
  },

];

// ─── PENN Entertainment ────────────────────────────────────────────────────

export const featuredStudies = caseStudies.filter((c) => c.featured);

export function getCaseStudy(slug: string) {
  return caseStudies.find((c) => c.slug === slug);
}

export function nextCaseStudy(slug: string) {
  const i = caseStudies.findIndex((c) => c.slug === slug);
  return caseStudies[(i + 1) % caseStudies.length];
}
