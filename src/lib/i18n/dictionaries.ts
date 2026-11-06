// Interface strings. English is the source of truth; Hindi and Telugu are
// first drafts that MUST be reviewed by native speakers before launch.
// Missing keys fall back to English. Technical specifications entered by users
// are never translated.

export const LOCALES = ["en", "hi", "te"] as const;
export type Locale = (typeof LOCALES)[number];
export const LOCALE_NAMES: Record<Locale, string> = { en: "English", hi: "हिन्दी", te: "తెలుగు" };
export const SPEECH_LANGS: Record<Locale, string> = { en: "en-IN", hi: "hi-IN", te: "te-IN" };

const en = {
  "nav.dashboard": "Home",
  "nav.post": "Post a requirement",
  "nav.connections": "Connections",
  "nav.profile": "Profile",
  "nav.suppliers": "Suppliers",
  "nav.search": "Search",
  "nav.myRequirements": "My requirements",
  "nav.customerRequirements": "Customer requirements",
  "nav.discover": "Discover",
  "nav.requirements": "Requirements",
  "nav.collections": "Collections",
  "nav.business": "Business",
  "nav.opportunities": "Opportunities",
  "nav.quotes": "Quotations",
  "nav.notifications": "Notifications",
  "nav.signout": "Sign out",
  "shell.anonymous": "anonymous",

  "privacy.buyer": "Your identity and contact details stay hidden from suppliers.",
  "privacy.supplier": "The buyer's identity is protected. You can respond without their contact details.",
  "privacy.what": "What this protects",
  "privacy.whatBody": "Your name, business name, phone, e-mail and exact address are stored separately and are only shared if you and the other party both agree. Messages with phone numbers, e-mails or links are blocked before you connect.",

  "home.ask": "What are you looking for?",
  "home.askHint": "Describe it in one sentence — like you would to a trusted supplier. We'll take care of the rest.",
  "home.examples": "Try an example",
  "home.yourRequirements": "Your requirements",
  "home.nothingYet": "You haven't posted a requirement yet. Start with one sentence above.",

  "composer.placeholder": "e.g. I need 500 white cake boxes with custom printing, delivered in Hyderabad",
  "composer.speak": "Speak",
  "composer.stop": "Stop",
  "composer.photo": "Take photo",
  "composer.upload": "Add images",
  "composer.continue": "Continue",
  "composer.nothingSent": "Nothing is sent to suppliers until you review and publish.",
  "composer.listening": "Listening… speak naturally. You can edit the text afterwards.",
  "composer.voiceLang": "Voice language",
  "composer.voiceUnsupported": "Voice input isn't available in this browser. Chrome, Edge and Safari support it — or simply type.",
  "composer.photoTip": "Photos can reveal who you are. Avoid logos, shop boards, invoices or documents with names. We remove location data from every photo.",
  "composer.step.saving": "Saving your requirement",
  "composer.step.images": "Uploading photos and removing location data",
  "composer.step.understanding": "Understanding your requirement",
  "composer.step.preparing": "Preparing your RFQ",
  "composer.retry": "Try again",

  "review.gotIt": "Got it! We've prepared your requirement.",
  "review.needDetails": "{n} quick details will help suppliers quote accurately.",
  "review.allSet": "Everything important is filled in. Check the details and publish when you're ready.",
  "review.why": "Why we ask",
  "review.moreDetails": "More details (optional)",
  "review.optionalSettings": "Budget, frequency and delivery address (optional)",
  "review.publish": "Publish requirement",
  "review.saveDraft": "Save draft",
  "review.publishConfirmTitle": "Ready to publish?",
  "review.publishConfirmBody": "We'll send your requirement privately to the best-matched suppliers. They'll see the requirement and your approximate location — not your name, business or contact details. After publishing, the requirement can't be edited.",
  "review.publishConfirm": "Yes, publish",
  "review.cancel": "Go back",

  "progress.prepared": "Requirement prepared",
  "progress.published": "Published",
  "progress.invited": "Suppliers invited privately",
  "progress.quotes": "Quotations received",
  "progress.compare": "Compare and choose",
  "progress.connect": "Connected",
  "next.finishDraft": "Finish reviewing and publish",
  "next.wait": "Waiting for quotations — we'll notify you",
  "next.compare": "Compare quotations",
  "next.waitSupplier": "Waiting for the supplier to confirm",
  "next.chat": "Open chat",
  "next.findSuppliers": "Find suppliers",

  "supplier.newOpps": "New opportunities",
  "supplier.needsQuote": "Waiting for your quotation",
  "supplier.connectionRequests": "Connection requests",
  "supplier.submitted": "Submitted quotations",
  "supplier.whyMatched": "Why this matches your business",
  "supplier.viewOpps": "View opportunities",

  "quote.failed": "Your quotation couldn't be submitted. Your information is saved — please review the message below.",
  "quote.example": "Example",

  "common.language": "Language",
} as const;

