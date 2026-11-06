// Copy and options for the standalone /early-access landing page.
// Everything here describes features ClearSource has today. No invented
// numbers or testimonials: add real ones only when they exist and are permitted.
// Demo figures are illustrations and are labelled as such on the page.

export type Persona = "buyer" | "supplier" | "vendor";
export const PERSONAS: Persona[] = ["buyer", "supplier", "vendor"];

// Stored word-for-word with every lead. Change only with legal review.
export const CONSENT_TEXT =
  "I agree that ClearSource may contact me by phone, WhatsApp, SMS or e-mail about early access, and may store these details as described in the privacy notice. I can withdraw this consent at any time.";

export const PERSONA: Record<Persona, { tab: string; who: string; message: string; sub: string }> = {
  buyer: {
    tab: "Buyer",
    who: "I buy raw material, products or job work",
    message: "Buy with more clarity. Connect with more control.",
    sub: "Post what you need once, by typing, speaking or adding photos. Suppliers who match send structured quotes, you compare the complete cost, and you stay anonymous until you choose who to talk to.",
  },
  supplier: {
    tab: "Supplier",
    who: "I manufacture, supply raw material or do job work",
    message: "Stop chasing vague enquiries. Start with clearer opportunities.",
    sub: "Receive buyer requirements matched to what you make or supply, with quantity, specifications, delivery city and deadline, and reply with an itemised quotation you can revise.",
  },
  vendor: {
    tab: "Vendor",
    who: "I trade, resell or distribute finished goods",
    message: "Your products deserve more than a static listing.",
    sub: "Build a business profile with your catalogue, post product photos, videos and wholesale offers to the Discover feed, and get enquiries without publishing your phone number.",
  },
};

export const HERO_POINTS = [
  "Find businesses by product, capability and the requirement you actually have.",
  "Compare structured quotations, including GST treatment and delivery charges.",
  "Keep contact details private until both businesses approve a connection.",
];

export const TRUST = [
  { title: "Privacy-first connections", body: "Contact details stay masked until both sides approve what is shared." },
  { title: "Capability-based matching", body: "Requirements go to suppliers whose products, area and capacity fit." },
  { title: "Trade-linked reputation", body: "Reviews come only from trades both parties confirmed." },
  { title: "Transparent quotations", body: "Price, tax, delivery, validity and spec differences side by side." },
];

export const PAINS: Record<Persona, { label: string; quote: string; items: string[] }> = {
  buyer: {
    label: "When you buy",
    quote: "You asked for one quotation. Instead, you ended up managing ten conversations.",
    items: [
      "Calling supplier after supplier and repeating the same specifications every time.",
      "Explaining size, material, quantity and delivery again on WhatsApp.",
      "Quotes arrive as a voice note, a letterhead photo and a PDF. None look alike.",
      "One rate is “GST extra”, another is “GST included”, a third doesn’t say.",
      "“Delivery included?” You often find out only after ordering.",
      "Calls from businesses you never meant to contact, weeks after one enquiry.",
      "No easy way to tell a genuine supplier from a phone number and a catalogue.",
      "Evenings spent putting offers side by side in a notebook or spreadsheet.",
      "Not knowing if a shop really has the machine, capacity or product you need.",
      "Doing it all again next month for the same items.",
    ],
  },
  supplier: {
    label: "When you supply",
    quote: "Your factory has the capability. Your business has the experience. But are the right buyers finding you?",
    items: [
      "Enquiries with no quantity, no size and no delivery city.",
      "“Send price.” That’s the whole message.",
      "Hours of back-and-forth just to understand what the buyer wants.",
      "Retyping the same quotation in Excel, on letterhead and on WhatsApp.",
      "Competing for an enquiry that was sent to everyone in the city.",
      "No way to tell if a buyer is serious before you spend time quoting.",
      "Your real capabilities don’t fit into a one-line listing.",
      "Machines, processes and quality are hard to show on a phone screen.",
      "Years of good work, but no reputation anyone can check.",
      "No idea how buyers find you, or what they search for.",
    ],
  },
  vendor: {
    label: "When you sell or trade",
    quote: "Your products deserve more than a listing that people scroll past.",
    items: [
      "Your listing looks just like a hundred others.",
      "One product photo can’t show the range you carry.",
      "Buyers don’t know your MOQ or that you do custom printing until they call.",
      "Wholesale offers end up as forwarded images nobody can find later.",
      "Stock, delivery coverage and customisation options aren’t visible anywhere.",
      "One-time enquiries rarely turn into ongoing relationships.",
    ],
  },
};

