// Copy and options for the standalone /early-access landing page.
// Everything here describes features ClearSource has today. No invented
// numbers or testimonials: add real ones only when they exist and are permitted.
// Demo figures are illustrations and are labelled as such on the page.

export type Persona = "buyer" | "supplier" | "vendor";
export const PERSONAS: Persona[] = ["buyer", "supplier", "vendor"];

// Stored word-for-word with every lead. Change only with legal review.
export const CONSENT_TEXT =
  "I agree that ClearSource may contact me by phone, WhatsApp, SMS or e-mail about early access, and may store these details as described in the privacy notice. I can withdraw this consent at any time.";

export const PERSONA: Record<Persona, { tab: string; who: string }> = {
  buyer: { tab: "Buyer", who: "I buy raw material, products or job work" },
  supplier: { tab: "Supplier", who: "I manufacture, supply raw material or do job work" },
  vendor: { tab: "Vendor", who: "I trade, resell or distribute finished goods" },
};

export const HERO_POINTS = [
  "Your number stays private until both sides agree to connect.",
  "Compare the complete cost, including GST and delivery.",
  "Suppliers get clear, matched requirements, not “send price”.",
];

export const PAINS: Record<Persona, { label: string; quote: string; aside: string; items: string[] }> = {
  buyer: {
    label: "When you buy",
    quote: "You asked for one quotation. Instead, you ended up managing ten conversations.",
    aside: "“GST extra or included?” “Delivery included?” Sound familiar?",
    items: [
      "Repeating the same specifications to supplier after supplier.",
      "Quotes arrive as a voice note, a photo and a PDF. None look alike.",
      "Calls from businesses you never meant to contact.",
      "No easy way to tell a genuine supplier from a phone number.",
    ],
  },
  supplier: {
    label: "When you supply",
    quote: "Your factory has the capability. But are the right buyers finding you?",
    aside: "“Can you supply 5,000 pieces?” … and nothing else. Sound familiar?",
    items: [
      "Enquiries with no quantity, no size and no delivery city.",
      "Hours of back-and-forth just to understand what the buyer wants.",
      "Competing for an enquiry that was sent to everyone in the city.",
      "Years of good work, but no reputation anyone can check.",
    ],
  },
  vendor: {
    label: "When you sell or trade",
    quote: "Your products deserve more than a listing that people scroll past.",
    aside: "“Do you do custom printing?” “What’s the MOQ?” Asked again and again.",
    items: [
      "Your listing looks just like a hundred others.",
      "Buyers don’t know your MOQ or customisation options until they call.",
      "Wholesale offers end up as forwarded images nobody can find later.",
      "One-time enquiries rarely turn into ongoing relationships.",
    ],
  },
};

export const DIRECTORY = [
  { old: "Contact suppliers one by one", now: "Post one requirement, matched to suppliers who fit" },
  { old: "Receive quotations in every format", now: "Compare quotations in one standard format" },
  { old: "Share your phone number early", now: "Stay anonymous until both sides agree to connect" },
  { old: "Rely on what a listing claims", now: "Check credential status and confirmed trade history" },
  { old: "Reviews from anyone, about anything", now: "Reviews only from trades both sides confirmed" },
];

export const HOW_STEPS = [
  {
    title: "Describe what you need",
    body: "Type it, speak it or add up to four reference photos. One product, a buying list, raw material or job work.",
    points: ["Voice input in English, Hindi or Telugu (where your browser supports it)", "Photo location data is removed on upload"],
  },
  {
    title: "Organise and confirm",
    body: "ClearSource turns your words into a structured request: quantity, specifications, delivery city and timeline. You confirm it before anything is published.",
    points: ["AI drafting when switched on, or fill it in yourself", "Only a few short questions about details that change a quote"],
  },
  {
    title: "Match relevant suppliers",
    body: "Your request goes to a small batch of suppliers whose products, delivery area and capacity fit. More are invited if quotes are short.",
    points: ["Suppliers see you only as an anonymous B- code", "Responses depend on suppliers; nothing is guaranteed"],
  },
  {
    title: "Compare quotations",
    body: "Every quote arrives in the same structure, so you compare the complete total, GST, freight, delivery time and validity side by side.",
    points: ["Missing charges mark a total as incomplete, never zero", "Spec mismatches and alternatives are flagged"],
  },
  {
    title: "Connect when you’re ready",
    body: "Request a connection with the supplier you prefer and tick what you’ll share. They approve separately. Only then are those details shown.",
    points: ["Nothing is shared by quoting or shortlisting", "Every consent is recorded"],
  },
];

export const BUYER_USES = [
  ["One product", "Describe it once, by text, voice or photos."],
  ["Buying lists", "Up to 25 products, each matched to the right supplier."],
  ["Raw materials", "Templates ask for the grade, form and stock that change the price."],
  ["Job work", "Only shops with a compatible process and tolerance are invited."],
  ["Confidential drawings", "Shared only with suppliers you approve, with every view logged."],
] as const;