export type MessageKey = keyof typeof en;
export type Dictionary = Record<MessageKey, string>;

const hi: Partial<Dictionary> = {
  "nav.dashboard": "होम",
  "nav.post": "ज़रूरत पोस्ट करें",
  "nav.connections": "कनेक्शन",
  "nav.profile": "प्रोफ़ाइल",
  "nav.suppliers": "सप्लायर",
  "nav.search": "सर्च",
  "nav.myRequirements": "मेरी ज़रूरतें",
  "nav.customerRequirements": "ग्राहक ज़रूरतें",
  "nav.discover": "खोजें",
  "nav.requirements": "ज़रूरतें",
  "nav.collections": "संग्रह",
  "nav.business": "व्यवसाय",
  "nav.opportunities": "अवसर",
  "nav.quotes": "कोटेशन",
  "nav.notifications": "सूचनाएँ",
  "nav.signout": "साइन आउट",
  "shell.anonymous": "गुमनाम",
  "privacy.buyer": "आपकी पहचान और संपर्क विवरण सप्लायर्स से छिपे रहते हैं।",
  "privacy.supplier": "खरीदार की पहचान सुरक्षित है। आप उनके संपर्क विवरण के बिना जवाब दे सकते हैं।",
  "privacy.what": "यह किसे सुरक्षित रखता है",
  "home.ask": "आपको क्या चाहिए?",
  "home.askHint": "एक वाक्य में बताइए — जैसे किसी भरोसेमंद सप्लायर को बताते हैं। बाक़ी हम संभाल लेंगे।",
  "home.examples": "उदाहरण आज़माएँ",
  "home.yourRequirements": "आपकी ज़रूरतें",
  "composer.speak": "बोलें",
  "composer.stop": "रोकें",
  "composer.photo": "फ़ोटो लें",
  "composer.upload": "इमेज जोड़ें",
  "composer.continue": "आगे बढ़ें",
  "composer.nothingSent": "जब तक आप जाँचकर पब्लिश नहीं करते, सप्लायर्स को कुछ नहीं भेजा जाता।",
  "composer.listening": "सुन रहे हैं… स्वाभाविक रूप से बोलिए। बाद में आप टेक्स्ट बदल सकते हैं।",
  "composer.voiceLang": "आवाज़ की भाषा",
  "composer.step.saving": "आपकी ज़रूरत सेव हो रही है",
  "composer.step.images": "फ़ोटो अपलोड हो रही हैं और लोकेशन डेटा हटाया जा रहा है",
  "composer.step.understanding": "आपकी ज़रूरत समझी जा रही है",
  "composer.step.preparing": "आपका RFQ तैयार हो रहा है",
  "review.gotIt": "समझ गए! आपकी ज़रूरत तैयार है।",
  "review.needDetails": "{n} छोटी जानकारियाँ सप्लायर्स को सही कोट देने में मदद करेंगी।",
  "review.publish": "पब्लिश करें",
  "review.saveDraft": "ड्राफ़्ट सेव करें",
  "review.publishConfirmTitle": "पब्लिश करने के लिए तैयार?",
  "review.publishConfirm": "हाँ, पब्लिश करें",
  "review.cancel": "वापस जाएँ",
  "next.compare": "कोटेशन की तुलना करें",
  "supplier.newOpps": "नए अवसर",
  "supplier.viewOpps": "अवसर देखें",
  "common.language": "भाषा",
};