export const DIRECTORY = [
  { old: "Browse many listings manually", now: "Search products, services and business capabilities" },
  { old: "Contact suppliers one by one", now: "Publish one structured requirement" },
  { old: "Explain your specifications again and again", now: "Prepare the request once, with category-specific details" },
  { old: "Receive quotations in every format", now: "Compare quotations in one standard format" },
  { old: "Share your phone number early", now: "Stay masked until both sides agree to connect" },
  { old: "Rely on what a listing claims", now: "Check profile, credential status and confirmed trade history" },
  { old: "Leads sent to whoever is listed", now: "Requirements matched to relevant supplier capabilities" },
  { old: "Reviews from anyone, about anything", now: "Reviews linked to trades both sides confirmed" },
];

export const HOW_STEPS = [
  {
    title: "Describe what you need",
    body: "Type it, speak it or add up to four reference photos. Attach drawings or spec sheets if you have them, and pick the workflow: one product, a buying list, raw material or job work.",
    points: ["Voice input in English, Hindi or Telugu (where your browser supports it)", "Photo location data is removed on upload", "PDF, CSV and Excel reference files"],
  },
  {
    title: "Organise and confirm",
    body: "ClearSource turns your words into a structured request: category, quantity, specifications, delivery city, timeline and what’s missing. When AI assistance is switched on it drafts this for you; you can always fill it in yourself.",
    points: ["Confirmed = taken from your own words", "Suggested = an interpretation you must confirm before publishing", "Up to five short questions about details that change a quote"],
  },
  {
    title: "Match relevant suppliers",
    body: "Your request is checked against each supplier’s category, products, specifications, delivery area, timing, MOQ, availability and history. A small first batch of the best fits is invited; more are invited later if quotes are short.",
    points: ["Suppliers see you only as an anonymous B- code", "You see how many were evaluated and why some weren’t suitable", "Responses depend on suppliers; nothing is guaranteed"],
  },
  {
    title: "Compare quotations",
    body: "Every quote arrives in the same structure, so you compare unit price, complete total, GST, freight, other charges, delivery time, validity, MOQ and specification compliance side by side.",
    points: ["Missing charges mark a total as incomplete, never zero", "Alternatives and spec mismatches are flagged", "Verification status and genuine trade history shown"],
  },
  {
    title: "Connect when you’re ready",
    body: "Request a connection with the supplier you prefer and tick the details you’re willing to share. The supplier approves separately and picks theirs. Only then are those details shown, and a private chat opens.",
    points: ["Nothing is shared by shortlisting or quoting", "Each side chooses its own fields", "Every consent is recorded"],
  },
];