export const SUPPLIER_BLOCKS = [
  {
    title: "Matched requirements, quoted properly",
    body: "Anonymised requirements with quantity, specifications, delivery city and deadline, plus why you matched. Reply with an itemised quote you can revise.",
    points: ["Quote or decline with a reason", "Ask questions through masked messages"],
  },
  {
    title: "A profile that shows what you do",
    body: "Products with photos, MOQ and indicative prices, plus machines, processes and facility photos. Post products, factory videos and wholesale offers to the Discover feed.",
    points: ["Enquiries without a public phone number", "Vendors and traders use the same account"],
  },
  {
    title: "Reputation you can prove",
    body: "GST and other credentials are checked manually by our team. Reviews come only from trades both sides confirmed.",
    points: ["GST is optional", "New businesses aren’t given a low score"],
  },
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

export const FOUNDING_STEPS = [
  ["Leave your details", "Under a minute: your role, name, mobile, e-mail and city."],
  ["We get in touch", "Our team contacts you on WhatsApp or phone."],
  ["Get set up", "We help you set up your account as access opens in batches."],
] as const;

export const PROMISES = [
  ["We never sell your data", "Your details are used only to set up and run your ClearSource account."],
  ["Your contact details stay private", "Nothing is shared until both sides approve, and only the fields each side ticks."],
  ["No paid ranking", "Search order isn’t for sale."],
  ["No invented reviews", "Reputation comes only from confirmed trades."],
  ["You choose whom to connect with", "A quotation never reveals contact details or awards a trade on its own."],
] as const;

export const FAQ_GROUPS: { key: string; label: string; items: { q: string; a: string }[] }[] = [
  {
    key: "buyers",
    label: "Buyers",
    items: [
      { q: "What exactly is ClearSource?", a: "A privacy-first sourcing platform for Indian businesses. You post a requirement once, matching suppliers send structured quotes, you compare them, and you decide if and when to share contact details." },
      { q: "How is it different from a directory?", a: "Directories give you names and phone numbers. ClearSource covers what comes after: a structured request, matched suppliers, comparable quotes, consent-based connection, and reviews from confirmed trades." },
      { q: "What can I source?", a: "Single products, buying lists of up to 25 items, raw materials, and job work such as machining, fabrication, printing or contract manufacturing." },
      { q: "What if no supplier responds?", a: "Suppliers are invited in batches, and more are invited if quotes are short. Responses depend on suppliers, so we can’t guarantee a number of quotes." },
      { q: "Can I share confidential drawings?", a: "Yes, as PDF, CSV or Excel files, only with suppliers you approve, and with a log of every view. CAD formats aren’t accepted yet, so export a PDF." },
      { q: "Does ClearSource handle payments or delivery?", a: "No. Buyers and suppliers agree payment and delivery directly. ClearSource helps you find, compare and check each other before you trade." },
    ],
  },
  {
    key: "suppliers",
    label: "Suppliers & vendors",
    items: [
      { q: "How do I join?", a: "Choose “Supplier” or “Vendor” in the form. Our team will contact you to set up your account and business profile. Vendors and traders use the same business account." },
      { q: "How does matching work?", a: "Each requirement is compared with your categories, products, delivery area, lead time, MOQ and capacity. Only a small first batch of the best fits is invited, not every supplier in the city." },
      { q: "Do I get the buyer’s contact details immediately?", a: "No. You see the requirement and an anonymous buyer summary. Contact details are shared after both of you approve, and only the fields the buyer ticks." },
      { q: "Can I show products, factory photos and wholesale offers?", a: "Yes. Build a catalogue with photos, MOQ and indicative prices, add facility photos and machines, and post products, factory videos and wholesale offers to the Discover feed." },
      { q: "Do I need a GST number?", a: "No, GST is optional. Our team checks credentials manually, and your badge shows what was checked and when. A GST badge isn’t a quality or delivery guarantee." },
      { q: "How does reputation work?", a: "Only trades both sides confirmed can be reviewed, and reviews stay hidden until both sides have reviewed or 30 days pass. Until you have three reviews, you’re shown as “New to ClearSource”, not given a low score." },
    ],
  },
  {
    key: "privacy",
    label: "Privacy & early access",
    items: [
      { q: "Who will see my phone number?", a: "Only the ClearSource team, to set up your access. On the platform, other businesses see an anonymous code and your city until you both agree to connect." },
      { q: "How does mutual-consent connection work?", a: "One side requests a connection and ticks what it will share. The other approves and ticks its own fields. Only then are the ticked details shown, and a private chat opens." },
      { q: "Does ClearSource guarantee a genuine supplier?", a: "No platform can. We show verification statuses, confirmed trade history and trade-linked reviews so you can judge for yourself." },
      { q: "Is ClearSource free?", a: "Yes. There are no sign-up or lead fees during early access. If we introduce paid plans later, we'll tell you well in advance, and nothing is ever charged without your agreement." },
      { q: "What happens after I sign up?", a: "We're opening access in batches, so suppliers and buyers may not be available in every city or category yet. Our team will contact you on WhatsApp or phone to set up your account." },
      { q: "Is ClearSource available in Hindi and Telugu?", a: "Voice input works in English, Hindi and Telugu, and the main app screens can be switched to Hindi or Telugu. Some pages are still in English." },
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