const te: Partial<Dictionary> = {
  "nav.dashboard": "హోమ్",
  "nav.post": "అవసరాన్ని పోస్ట్ చేయండి",
  "nav.connections": "కనెక్షన్లు",
  "nav.profile": "ప్రొఫైల్",
  "nav.suppliers": "సరఫరాదారులు",
  "nav.search": "వెతకండి",
  "nav.myRequirements": "నా అవసరాలు",
  "nav.customerRequirements": "కస్టమర్ అవసరాలు",
  "nav.discover": "కనుగొనండి",
  "nav.requirements": "అవసరాలు",
  "nav.collections": "సేకరణలు",
  "nav.business": "వ్యాపారం",
  "nav.opportunities": "అవకాశాలు",
  "nav.quotes": "కొటేషన్లు",
  "nav.notifications": "నోటిఫికేషన్లు",
  "nav.signout": "సైన్ అవుట్",
  "shell.anonymous": "అనామక",
  "privacy.buyer": "మీ గుర్తింపు మరియు సంప్రదింపు వివరాలు సప్లయర్లకు కనిపించవు.",
  "privacy.supplier": "కొనుగోలుదారు గుర్తింపు రక్షించబడింది. వారి సంప్రదింపు వివరాలు లేకుండానే మీరు స్పందించవచ్చు.",
  "home.ask": "మీకు ఏమి కావాలి?",
  "home.askHint": "ఒక వాక్యంలో చెప్పండి — నమ్మకమైన సప్లయర్‌కు చెప్పినట్లుగా. మిగతాది మేము చూసుకుంటాం.",
  "home.examples": "ఉదాహరణ ప్రయత్నించండి",
  "home.yourRequirements": "మీ అవసరాలు",
  "composer.speak": "మాట్లాడండి",
  "composer.stop": "ఆపండి",
  "composer.photo": "ఫోటో తీయండి",
  "composer.upload": "చిత్రాలు జోడించండి",
  "composer.continue": "కొనసాగించండి",
  "composer.voiceLang": "వాయిస్ భాష",
  "composer.step.understanding": "మీ అవసరాన్ని అర్థం చేసుకుంటున్నాం",
  "composer.step.preparing": "మీ RFQ సిద్ధం చేస్తున్నాం",
  "review.gotIt": "అర్థమైంది! మీ అవసరం సిద్ధంగా ఉంది.",
  "review.publish": "పబ్లిష్ చేయండి",
  "review.saveDraft": "డ్రాఫ్ట్ సేవ్ చేయండి",
  "review.publishConfirm": "అవును, పబ్లిష్ చేయండి",
  "review.cancel": "వెనక్కి",
  "next.compare": "కొటేషన్లను పోల్చండి",
  "supplier.newOpps": "కొత్త అవకాశాలు",
  "supplier.viewOpps": "అవకాశాలు చూడండి",
  "common.language": "భాష",
};

const ALL: Record<Locale, Partial<Dictionary>> = { en, hi, te };

export function getDictionary(locale: Locale): Dictionary {
  return { ...en, ...ALL[locale] } as Dictionary;
}

export function translate(dict: Dictionary, key: MessageKey, vars?: Record<string, string | number>): string {
  let s = dict[key] ?? en[key];
  if (vars) for (const [k, v] of Object.entries(vars)) s = s.replaceAll(`{${k}}`, String(v));
  return s;
}

export function isLocale(v: unknown): v is Locale {
  return typeof v === "string" && (LOCALES as readonly string[]).includes(v);
}