export type BuyerTabKey = "rfq" | "lists" | "raw" | "outsourcing" | "docs";
export const BUYER_TABS: { key: BuyerTabKey; label: string; title: string; problem: string; feature: string; points: string[]; benefits: string[] }[] = [
  {
    key: "rfq",
    label: "Smart requirements",
    title: "Say it once, the way you’d say it to a supplier",
    problem: "You know what you need, but writing a proper enquiry takes time, and every supplier asks the same follow-up questions anyway.",
    feature: "Describe the requirement in plain words, by voice, or with photos. ClearSource organises it into the fields suppliers need, asks only the questions that change a quote, and shows you exactly what suppliers will and won’t see before you publish.",
    points: ["Text, voice and reference photos", "AI-assisted drafting when switched on, or manual entry", "Category-specific specifications", "Confirmed vs suggested fields", "Warnings if something could identify you", "Quotation deadline and a progress tracker"],
    benefits: ["No repeating yourself", "Fewer incomplete enquiries", "You control what suppliers see"],
  },
  {
    key: "lists",
    label: "Buying lists",
    title: "One list. Many products. The right supplier for each.",
    problem: "Your bakery needs five different things every month, so you message five suppliers and juggle five sets of rates.",
    feature: "Put up to 25 products in one buying list. Each product is matched on its own, but every supplier gets a single invitation covering only the items they can quote. Compare by product, by supplier or as a complete plan, split quantities, and save the list as a template for next month.",
    points: ["Type, paste from Excel / Sheets, or upload CSV or XLSX", "Describe the whole list in one sentence", "Per-item delivery city", "Bundle discounts shown line by line", "Split one product across suppliers", "Templates for repeat orders"],
    benefits: ["Less repetitive work", "Fair multi-product comparison", "Easy monthly reorders"],
  },
  {
    key: "raw",
    label: "Raw materials",
    title: "Material requirements that suppliers can actually quote",
    problem: "“Rate per kg?” isn’t enough. Grade, form, purity and stock change the price, and a vague request gets vague answers.",
    feature: "Category templates for metals, polymers, chemicals, textiles, construction materials, electronic components, food ingredients, packaging and industrial supplies ask for the details that matter. Suppliers state stock, MOQ, price basis and whether an offer is firm or subject to confirmation.",
    points: ["Grade, form, dimensions and purity where relevant", "Full, partial or alternative offers", "Stock status and quantity", "Firm vs subject-to-confirmation prices", "Landed-cost comparison", "Licence checks for regulated categories"],
    benefits: ["Clearer material specs", "Comparable commercial terms", "Stock and availability visible upfront"],
  },
  {
    key: "outsourcing",
    label: "Job work",
    title: "Find shops that can actually make it",
    problem: "A machining or fabrication job needs the right machine, tolerance and capacity. Finding that out takes a visit or a dozen calls.",
    feature: "Post outsourcing work such as CNC/VMC machining, fabrication, contract and OEM manufacturing, plastic processing, textile job work, printing and packaging, food processing, electronics assembly, surface treatment, or assembly and inspection. Suppliers without a compatible process, or with a looser stated tolerance, aren’t invited.",
    points: ["Process and machine matching", "Best achievable tolerance", "Who supplies the material", "First-article samples", "Feasibility, tooling, setup and inspection costs stated separately", "Quality systems and certifications"],
    benefits: ["Capable shops only", "Technical offers you can compare", "Samples and milestones tracked after you connect"],
  },
  {
    key: "docs",
    label: "Confidential files",
    title: "Share drawings with the right suppliers only",
    problem: "Your drawings are your know-how. Sending them to every supplier who asks feels risky.",
    feature: "Classify each file. Summary files go to every invited supplier. Confidential and restricted files go only to suppliers you grant, after they accept the confidentiality terms. Every view is logged, and you can revoke access at any time.",
    points: ["Three levels: invited suppliers, confidential, restricted", "Suppliers request access; you decide", "Confidentiality acknowledgement before download", "Access log of every view", "Revoke or let grants expire", "New versions replace old ones for suppliers"],
    benefits: ["Controlled distribution", "Visibility into who opened what", "Organised technical sourcing"],
  },
];

export const QUOTE_FEATURES = [
  "Structured quotation builder with a live total",
  "GST included, extra or exempt, with the rate",
  "Freight and itemised charges stated separately",
  "MOQ, stock status, lead time and validity",
  "Payment terms and specification responses",
  "Alternatives and partial offers clearly marked",
  "Revisions with full version history",
  "Warnings when a total is incomplete",
];

export const SUPPLIER_BLOCKS = [
  {
    title: "Matched customer opportunities",
    body: "Anonymised buyer requirements with category, quantity, specifications, delivery city and deadline, plus why you matched and any gaps.",
    points: ["Ask the buyer questions through masked messages", "Quote or decline with a reason", "See the buyer’s anonymised trade history first"],
  },
  {
    title: "Structured quotation builder",
    body: "Unit price, quantity, GST, delivery, itemised charges, lead time, validity, payment terms and spec compliance in one form, with the total worked out as you type.",
    points: ["Offer alternatives or a first article", "Revise anytime before a connection", "Every version kept on record"],
  },
  {
    title: "Business profile and catalogue",
    body: "Products and services with photos, specifications, MOQ, indicative price, lead time and materials. Add facility photos, machines, quality systems, credentials, updates and your timeline.",
    points: ["Buyers first see an anonymous preview", "Connected buyers see the full profile", "Preview both views yourself"],
  },
  {
    title: "Business visibility",
    body: "See how often you appear in search, how many profile views, saves and follows you get, and what buyers search for (once a term is searched often enough to stay anonymous).",
    points: ["Aggregate figures only", "Visibility indicators, not sales numbers"],
  },
  {
    title: "Trust Centre",
    body: "Account, phone, GST and other credential statuses, completed trades and trade-linked reviews, each shown separately with what was checked and when.",
    points: ["GST is optional", "Verification is a manual check by our team", "A GST badge isn’t a quality guarantee"],
  },
];

export const VENDOR_POINTS = [
  "Product photos and specifications",
  "Indicative prices or “price on request”",
  "MOQ, stock and delivery coverage",
  "Wholesale offers with a validity date",
  "Customisation options",
  "Factory and process posts where relevant",
  "Business updates for your followers",
  "A detailed product catalogue",
  "Enquiries without a public phone number",
  "Reputation from confirmed trades",
];

export const SEARCH_EXAMPLES: { q: string; chips: string[] }[] = [
  { q: "Packaging manufacturers in Hyderabad", chips: ["City: Hyderabad", "Type: Manufacturer", "Looking for: packaging"] },
  { q: "Bulk food ingredient suppliers", chips: ["Capability: Bulk orders", "Looking for: food ingredients"] },
  { q: "CNC machining services Pune", chips: ["City: Pune", "Category: Machining (CNC / VMC)"] },
  { q: "Custom printing businesses", chips: ["Capability: Custom printing", "Looking for: printing"] },
  { q: "GST verified packaging suppliers", chips: ["Credential: GST verified", "Looking for: packaging"] },
  { q: "Small MOQ paper cups", chips: ["Capability: Small MOQ", "Looking for: paper cups"] },
  { q: "Hyderabad lo dabba thok", chips: ["City: Hyderabad", "Looking for: box", "Type: Wholesaler"] },
];

export const SEARCH_FEATURES = [
  { title: "Collections and notes", body: "Save businesses into named lists with private notes, then compare them side by side." },
  { title: "Follow businesses", body: "Get one summary when a business adds products, capabilities, delivery areas or credentials. They aren’t notified that you follow them." },
  { title: "Saved searches", body: "Get alerts immediately, daily or weekly when new businesses match a search you saved." },
  { title: "Radar", body: "Suggestions based only on the interests, follows, saved searches and collections you chose. Never on browsing history." },
];

export const REPUTATION_STEPS = [
  ["Connect", "Both businesses agree to connect."],
  ["Trade record", "A record is created with the agreed terms frozen as they were."],
  ["Fulfil", "Track delivery, samples and milestones in one place."],
  ["Confirm", "Each side confirms: completed, partly completed, or completed with an issue."],
  ["Evidence", "Add delivery challans or photos privately, if useful."],
  ["Review invitations", "Both sides are invited to review each other."],
  ["Double-blind", "Reviews stay hidden until both are in, or the 30-day window closes."],
] as const;

export const REPUTATION_RULES = [
  ["3 reviews", "before an average rating is shown"],
  ["5 trades", "before repeat-buyer and on-time figures appear"],
  ["10 invitations", "before a response rate is shown"],
  ["New to ClearSource", "instead of an artificial low score"],
] as const;

export const SCENARIOS = [
  {
    who: "Cloud kitchen, Hyderabad",
    problem: "Every packaging enquiry ends in a week of sales calls.",
    need: "5,000 leak-proof 500 ml containers with lids, delivered in Hyderabad.",
    how: "Speaks the requirement and adds a photo of the current container. Confirms the suggested material, publishes, compares three structured quotes and shares only a phone number with the chosen supplier.",
    result: "Comparable quotes without handing the number to every supplier.",
    tags: ["Smart requirement", "Photo reference", "Mutual consent"],
  },
  {
    who: "Neighbourhood bakery",
    problem: "Five suppliers, five chats, every single month.",
    need: "Flour, sugar, butter, 500 cake boxes and 500 takeaway containers.",
    how: "Creates one buying list. Each supplier quotes only the items it supplies, one offers a bundle discount, and the bakery splits butter between two suppliers. Next month it starts from a saved template.",
    result: "One request instead of five, and a reorder in minutes.",
    tags: ["Buying list", "Bundle discount", "Template"],
  },
  {
    who: "Engineering company",
    problem: "Finding a shop that can hold the tolerance takes visits and calls.",
    need: "200 machined aluminium brackets, ±0.05 mm, buyer-supplied material, first-article sample.",
    how: "Posts a job-work request. Only shops with a compatible machine and tolerance are invited. The full drawing is restricted and shared only with one shop after it accepts the confidentiality terms.",
    result: "Capable shops, controlled drawings, and a tracked first article.",
    tags: ["Job work", "Restricted files", "Samples & milestones"],
  },
  {
    who: "Furniture manufacturer",
    problem: "It sells furniture, but also needs plywood and hardware.",
    need: "Plywood sheets and fittings for the next production run.",
    how: "Uses the same supplier account to post a raw-material requirement. Plywood suppliers see an anonymous B- code, not the furniture business, and it is never matched to its own request.",
    result: "One account for buying and selling, with separate identities.",
    tags: ["Buy and sell", "Anonymous buying"],
  },
  {
    who: "Packaging manufacturer",
    problem: "Great machines, but buyers only see a phone number and a name.",
    need: "Show PP containers, capacities and moulding capability.",
    how: "Builds a profile with products, MOQ, capacity and facility photos, posts a factory video to Discover, and quotes matched requirements with GST and freight stated clearly.",
    result: "Specific enquiries and a profile that shows what it can do.",
    tags: ["Business profile", "Discover", "Quotation builder"],
  },
  {
    who: "Wholesale trader",
    problem: "Bulk offers get lost in forwarded WhatsApp images.",
    need: "Promote paper cups at bulk pricing for 30 days.",
    how: "Posts a wholesale offer with MOQ, stock, delivery areas and a validity date. Buyers save it, ask a public question, and enquire about the linked catalogue product.",
    result: "An offer buyers can find, ask about and act on.",
    tags: ["Wholesale offer", "Catalogue", "Enquiries"],
  },
  {
    who: "Industrial chemical buyer",
    problem: "Regulated material needs licensed suppliers only.",
    need: "An industrial solvent for a paint line.",
    how: "Acknowledges the regulated-category terms before publishing. Only suppliers who confirmed they hold the licence, with a reference, are invited.",
    result: "Compliance checks built into the request.",
    tags: ["Raw material", "Regulated category"],
  },
];

export const FOUNDING_STEPS = [
  ["Sign up", "Leave your details. It takes under a minute."],
  ["Choose your role", "Buyer, supplier or vendor, so we know what you need."],
  ["Share the basics", "Name, mobile, e-mail and city. Nothing else."],
  ["Join the network", "You’re added to the early-access list."],
  ["We get in touch", "Our team contacts you on WhatsApp or phone to set up your account."],
] as const;

export const PROMISES = [
  ["Your private details stay protected", "Contact details are masked until both sides approve a connection, and only the fields each side ticks are shared."],
  ["No paid ranking", "Search order isn’t for sale. Ties are rotated daily, not sorted by size."],
  ["No invented reviews", "Reputation comes only from confirmed trades and double-blind reviews."],
  ["Matching based on relevance", "Requirements are assessed against what each supplier actually lists."],
  ["Clear verification statuses", "Submitted, pending, verified, changed or expired: you always see which."],
  ["You choose whom to connect with", "A quotation never reveals contact details or awards a trade on its own."],
] as const;

export const FAQ_GROUPS: { key: string; label: string; items: { q: string; a: string }[] }[] = [
  {
    key: "buyers",
    label: "Buyers",
    items: [
      { q: "What exactly is ClearSource?", a: "A privacy-first sourcing platform for Indian businesses. You post a requirement once, matching suppliers send structured quotes, you compare them, and you decide if and when to share contact details." },
      { q: "Is it another directory like the big listing sites?", a: "No. Directories help you find names. ClearSource covers the whole journey: a structured request, matched suppliers, comparable quotes, consent-based connection, and reviews from confirmed trades." },
      { q: "How is it different from sourcing the usual way?", a: "Instead of calling and repeating yourself, you describe the need once. Quotes arrive in one format, totals include tax and charges, and your number isn’t passed around." },
      { q: "Do I have to call every supplier myself?", a: "No. Matching suppliers are invited for you, and they reply inside ClearSource. You talk directly only with suppliers you choose to connect with." },
      { q: "Do suppliers receive my phone number?", a: "Not unless you choose to share it. Suppliers see an anonymous B- code and your city. Your details are shared only after you both approve, and only the fields you tick." },
      { q: "Can I compare several quotations?", a: "Yes, side by side in one format, with unit price, complete total, delivery time, validity, MOQ and specification differences." },
      { q: "Can I compare GST and freight?", a: "Yes. Each quote states whether GST is included, extra or exempt, and lists freight and other charges separately. If a charge isn’t specified, the total is marked incomplete rather than treated as zero." },
      { q: "What if no supplier responds?", a: "Suppliers are invited in batches, and more are invited if quotes are short. You can also invite more yourself. Responses depend on suppliers, so we can’t guarantee a number of quotes." },
      { q: "Can I request products from different categories at once?", a: "Yes. A buying list holds up to 25 products across categories. Regulated categories need a separate requirement so their licence checks apply." },
      { q: "Can I upload photos or speak my requirement?", a: "Yes. Add up to four photos (location data is removed) or use voice input in English, Hindi or Telugu where your browser supports speech recognition." },
      { q: "Can I source raw materials?", a: "Yes. There are templates for metals, polymers, chemicals, textiles, construction materials, electronic components, food ingredients, packaging and industrial supplies." },
      { q: "Can I outsource manufacturing or job work?", a: "Yes. Machining, fabrication, contract manufacturing, plastic processing, textile job work, printing, food processing, electronics assembly, finishing and inspection are supported." },
      { q: "Can I upload confidential technical drawings?", a: "Yes, as PDF, CSV or Excel files, with access you control and a log of every view. CAD formats such as STEP, DXF and DWG aren’t accepted yet, so export a PDF." },
      { q: "Can I choose which supplier to connect with?", a: "Always. Nothing is awarded automatically. You request a connection only with the supplier you prefer, and they approve separately." },
      { q: "Does ClearSource handle payments or escrow?", a: "No. Buyers and suppliers agree payment terms directly. ClearSource helps you find, compare and check each other before you trade." },
    ],
  },
  {
    key: "suppliers",
    label: "Suppliers",
    items: [
      { q: "How do I join as a supplier?", a: "Choose “Supplier” in the form above. Our team will contact you to set up your account and business profile." },
      { q: "How does supplier matching work?", a: "Each requirement is compared with your categories, products, specifications, delivery area, lead time, MOQ, capacity and availability. You see why you matched and any gaps." },
      { q: "Is every enquiry sent to every supplier?", a: "No. A small first batch of the best-matching suppliers is invited, and more only if quotes are short." },
      { q: "Do I get the buyer’s contact details immediately?", a: "No. You see the requirement and an anonymous buyer summary. Contact details are shared after both of you approve, and only the fields the buyer ticks." },
      { q: "Can I choose which opportunities to quote?", a: "Yes. Quote the ones that fit, or decline. If you decline because you don’t supply it, similar requests pause for a while." },
      { q: "Can I create quotations inside ClearSource?", a: "Yes. The quote builder covers price, GST, delivery, itemised charges, lead time, validity, payment terms and specification responses, with a live total." },
      { q: "Can I revise a quotation?", a: "Yes. Every revision is saved as a new version with a summary of what changed. Revisions pause while a connection request is pending." },
      { q: "Can I show my products and catalogue?", a: "Yes. Add products with photos, specifications, MOQ, indicative prices, lead times and materials." },
      { q: "Can I upload factory photos and videos?", a: "Yes. Add facility photos to your profile and post photos or short videos to Discover. Location data is removed from uploads." },
      { q: "Can I show machinery and capabilities?", a: "Yes. List machines, processes, best tolerance, capacity, quality systems and certifications. Job-work matching uses them." },
      { q: "Can I submit GST and other credentials?", a: "Yes. GST is optional. Our team checks submissions manually, and your badge shows what was checked and when. GST verification is not a quality or delivery guarantee." },
      { q: "How does business reputation work?", a: "Only trades both sides confirmed can be reviewed. An average appears after three reviews; until then you’re shown as “New to ClearSource”, not given a low score." },
      { q: "Is ClearSource free?", a: "Yes. There are no sign-up or lead fees during early access. If we introduce paid plans later, we'll tell you well in advance, and nothing is ever charged without your agreement." },
    ],
  },
  {
    key: "vendors",
    label: "Vendors",
    items: [
      { q: "Can I showcase finished products?", a: "Yes. Vendors and traders use a business (supplier) account to build a catalogue and post products to Discover." },
      { q: "Can I post wholesale offers?", a: "Yes. A wholesale post shows price, MOQ, stock and delivery areas, with a validity date of up to 180 days. It leaves the feed when it expires." },
      { q: "Can buyers find my business through the feed?", a: "Yes. Discover shows posts from businesses, and buyers can save posts, ask questions and enquire." },
      { q: "Can I share MOQ, stock and customisation details?", a: "Yes, on product and wholesale posts and in your catalogue. Prices are shown as indicative, negotiable or on request, never as a formal quote." },
      { q: "Can I showcase different product categories?", a: "Yes. Your catalogue and posts can cover every category you sell." },
    ],
  },
  {
    key: "privacy",
    label: "Privacy & platform",
    items: [
      { q: "Who will see my phone number?", a: "Only the ClearSource team, to set up your access. On the platform, your number and e-mail are never shown to other businesses until you both agree to connect." },
      { q: "How does mutual-consent connection work?", a: "One side requests a connection and ticks what it will share. The other approves and ticks its own fields. Only then are the ticked details shown to each other, and a private chat opens." },
      { q: "Can I end a business connection?", a: "Yes. ClearSource stops showing the shared details and the chat becomes read-only. Anything the other side already saw can’t be made unseen." },
      { q: "Are reviews public immediately?", a: "No. Reviews are double-blind: they appear together when both sides have reviewed, or when the 30-day window closes." },
      { q: "How are reviews tied to trades?", a: "A review is possible only after both businesses confirm a trade as completed. Enquiries, chats and quotes alone can’t be reviewed." },
      { q: "Are new suppliers penalised for having no reviews?", a: "No. They’re labelled “New to ClearSource”. No reviews is never treated as a bad rating." },
      { q: "Does ClearSource guarantee a genuine supplier?", a: "No platform can. We show verification statuses, confirmed trade history and trade-linked reviews so you can judge for yourself. We don’t guarantee performance, prices or completed trades." },
      { q: "Does ClearSource handle logistics?", a: "No. Delivery is agreed between buyer and supplier." },
      { q: "Is ClearSource available in Hindi and Telugu?", a: "Voice input works in English, Hindi and Telugu, and you can switch the main app screens to Hindi or Telugu. Translations are still being completed, so some pages are in English." },
      { q: "Can I sign in with a phone OTP?", a: "E-mail sign-in is available today. Phone OTP sign-in is built and will be switched on once SMS delivery is set up." },
      { q: "What happens after I sign up?", a: "We're opening access in batches. Our team will contact you on WhatsApp or phone to set up your account." },
      { q: "Can I buy and sell from one account?", a: "Yes. A supplier account can also post requirements and buying lists. When it buys, sellers see only an anonymous buyer code. Buyer accounts are for buying only." },
      { q: "Do I need a GST number?", a: "No, GST is optional. Businesses that add it can get a GST verification badge, which helps others trust them." },
      { q: "I made a mistake in the form. What now?", a: "Just tell our team when they contact you, and they'll correct it. For your security, details can't be changed by submitting the form again." },
    ],
  },
];

export const INDIAN_STATES = [
  "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh", "Goa", "Gujarat", "Haryana", "Himachal Pradesh",
  "Jharkhand", "Karnataka", "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya", "Mizoram", "Nagaland", "Odisha",
  "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana", "Tripura", "Uttar Pradesh", "Uttarakhand", "West Bengal",
  "Andaman and Nicobar Islands", "Chandigarh", "Dadra and Nagar Haveli and Daman and Diu", "Delhi", "Jammu and Kashmir",
  "Ladakh", "Lakshadweep", "Puducherry",
];

export const LEAD_ERRORS: Record<string, string> = {
  INVALID_PHONE: "Enter a valid 10-digit Indian mobile number.",
  INVALID_EMAIL: "Enter a valid e-mail address.",
  INVALID_NAME: "Enter your full name.",
  INVALID_CITY: "Enter your city.",
  CONSENT_REQUIRED: "Please tick the box so we can contact you.",
  RATE_LIMITED: "Too many attempts. Please try again in an hour.",
  INVALID: "Please fill in every field.",
};

export function leadError(message: string | undefined) {
  const m = message ?? "";
  for (const [code, text] of Object.entries(LEAD_ERRORS)) if (m.includes(code)) return text;
  return "Something went wrong. Please try again.";
}
