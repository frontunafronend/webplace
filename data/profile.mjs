// Single source of truth for every fact and number on webplace.co.il.
// Source: the detailed October CV (old Amir-Cabili-CV-2026.pdf, in git history) plus the full-stack CV that is now the download.
// Do not add facts that are in neither CV.
//
// Text fields are { en, he }. In Hebrew strings, wrap left-to-right runs that
// contain arrows or mixed symbols in [[...]] so they render in the right order.
// Numbers like "500+" and ranges like "8–12" are isolated automatically.

/** @typedef {{ en: string, he: string }} Text */
/** @typedef {{ value: number, display: string }} Point */
/**
 * @typedef {Object} ImpactRow
 * @property {Text} label
 * @property {Text} unit        axis/unit description for the row
 * @property {Text} where       company the result comes from
 * @property {Point} before
 * @property {Point} after
 * @property {number} max       scale maximum for this row
 * @property {"higher"|"lower"} better
 */
/**
 * @typedef {Object} Role
 * @property {string} id
 * @property {Text} company
 * @property {Text} title
 * @property {Text} context
 * @property {string} start     ISO month, e.g. "2024-04"
 * @property {string|null} end  ISO month, or null for present
 * @property {Text} dates
 * @property {string} [url]
 * @property {Text[]} bullets
 */

const t = (en, he) => ({ en, he });

export const profile = {
  identity: {
    name: t("Amir Cabili", "אמיר קבילי"),
    headline: t(
      "AI Architect\u00a0\u00b7 Senior Front-End & Full-Stack Developer",
      "ארכיטקט AI · מפתח פרונט-אנד ו-Full-Stack בכיר"
    ),
    /** One line under the headline: architect who also builds. */
    tagline: t(
      "Designs AI-native products and builds them end to end, from architecture to production.",
      "מתכנן מוצרי AI-Native ובונה אותם מקצה לקצה, מהארכיטקטורה ועד הייצור."
    ),
    /** Small note shown after the headline in the hero (not in the CV header line). */
    headlineNote: t("Angular · React · Node.js · PostgreSQL", "[[Angular · React · Node.js · PostgreSQL]]"),
    location: t("Tel Aviv, Israel", "תל אביב, ישראל"),
    phone: "+972-54-690-2616",
    phoneHref: "tel:+972546902616",
    email: "amircabili@gmail.com",
    links: {
      linkedin: { url: "https://www.linkedin.com/in/amir-cabili-9275291b/", label: "linkedin.com/in/amir-cabili-9275291b" },
      github: { url: "https://github.com/amircabili", label: "github.com/amircabili" },
      frontuna: { url: "https://frontuna.com/", label: "frontuna.com" },
    },
    languages: t("Hebrew (native), English (full professional)", "עברית (שפת אם), אנגלית (רמה מקצועית מלאה)"),
    citizenship: t("EU citizenship (Poland)", "אזרחות אירופית (פולין)"),
    cvFile: "Amir-Cabili-AI-Architect-CV-2026.pdf",
    siteUrl: "https://www.webplace.co.il/",
  },

  summary: t(
    "Senior front-end and full-stack developer with 9+ years of production Angular, from AngularJS to Angular 22, across cybersecurity, fintech and banking (HUB Security, eToro, Discount Bank). Full-stack with Node.js, Express, REST APIs, PostgreSQL and MongoDB. Guided a 4-engineer team and shipped LLM-powered workflows that cut new-screen delivery time by ~30%. Founder of Frontuna.com, an AI-native UI generator for 4 frameworks that I architected and built solo end to end (multi-step LLM pipeline with structured output validation, Angular front end, Node.js/Express API, PostgreSQL), with 500+ users and 5,000+ generations.",
    "מפתח פרונט-אנד ו-Full-Stack בכיר עם 9+ שנות Angular בייצור, מ-AngularJS ועד Angular 22, בתחומי סייבר, פינטק ובנקאות (HUB Security, eToro, בנק דיסקונט). ‏Full-Stack עם Node.js, ‏Express, ‏REST APIs, ‏PostgreSQL ו-MongoDB. הנחיתי צוות של 4 מהנדסים ומסרתי תהליכי עבודה מבוססי LLM שקיצרו את זמן המסירה של מסך חדש בכ-30%. מייסד Frontuna.com, מחולל ממשקים AI-Native ל-4 פריימוורקים שתכננתי ובניתי לבד מקצה לקצה (צינור LLM רב-שלבי עם ולידציה של פלט מובנה, פרונט-אנד ב-Angular, ‏API ב-Node.js/Express ו-PostgreSQL), עם 500+ משתמשים ו-5,000+ יצירות."
  ),

  /** Hero stack line: front-end core first, then the full-stack side. All from the CV skills list. */
  heroStack: {
    front: ["Angular", "TypeScript", "RxJS", "React", "Next.js"],
    back: ["Node.js", "Express", "REST APIs", "PostgreSQL", "MongoDB", "Google Cloud Run"],
  },

  /** Datasheet "Applications" list. Each line restates CV facts; no new claims. */
  applications: [
    t("Enterprise Angular platforms in cybersecurity and banking", "פלטפורמות Angular ארגוניות בסייבר ובבנקאות"),
    t("AI-integrated B2B products: copilots, LLM workflows, output validation", "מוצרי B2B עם AI משולב: קופיילוטים, תהליכי LLM, ולידציה של פלט"),
    t("High-traffic fintech and marketing web in 20+ languages", "ווב עתיר תנועה לפינטק ולשיווק ב-20+ שפות"),
    t("SaaS end to end: front end, API, database, billing", "SaaS מקצה לקצה: פרונט-אנד, ‏API, מסד נתונים, חיוב"),
    t("Incremental migrations from AngularJS to modern Angular", "הגירות הדרגתיות מ-AngularJS ל-Angular מודרני"),
    t("Hebrew/English products, including right-to-left layouts", "מוצרים בעברית ובאנגלית, כולל פריסה מימין לשמאל"),
  ],

  /** AI functional block diagram. Every block restates the AI paragraphs below. */
  aiDiagram: {
    ui: { name: t("Product UI", "ממשק המוצר"), role: t("Loading, streaming, timeout, retry, human review", "טעינה, סטרימינג, פסק זמן, ניסיון חוזר, ביקורת אנושית") },
    boundary: { name: t("Secure service boundary", "גבול שירות מאובטח"), role: t("Authentication, rate limits, prompt versioning, response contracts", "אימות, מגבלות קצב, ניהול גרסאות פרומפטים, חוזי תגובה") },
    model: { name: t("LLM · OpenAI API", "מודל LLM ·‏ OpenAI API"), role: t("Non-deterministic: can be slow, unavailable or unusable", "לא דטרמיניסטי: עלול להיות איטי, לא זמין או לא שמיש") },
    validate: { name: t("Output validation", "ולידציה של הפלט"), role: t("Model output treated as untrusted input", "פלט המודל מטופל כקלט לא מהימן") },
    fallback: { name: t("Fallback · non-AI path", "נתיב גיבוי ונתיב בלי AI"), role: t("The product stays usable when the model fails", "המוצר נשאר שמיש כשהמודל נכשל") },
  },

  /** Headline KPI cards */
  kpis: [
    { value: "9+", unit: t("yrs", "שנים"), label: t("Production Angular (AngularJS 1.5 → Angular 22)", "Angular בייצור ([[AngularJS 1.5 → Angular 22]])") },
    { value: "30M+", unit: t("", ""), label: t("Users on the eToro platform I built for", "משתמשים בפלטפורמת eToro שעבורה פיתחתי") },
    { value: "60+", unit: t("", ""), label: t("Landing pages shipped in 20+ languages", "דפי נחיתה שנמסרו ב-20+ שפות") },
    { value: "~30%", unit: t("", ""), label: t("Faster new-screen delivery with AI workflows", "מסירה מהירה יותר של מסך חדש עם תהליכי AI") },
    { value: "70%", unit: t("", ""), label: t("Front-end test coverage (from ~20%)", "כיסוי בדיקות פרונט-אנד (מכ-20%)") },
    { value: "500+", unit: t("", ""), label: t("Frontuna users · 5,000+ generations", "משתמשי Frontuna · 5,000+ יצירות") },
  ],

  /** Chart 1: before → after. Each row has its own scale. */
  impact: /** @type {ImpactRow[]} */ ([
    {
      label: t("Lighthouse performance", "ביצועי Lighthouse"),
      unit: t("score, 0–100", "ציון, 0–100"),
      where: t("eToro", "eToro"),
      before: { value: 60, display: "~60" },
      after: { value: 90, display: "90+" },
      max: 100,
      better: "higher",
    },
    {
      label: t("Front-end test coverage", "כיסוי בדיקות פרונט-אנד"),
      unit: t("% of code", "% מהקוד"),
      where: t("HUB Security", "HUB Security"),
      before: { value: 20, display: "~20%" },
      after: { value: 70, display: "70%" },
      max: 100,
      better: "higher",
    },
    {
      label: t("Campaign page turnaround", "זמן הקמת דף קמפיין"),
      unit: t("days", "ימים"),
      where: t("eToro", "eToro"),
      before: { value: 5, display: t("~5 days", "כ-5 ימים") },
      after: { value: 1, display: t("1 day", "יום אחד") },
      max: 5,
      better: "lower",
    },
    {
      label: t("New-screen delivery time", "זמן מסירה של מסך חדש"),
      unit: t("index, before = 100%", "מדד, לפני = 100%"),
      where: t("HUB Security", "HUB Security"),
      before: { value: 100, display: "100%" },
      after: { value: 70, display: t("~70% (−30%)", "כ-70% (‎−30%)") },
      max: 100,
      better: "lower",
    },
    {
      label: t("Initial bundle size", "גודל החבילה הראשונית"),
      unit: t("index, before = 100%", "מדד, לפני = 100%"),
      where: t("HUB Security", "HUB Security"),
      before: { value: 100, display: "100%" },
      after: { value: 75, display: t("~75% (−25%)", "כ-75% (‎−25%)") },
      max: 100,
      better: "lower",
    },
  ]),

  /** Chart 2: Angular versions shipped, oldest first */
  angularJourney: [
    { roleId: "aman", version: "AngularJS 1.5", company: t("Aman · Discount Bank", "Aman · בנק דיסקונט") },
    { roleId: "aman", version: "Angular 8", company: t("Aman · Discount Bank", "Aman · בנק דיסקונט") },
    { roleId: "aman", version: "Angular 12", company: t("Aman · Discount Bank", "Aman · בנק דיסקונט") },
    { roleId: "etoro", version: "Angular 14", company: t("eToro", "eToro") },
    { roleId: "hub", version: "Angular 20", company: t("HUB Security", "HUB Security") },
    { roleId: "hub", version: "Angular 22", company: t("HUB Security", "HUB Security") },
  ],

  /** Chart 2b: React, Next.js & Vue. Only CV-backed milestones, no year counts. */
  reactJourney: [
    {
      tech: "React · Node.js",
      where: t("MERN certification, Yaniv Arad College", "הסמכת MERN, מכללת יניב ארד"),
      when: "2023",
      note: t("Certified Full-Stack Developer: MongoDB, Express, React, Node.js", "מפתח Full-Stack מוסמך: MongoDB, Express, React, Node.js"),
    },
    {
      tech: "React · Vue",
      where: t("Frontuna", "Frontuna"),
      when: "2025",
      note: t("My SaaS generates production components in React and Vue, alongside Angular and Svelte", "ה-SaaS שלי מייצר קומפוננטות לייצור ב-React וב-Vue, לצד Angular ו-Svelte"),
    },
    {
      tech: "Next.js 14",
      where: t("MammyZone", "MammyZone"),
      when: "2026",
      note: t("Full homepage and App Router scaffold with TypeScript, Tailwind and i18n", "דף בית מלא ושלד App Router עם TypeScript, ‏Tailwind ו-i18n"),
    },
  ],

  /** Chart 3: years per domain, computed from role dates at build time */
  domains: [
    { label: t("Banking", "בנקאות"), detail: t("Aman Group · Discount Bank", "Aman Group · בנק דיסקונט"), roleId: "aman" },
    { label: t("Fintech", "פינטק"), detail: t("eToro", "eToro"), roleId: "etoro" },
    { label: t("Cybersecurity", "סייבר"), detail: t("HUB Security", "HUB Security"), roleId: "hub" },
    { label: t("AI SaaS", "AI SaaS"), detail: t("Frontuna", "Frontuna"), since: t("since 2025", "מאז 2025"), roleId: "frontuna", sinceOnly: true },
  ],

  experience: /** @type {Role[]} */ ([
    {
      id: "frontuna",
      company: t("Frontuna.com", "Frontuna.com"),
      title: t("Founder & Full-Stack Engineer", "מייסד ומהנדס Full-Stack"),
      context: t("AI-native UI-component & landing-page generator · independent product, freemium SaaS", "מחולל קומפוננטות ודפי נחיתה AI-Native · מוצר עצמאי, SaaS בשיטת freemium"),
      start: "2025-01",
      end: null,
      dates: t("2025 – Present", "2025 – היום"),
      url: "https://frontuna.com/",
      bullets: [
        t(
          "Built and run a SaaS that turns plain-English prompts into production components for 4 frameworks (React, Angular, Vue, Svelte) — 500+ registered users and 5,000+ generated components.",
          "בניתי ומפעיל SaaS שהופך הנחיות בשפה פשוטה לקומפוננטות מוכנות לייצור ב-4 פריימוורקים ‏(React, Angular, Vue, Svelte) — 500+ משתמשים רשומים ו-5,000+ קומפוננטות שנוצרו."
        ),
        t(
          "Architected the AI generation engine: a multi-step prompt pipeline with structured output validation, framework-specific post-processing and reliability controls for AI-generated code, plus live sandboxed preview and per-user design memory, raising compile-ready first output to ~90%.",
          "תכננתי את מנוע היצירה מבוסס ה-AI: צינור פרומפטים רב-שלבי עם ולידציה של פלט מובנה, עיבוד-המשך ייעודי לכל פריימוורק ובקרות אמינות לקוד שנוצר ב-AI, לצד תצוגה מקדימה חיה בסביבה מבודדת וזיכרון עיצוב לכל משתמש, והעליתי את שיעור הפלט הראשון שמתקמפל לכ-90%."
        ),
        t(
          "Kept every model call server-side, behind JWT authentication and per-user usage limits tied to the Paddle billing plans, so the AI layer stays secure and its cost stays predictable.",
          "כל קריאה למודל רצה בצד השרת, מאחורי אימות JWT ומגבלות שימוש לכל משתמש שמחוברות לתוכניות החיוב ב-Paddle, כך ששכבת ה-AI נשארת מאובטחת והעלות שלה צפויה."
        ),
        t(
          "Architected the full stack solo across 6 managed services — Angular on Vercel, Node/Express/TypeScript on Google Cloud Run, Prisma + Neon PostgreSQL, Paddle billing, Resend, Vercel Blob — at 99.5%+ uptime.",
          "תכננתי לבד את כל הסטאק על פני 6 שירותים מנוהלים — [[Angular on Vercel, Node/Express/TypeScript on Google Cloud Run, Prisma + Neon PostgreSQL]], חיוב ב-Paddle, ‏Resend, ‏Vercel Blob — בזמינות של 99.5%+."
        ),
        t(
          "Shipped an automated onboarding email sequence; repriced plans (10-generation free tier, annual billing by default) to lift free-to-paid conversion.",
          "השקתי רצף מיילי קליטה אוטומטי, ותמחרתי מחדש את התוכניות (שכבה חינמית של 10 יצירות, חיוב שנתי כברירת מחדל) כדי להעלות את ההמרה ממשתמש חינמי למשלם."
        ),
        t(
          "Ran go-to-market across 4 channels (Product Hunt, Reddit, Reddit Ads, X) with end-to-end affiliate tracking, using an agentic workflow (Claude Code subagents, hooks, MCP) to ship 100+ releases as a single engineer.",
          "הובלתי יציאה לשוק ב-4 ערוצים ‏(Product Hunt, Reddit, Reddit Ads, X) עם מעקב שותפים מקצה לקצה, ובעזרת תהליך עבודה אייג׳נטי ‏([[Claude Code subagents, hooks, MCP]]) מסרתי 100+ גרסאות כמהנדס יחיד."
        ),
      ],
    },
    {
      id: "hub",
      company: t("HUB Cyber Security (Hub Security)", "HUB Cyber Security ‏(Hub Security)"),
      title: t("Senior Front-End Developer · AI Integration", "מפתח פרונט-אנד בכיר · אינטגרציית AI"),
      context: t("Cybersecurity, B2B enterprise · AI-enabled analyst workflows · Tel Aviv", "סייבר, B2B ארגוני · תהליכי אנליסטים מבוססי AI · תל אביב"),
      start: "2024-04",
      end: "2026-08",
      dates: t("Apr 2024 – Aug 2026", "אפריל 2024 – אוגוסט 2026"),
      url: "https://hubsecurity.com/",
      bullets: [
        t(
          "Led front-end and AI-integration architecture for 3 B2B security web applications (Angular 20 → 22, TypeScript, Signals, standalone components), guiding a team of 4 engineers through bi-weekly releases.",
          "הובלתי את ארכיטקטורת הפרונט-אנד ואינטגרציית ה-AI של 3 יישומי ווב לאבטחת מידע ב-B2B ‏([[Angular 20 → 22, TypeScript, Signals, standalone components]]), והנחיתי צוות של 4 מהנדסים בשחרורים דו-שבועיים."
        ),
        t(
          "Designed and shipped a reusable AI-integration layer on the OpenAI API, served through secure back-end services — streaming, prompt versioning, explicit response contracts, fallbacks and output validation — embedded in all 3 applications, automating analyst workflows and cutting manual review time by ~40%.",
          "תכננתי ומסרתי שכבת אינטגרציית AI לשימוש חוזר מעל OpenAI API, שמוגשת דרך שירותי בק-אנד מאובטחים — סטרימינג, ניהול גרסאות פרומפטים, חוזי תגובה מפורשים, נתיבי גיבוי ובדיקת פלט — ששולבה בכל 3 היישומים, ביצעה אוטומציה לתהליכי עבודה של אנליסטים וקיצרה את זמן הבדיקה הידנית בכ-40%."
        ),
        t(
          "Rolled out AI-assisted development (Cursor, Claude Code, shared prompt systems) across the team, reducing average delivery of a new screen by ~30% across 20+ features.",
          "הטמעתי פיתוח בסיוע AI ‏(Cursor, Claude Code, מערכות פרומפטים משותפות) בכל הצוות, וקיצרתי את זמן המסירה הממוצע של מסך חדש בכ-30% על פני 20+ פיצ׳רים."
        ),
        t(
          "Migrated 15+ modules to standalone components and Signals with OnPush change detection, shrinking the initial bundle by ~25% and improving page load by ~35%.",
          "העברתי 15+ מודולים לקומפוננטות standalone ול-Signals עם OnPush, הקטנתי את החבילה הראשונית בכ-25% ושיפרתי את זמן טעינת העמוד בכ-35%."
        ),
        t(
          "Introduced unit and E2E quality gates in CI, raising front-end test coverage from ~20% to 70% and reducing production UI defects by ~30%.",
          "הכנסתי שערי איכות של בדיקות יחידה ו-E2E ל-CI, העליתי את כיסוי הבדיקות בפרונט-אנד מכ-20% ל-70% והפחתתי תקלות ממשק בייצור בכ-30%."
        ),
        t(
          "Mentored 3 developers through 30+ code reviews a month and owned front-end architecture decisions (state management, shared component library, LLM integration pattern), partnering with product, design, back-end and security teams on every release.",
          "הייתי מנטור ל-3 מפתחים דרך 30+ סקירות קוד בחודש, ואחראי על החלטות ארכיטקטורת הפרונט-אנד (ניהול מצב, ספריית קומפוננטות משותפת, תבנית אינטגרציית LLM), בשיתוף צוותי מוצר, עיצוב, בק-אנד ואבטחה בכל שחרור."
        ),
      ],
    },
    {
      id: "etoro",
      company: t("eToro", "eToro"),
      title: t("Senior Front-End Developer — Marketing Technology", "מפתח פרונט-אנד בכיר — Marketing Technology"),
      context: t("Global multi-asset trading platform, 30M+ registered users · Tel Aviv", "פלטפורמת מסחר גלובלית במגוון נכסים, 30M+ משתמשים רשומים · תל אביב"),
      start: "2022-03",
      end: "2024-03",
      dates: t("Mar 2022 – Mar 2024", "מרץ 2022 – מרץ 2024"),
      url: "https://www.etoro.com/",
      bullets: [
        t(
          "Built and optimized 60+ high-traffic landing pages (Angular 14, TypeScript, SCSS) in 20+ languages, raising Lighthouse performance scores from ~60 to 90+ and lifting sign-up conversion by ~15%.",
          "בניתי ושיפרתי 60+ דפי נחיתה עתירי תנועה ‏(Angular 14, TypeScript, SCSS) ב-20+ שפות, העליתי את ציוני הביצועים ב-Lighthouse מכ-60 ל-90+ והגדלתי את ההמרה להרשמה בכ-15%."
        ),
        t(
          "Created a reusable landing-page and email-template component kit adopted by 10+ regional marketing teams, cutting campaign page turnaround from ~5 days to 1 day.",
          "יצרתי ערכת קומפוננטות לשימוש חוזר לדפי נחיתה ולתבניות מייל, שאומצה על ידי 10+ צוותי שיווק אזוריים וקיצרה את זמן הקמת דף קמפיין מכ-5 ימים ליום אחד."
        ),
        t(
          "Improved responsiveness and cross-browser support across the company's mobile web platforms, reducing browser-specific bugs by ~40%.",
          "שיפרתי את הרספונסיביות והתמיכה בדפדפנים שונים בפלטפורמות הווב לנייד של החברה, והפחתתי באגים ספציפיים לדפדפן בכ-40%."
        ),
        t(
          "From 2023, brought AI-assisted development (GitHub Copilot, ChatGPT) into landing-page builds and 20+-language localization, speeding up delivery while keeping generated code under normal code review.",
          "מ-2023 שילבתי פיתוח בסיוע AI ‏(GitHub Copilot, ChatGPT) בבניית דפי הנחיתה ובלוקליזציה ל-20+ שפות, וזירזתי את המסירה, כשהקוד שנוצר עובר סקירת קוד רגילה."
        ),
      ],
    },
    {
      id: "aman",
      company: t("Aman Group", "Aman Group"),
      title: t("Senior Web Client Developer", "מפתח צד-לקוח בכיר"),
      context: t("IT services for Israeli banks, incl. Discount Bank · Tel Aviv", "שירותי IT לבנקים בישראל, כולל בנק דיסקונט · תל אביב"),
      start: "2017-07",
      end: "2022-03",
      dates: t("Jul 2017 – Mar 2022", "יולי 2017 – מרץ 2022"),
      url: "https://www.aman.co.il/",
      bullets: [
        t(
          "Developed Discount Bank's customer-facing web application, used by hundreds of thousands of customers, across 10+ major releases on AngularJS 1.5 → Angular 8 → Angular 12 and TypeScript.",
          "פיתחתי את יישום הווב של בנק דיסקונט ללקוחות, המשמש מאות אלפי לקוחות, לאורך 10+ שחרורים מרכזיים על [[AngularJS 1.5 → Angular 8 → Angular 12]] ו-TypeScript."
        ),
        t(
          "Led the AngularJS → Angular migration of 40+ screens with zero critical production incidents, reducing load time by ~30%.",
          "הובלתי את ההגירה [[AngularJS → Angular]] של 40+ מסכים ללא אף תקלה קריטית בייצור, וקיצרתי את זמן הטעינה בכ-30%."
        ),
        t(
          "Led front-end design and pre-planning of 5 greenfield enterprise web apps, delivering MVPs in 8–12 weeks.",
          "הובלתי את תכנון הפרונט-אנד והתכנון המקדים של 5 יישומי ווב ארגוניים חדשים, ומסרתי גרסאות MVP תוך 8–12 שבועות."
        ),
      ],
    },
    {
      id: "matrix",
      company: t("Matrix Digital (Matrix Israel)", "Matrix Digital ‏(Matrix Israel)"),
      title: t("Front-End & Full-Stack Developer", "מפתח פרונט-אנד ו-Full-Stack"),
      context: t("IT services · Tel Aviv", "שירותי IT · תל אביב"),
      start: "2016-08",
      end: "2017-07",
      dates: t("Aug 2016 – Jul 2017", "אוגוסט 2016 – יולי 2017"),
      url: "https://www.matrix.co.il/",
      bullets: [
        t(
          "Front-end and full-stack development on the El Al and Pikud HaOref (Home Front Command) websites.",
          "פיתוח פרונט-אנד ו-Full-Stack באתרים של אל על ופיקוד העורף."
        ),
        t(
          "Delivered 10+ client web projects (HTML/SCSS, JavaScript, Bootstrap, .NET/C# back ends) for enterprise clients.",
          "מסרתי 10+ פרויקטי ווב ללקוחות ארגוניים ‏([[HTML/SCSS, JavaScript, Bootstrap, .NET/C#]] בצד השרת)."
        ),
      ],
    },
  ]),

  earlierRoles: t(
    "Front-End Developer, Ness SES · Web Client Designer/Programmer, Kenes International · Web Developer, Zarmon Goldman DDB",
    "מפתח פרונט-אנד, Ness SES · מעצב ומתכנת צד-לקוח, Kenes International · מפתח ווב, Zarmon Goldman DDB"
  ),

  /** The one AI section: user-approved copy (Sep 25), aligned with the CV title. */
  ai: {
    paragraphs: [
      t(
        "At HUB Security I designed AI capabilities as part of the product architecture rather than treating the model as a standalone feature. I integrated OpenAI APIs through secure backend services and designed the surrounding system — prompt workflows, structured model interactions, copilots, AI-assisted UI generation, automation, validation, observability, and resilient user experiences.",
        "ב-HUB Security עיצבתי יכולות AI כחלק מארכיטקטורת המוצר ולא כמודל שעומד בפני עצמו. שילבתי ממשקי OpenAI דרך שירותי בק-אנד מאובטחים, ועיצבתי את המערכת סביבם — תהליכי פרומפטים, אינטראקציות מובנות עם המודל, קופיילוטים, יצירת ממשק בסיוע AI, אוטומציה, ולידציה, נצפות, וחוויות משתמש עמידות."
      ),
      t(
        "The architecture assumes that AI is non-deterministic and can be slow, unavailable, or return an unusable result. Model calls therefore sit behind controlled service boundaries with authentication, rate limits, validation, error handling, and explicit response contracts. The UI is designed around those realities, with loading, timeout, retry, review, fallback, and non-AI paths where the product requires them.",
        "הארכיטקטורה מניחה ש-AI אינו דטרמיניסטי, ושהוא יכול להיות איטי, לא זמין, או להחזיר תוצאה שאי אפשר להשתמש בה. לכן קריאות למודל יושבות מאחורי גבולות שירות מבוקרים, עם אימות, מגבלות קצב, ולידציה, טיפול בשגיאות, וחוזי תגובה מפורשים. הממשק מתוכנן סביב המציאות הזו: טעינה, פסק זמן, ניסיון חוזר, ביקורת, נתיב גיבוי, ונתיבים בלי AI כשהמוצר דורש זאת."
      ),
      t(
        "At Frontuna I own the same architecture end to end, as a product: a multi-step prompt pipeline, structured output validation, reliability controls for generated code, sandboxed preview, and authenticated, usage-limited model access tied to billing.",
        "ב-Frontuna אני אחראי על אותה ארכיטקטורה מקצה לקצה, כמוצר: צינור פרומפטים רב-שלבי, ולידציה של פלט מובנה, בקרות אמינות לקוד שנוצר, תצוגה מקדימה בסביבה מבודדת, וגישה למודל עם אימות ומגבלות שימוש שמחוברות לחיוב."
      ),
      t(
        "My focus is not simply connecting an LLM to an interface. It is designing AI-enabled systems that remain secure, maintainable, observable, and usable in production.",
        "המיקוד שלי אינו רק חיבור LLM לממשק. זה עיצוב מערכות מונעות AI שנשארות מאובטחות, ניתנות לתחזוקה, נצפות, ושמישות בייצור."
      ),
    ],
    points: [
      { title: t("Secure AI service architecture", "ארכיטקטורת שירות AI מאובטחת"), text: t("OpenAI APIs behind authenticated server-side boundaries; credentials and privileged operations never exposed to the browser.", "ממשקי OpenAI מאחורי גבולות שרת מאומתים; אישורים ופעולות מועדפות לעולם לא חשופים בדפדפן.") },
      { title: t("Prompt systems & orchestration", "מערכות פרומפטים ותזמור"), text: t("Structured prompts, reusable workflows, response contracts, validation, and application logic around model interactions.", "פרומפטים מובנים, תהליכים לשימוש חוזר, חוזי תגובה, ולידציה, ולוגיקת יישום סביב אינטראקציות עם המודל.") },
      { title: t("AI product & UI architecture", "ארכיטקטורת מוצר וממשק AI"), text: t("Copilots, AI-assisted UI generation, automation, human review, and clear interaction patterns for probabilistic output.", "קופיילוטים, יצירת ממשק בסיוע AI, אוטומציה, ביקורת אנושית, ודפוסי אינטראקציה ברורים לפלט הסתברותי.") },
      { title: t("Resilience & graceful degradation", "עמידות והתדרדרות מבוקרת"), text: t("Loading, streaming/waiting states, retries, timeouts, invalid or empty responses, service failures, and usable paths when the model is unavailable.", "טעינה, מצבי המתנה/סטרימינג, ניסיונות חוזרים, פסקי זמן, תגובות ריקות או לא תקפות, כשלי שירות, ונתיבים שמישים כשהמודל אינו זמין.") },
      { title: t("Security & trust boundaries", "גבולות אבטחה ואמון"), text: t("Model output treated as untrusted input, with controlled data flow, output handling, tenant-data protection, and prompt-injection awareness.", "פלט המודל מטופל כקלט לא מהימן, עם זרימת נתונים מבוקרת, טיפול בפלט, הגנה על נתוני דייר, ומודעות להזרקת פרומפטים.") },
      { title: t("Observability & operational control", "נצפות ובקרה תפעולית"), text: t("Model interactions designed so failures, latency, and unexpected responses can be understood and improved rather than becoming opaque production behavior.", "אינטראקציות עם המודל מתוכננות כך שכשלים, השהיה ותגובות לא צפויות אפשר להבין ולשפר, במקום שיהפכו להתנהגות ייצור אטומה.") },
      { title: t("AI-assisted engineering", "הנדסה בסיוע AI"), text: t("AI-supported development and UI generation integrated into the engineering workflow, with generated output reviewed, tested, and held to the same quality standards as manually written code.", "פיתוח ויצירת ממשק בסיוע AI משולבים בתהליך ההנדסי, והפלט שנוצר נבדק, נבחן, ועומד באותם תקני איכות כמו קוד שנכתב ידנית.") },
    ],
  },

  /** "By the numbers" panels per employer. Every value is from the CV bullets. */
  companyNumbers: [
    {
      id: "hub",
      h: t("HUB Cyber Security by the numbers", "HUB Cyber Security במספרים"),
      lede: t("Senior Front-End Developer · AI Integration · Apr 2024 – Aug 2026", "מפתח פרונט-אנד בכיר · אינטגרציית AI · אפריל 2024 – אוגוסט 2026"),
      tiles: [
        { value: "3", label: t("B2B security web applications I led front-end architecture for", "יישומי ווב לאבטחת מידע ב-B2B שהובלתי בהם את ארכיטקטורת הפרונט-אנד") },
        { value: "~40%", label: t("less manual review time with the AI-integration layer", "פחות זמן בדיקה ידנית בזכות שכבת אינטגרציית ה-AI") },
        { value: "~35%", label: t("faster page load after migrating 15+ modules to Signals", "טעינת עמוד מהירה יותר אחרי העברת 15+ מודולים ל-Signals") },
        { value: "~30%", label: t("fewer production UI defects with CI quality gates", "פחות תקלות ממשק בייצור בזכות שערי איכות ב-CI") },
      ],
    },
    {
      id: "bank",
      h: t("Discount Bank by the numbers", "בנק דיסקונט במספרים"),
      lede: t("Senior Web Client Developer at Aman Group · Jul 2017 – Mar 2022 · customer-facing web app used by hundreds of thousands of customers", "מפתח צד-לקוח בכיר ב-Aman Group · יולי 2017 – מרץ 2022 · יישום ווב ללקוחות המשמש מאות אלפי לקוחות"),
      tiles: [
        { value: "10+", label: t("major releases, AngularJS 1.5 → Angular 12", "שחרורים מרכזיים, [[AngularJS 1.5 → Angular 12]]") },
        { value: "40+", label: t("screens migrated from AngularJS to Angular", "מסכים שהועברו מ-AngularJS ל-Angular") },
        { value: "0", label: t("critical production incidents during the migration", "תקלות קריטיות בייצור במהלך ההגירה") },
        { value: "~30%", label: t("faster load time after the migration", "זמן טעינה מהיר יותר אחרי ההגירה") },
      ],
    },
  ],

  frontuna: {
    tiles: [
      { value: "500+", label: t("registered users", "משתמשים רשומים") },
      { value: "5,000+", label: t("generated components", "קומפוננטות שנוצרו") },
      { value: "~90%", label: t("compile-ready first output from the AI pipeline", "מהפלט הראשון של צינור ה-AI מתקמפל מיד") },
      { value: "99.5%+", label: t("uptime", "זמינות") },
    ],
    /** The AI generation pipeline, in order. Every step is from the CV bullets. */
    pipeline: [
      { icon: "users", name: t("Request", "בקשה"), role: t("Plain-English prompt, JWT-authenticated and checked against plan usage limits", "פרומפט בשפה פשוטה, עם אימות JWT ובדיקה מול מגבלות השימוש בתוכנית") },
      { icon: "layers", name: t("Prompt pipeline", "צינור פרומפטים"), role: t("Multi-step generation with per-user design memory", "יצירה רב-שלבית עם זיכרון עיצוב לכל משתמש") },
      { icon: "shieldCheck", name: t("Validation", "ולידציה"), role: t("Structured output checks and reliability controls on generated code", "בדיקות פלט מובנה ובקרות אמינות לקוד שנוצר") },
      { icon: "code", name: t("Post-processing", "עיבוד-המשך"), role: t("Framework-specific output for React, Angular, Vue and Svelte", "פלט ייעודי ל-React, ‏Angular, ‏Vue ו-Svelte") },
      { icon: "eye", name: t("Sandboxed preview", "תצוגה מבודדת"), role: t("Live preview in an isolated sandbox", "תצוגה מקדימה חיה בסביבה מבודדת") },
    ],
    /** 6 managed services */
    architecture: {
      flow: [
        { name: "Vercel", role: t("Angular front end", "פרונט-אנד ב-Angular") },
        { name: "Google Cloud Run", role: t("Node / Express / TypeScript API", "API ב-Node / Express / TypeScript") },
        { name: "Neon PostgreSQL", role: t("data via Prisma", "נתונים דרך Prisma") },
      ],
      side: [
        { name: "Paddle", role: t("billing", "חיוב") },
        { name: "Resend", role: t("email", "מייל") },
        { name: "Vercel Blob", role: t("file storage", "אחסון קבצים") },
      ],
    },
  },

  projects: [
    {
      name: t("MammyZone", "MammyZone"),
      meta: t("mammyzone.co.il · 2026", "mammyzone.co.il · 2026"),
      url: "https://mammyzone.co.il/",
      text: t(
        "Built the full homepage and a Next.js 14 App Router scaffold with TypeScript, Tailwind and i18n for a consumer startup, using structured AI-assisted (Cursor) delivery.",
        "בניתי את דף הבית המלא ושלד Next.js 14 App Router עם TypeScript, ‏Tailwind ו-i18n עבור סטארטאפ צרכני, במסירה מובנית בסיוע AI ‏(Cursor)."
      ),
    },
    {
      name: t("Frontuna Developer Toolkit", "Frontuna Developer Toolkit"),
      meta: t("frontuna.com", "frontuna.com"),
      url: "https://frontuna.com/",
      text: t(
        "8 free developer tools (launch blueprint, competitor-gap and market-gap scanners, idea validator) built on the same LLM pipeline to drive product-led acquisition.",
        "8 כלים חינמיים למפתחים (תוכנית השקה, סורקי פערים מול מתחרים ופערי שוק, בודק רעיונות) שנבנו על אותו צינור LLM כדי להניע צמיחה מבוססת מוצר."
      ),
    },
  ],

  skills: [
    {
      group: t("Front-End", "פרונט-אנד"),
      items: ["Angular 8 → 22", "Signals", "Standalone components", "Control flow", "@defer", "OnPush", "TypeScript", "RxJS", "NgRx", "Angular Material", "React", "Next.js", "SCSS", "Tailwind", "Design systems", "WCAG 2.1", "Core Web Vitals"],
    },
    {
      group: t("AI / LLM", "AI / LLM"),
      items: ["AI product architecture", "OpenAI API", "Prompt engineering & prompt pipelines", "Structured output validation", "Streaming responses", "LLM-powered UI and code generation", "Agentic workflows", "Cursor", "Claude Code (subagents, hooks, MCP)", "GitHub Copilot"],
    },
    {
      group: t("Testing & Quality", "בדיקות ואיכות"),
      items: ["Jasmine/Karma", "Jest", "Cypress", "Playwright", "Code review", "CI quality gates"],
    },
    {
      group: t("Full-Stack & Cloud", "Full-Stack וענן"),
      items: ["Node.js", "Express", "REST APIs", "PostgreSQL (Prisma, Neon)", "MongoDB", "Google Cloud Run", "Vercel", "AWS", "Kubernetes", "CI/CD (GitHub Actions, Jenkins)"],
    },
    {
      group: t("Ways of Working", "דרכי עבודה"),
      items: ["Technical leadership", "Mentoring", "Architecture decisions", "Cross-functional delivery with product, design and security", "Agile/Scrum"],
    },
  ],

  certifications: [
    { title: t("Certified Software Architecture", "הסמכה בארכיטקטורת תוכנה"), school: t("DevOps Experts College", "מכללת DevOps Experts"), year: "2024" },
    { title: t("Certified Full-Stack Developer, MERN (React & Node.js)", "מפתח Full-Stack מוסמך, MERN ‏(React & Node.js)"), school: t("Yaniv Arad College", "מכללת יניב ארד"), year: "2023" },
    { title: t("Diploma in Software Development, C# & .NET", "דיפלומה בפיתוח תוכנה, [[C# & .NET]]"), school: t("John Bryce College", "מכללת ג׳ון ברייס"), year: null },
    { title: t("Management & Computer Science studies", "לימודי ניהול ומדעי המחשב"), school: t("Open University of Israel", "האוניברסיטה הפתוחה"), year: null },
  ],

  faq: [
    {
      q: t("Do you work in Angular, React, or both?", "אתה עובד ב-Angular, ב-React או בשניהם?"),
      a: t(
        "Angular is my core: 9+ years in production, from AngularJS 1.5 to Angular 22, at Aman Group (Discount Bank), eToro and HUB Security. React and Next.js are my second stack: I am a certified MERN full-stack developer (Yaniv Arad College, 2023), I built the MammyZone homepage on a Next.js 14 App Router scaffold, and Frontuna generates production React components alongside Angular, Vue and Svelte.",
        "Angular הוא הליבה שלי: 9+ שנים בייצור, מ-AngularJS 1.5 ועד Angular 22, ב-Aman Group ‏(בנק דיסקונט), ב-eToro וב-HUB Security. ‏React ו-Next.js הם הסטאק השני שלי: אני מפתח Full-Stack מוסמך ב-MERN ‏(מכללת יניב ארד, 2023), בניתי את דף הבית של MammyZone על שלד Next.js 14 App Router, ו-Frontuna מייצר קומפוננטות React לייצור לצד Angular, ‏Vue ו-Svelte."
      ),
    },
    {
      q: t("What does your modern Angular work include?", "מה כוללת עבודת ה-Angular המודרנית שלך?"),
      a: t(
        "Signals, standalone components, the new control flow, @defer and OnPush change detection. At HUB I migrated 15+ modules to standalone components and Signals, shrinking the initial bundle by ~25% and improving page load by ~35%. Migrations are incremental, not rewrites: at Aman Group I led the AngularJS → Angular migration of 40+ screens with zero critical production incidents.",
        "Signals, קומפוננטות standalone, ה-control flow החדש, ‏@defer ו-OnPush. ב-HUB העברתי 15+ מודולים לקומפוננטות standalone ול-Signals, הקטנתי את החבילה הראשונית בכ-25% ושיפרתי את זמן הטעינה בכ-35%. הגירות נעשות בהדרגה ולא בשכתוב: ב-Aman Group הובלתי את ההגירה [[AngularJS → Angular]] של 40+ מסכים ללא אף תקלה קריטית בייצור."
      ),
    },
    {
      q: t("What does AI integration mean in your work?", "מה המשמעות של אינטגרציית AI בעבודה שלך?"),
      a: t(
        "At HUB Security I designed and shipped a reusable AI-integration layer on the OpenAI API — streaming, prompt versioning, fallbacks and output validation — embedded in all 3 applications. It automated analyst workflows and cut manual review time by ~40%. I also rolled out AI-assisted development (Cursor, Claude Code, shared prompt systems) across the team, reducing new-screen delivery time by ~30%. At Frontuna I run the same pattern as a product: a multi-step prompt pipeline with structured output validation, behind authenticated, usage-limited APIs, raising compile-ready first output to ~90%.",
        "ב-HUB Security תכננתי ומסרתי שכבת אינטגרציית AI לשימוש חוזר מעל OpenAI API — סטרימינג, ניהול גרסאות פרומפטים, נתיבי גיבוי ובדיקת פלט — ששולבה בכל 3 היישומים. היא ביצעה אוטומציה לתהליכי עבודה של אנליסטים וקיצרה את זמן הבדיקה הידנית בכ-40%. בנוסף הטמעתי פיתוח בסיוע AI ‏(Cursor, Claude Code, מערכות פרומפטים משותפות) בכל הצוות, וקיצרתי את זמן המסירה של מסך חדש בכ-30%. ב-Frontuna אני מפעיל את אותה תבנית כמוצר: צינור פרומפטים רב-שלבי עם ולידציה של פלט מובנה, מאחורי ממשקי API עם אימות ומגבלות שימוש, שהעלה את שיעור הפלט הראשון שמתקמפל לכ-90%."
      ),
    },
    {
      q: t("How do you keep LLM features secure?", "איך שומרים על יכולות LLM מאובטחות?"),
      a: t(
        "The browser never holds the API key. Model calls go through an authenticated server-side service with rate limits and an explicit response contract. Model output is treated as untrusted input: validated, encoded, never executed as code. Prompt injection is a known abuse case, and the interface has timeouts and a non-AI path for when the model fails.",
        "הדפדפן לעולם לא מחזיק את מפתח ה-API. הקריאות למודל עוברות דרך שירות שרת מאומת, עם מגבלות קצב וחוזה תגובה מפורש. פלט המודל מטופל כקלט לא מהימן: עובר ולידציה וקידוד, ולעולם לא מורץ כקוד. הזרקת פרומפטים היא תרחיש שימוש לרעה מוכר, ולממשק יש פסקי זמן ונתיב בלי AI למקרה שהמודל נכשל."
      ),
    },
    {
      q: t("How do you work with teams and on architecture?", "איך אתה עובד עם צוותים ועל ארכיטקטורה?"),
      a: t(
        "At HUB Security I led front-end architecture for 3 B2B applications and guided a team of 4 engineers on bi-weekly releases. I mentored 3 developers through 30+ code reviews a month and owned the front-end decisions — state management, the shared component library and the LLM integration pattern — working with product, design, back-end and security on every release.",
        "ב-HUB Security הובלתי את ארכיטקטורת הפרונט-אנד של 3 יישומי B2B והנחיתי צוות של 4 מהנדסים בשחרורים דו-שבועיים. הייתי מנטור ל-3 מפתחים דרך 30+ סקירות קוד בחודש, ואחראי על החלטות הפרונט-אנד — ניהול מצב, ספריית הקומפוננטות המשותפת ותבנית אינטגרציית ה-LLM — בשיתוף מוצר, עיצוב, בק-אנד ואבטחה בכל שחרור."
      ),
    },
    {
      q: t("What testing and CI do you put in place?", "אילו בדיקות ו-CI אתה מטמיע?"),
      a: t(
        "Unit and E2E quality gates in CI. At HUB that raised front-end test coverage from ~20% to 70% and reduced production UI defects by ~30%. Tools: Jasmine/Karma, Jest, Cypress and Playwright, plus code review on every change.",
        "שערי איכות של בדיקות יחידה ו-E2E ב-CI. ב-HUB זה העלה את כיסוי הבדיקות בפרונט-אנד מכ-20% ל-70% והפחית תקלות ממשק בייצור בכ-30%. כלים: Jasmine/Karma, ‏Jest, ‏Cypress ו-Playwright, וסקירת קוד לכל שינוי."
      ),
    },
    {
      q: t("How do you approach front-end performance?", "איך אתה ניגש לביצועי פרונט-אנד?"),
      a: t(
        "Measure first, then fix what the metrics show. At eToro I raised Lighthouse performance on 60+ landing pages from ~60 to 90+, lifting sign-up conversion by ~15%. At HUB, standalone components, Signals and OnPush cut the initial bundle by ~25% and improved page load by ~35%. I track Core Web Vitals throughout.",
        "קודם מודדים, ואז מתקנים את מה שהמדדים מראים. ב-eToro העליתי את ביצועי Lighthouse ב-60+ דפי נחיתה מכ-60 ל-90+, והגדלתי את ההמרה להרשמה בכ-15%. ב-HUB, קומפוננטות standalone, ‏Signals ו-OnPush הקטינו את החבילה הראשונית בכ-25% ושיפרו את זמן הטעינה בכ-35%. אני עוקב אחרי Core Web Vitals לאורך כל הדרך."
      ),
    },
    {
      q: t("Do you work in Hebrew and English, including right-to-left layouts?", "אתה עובד בעברית ובאנגלית, כולל פריסה מימין לשמאל?"),
      a: t(
        "Yes. Hebrew is my native language and my English is full professional. At eToro I shipped landing pages in 20+ languages, so multilingual and right-to-left layouts are part of how I build, not an afterthought.",
        "כן. עברית היא שפת האם שלי והאנגלית שלי ברמה מקצועית מלאה. ב-eToro מסרתי דפי נחיתה ב-20+ שפות, כך שפריסות רב-לשוניות ומימין לשמאל הן חלק מהאופן שבו אני בונה, ולא תוספת מאוחרת."
      ),
    },
  ],
};

/** Interface labels (not facts). */
export const ui = {
  skip: t("Skip to content", "דלג לתוכן"),
  langSwitch: t("עברית", "English"),
  langAria: t("Read this page in Hebrew", "Read this page in English"),
  navAria: t("Page sections", "חלקי העמוד"),
  topAria: t("Back to top", "חזרה למעלה"),
  cvButton: t("Download CV (PDF)", "הורדת קורות חיים (PDF)"),
  cvShort: t("CV (PDF)", "קו״ח (PDF)"),
  emailButton: t("Email me", "שליחת מייל"),
  mailSubject: t("Hello from webplace.co.il", "פנייה מ-webplace.co.il"),
  present: t("Present", "היום"),
  nav: {
    cover: t("Overview", "סקירה"),
    impact: t("Measured characteristics", "מאפיינים מדודים"),
    story: t("Experience", "ניסיון"),
    journey: t("Version history", "היסטוריית גרסאות"),
    numbers: t("Results", "תוצאות"),
    ai: t("AI architecture", "ארכיטקטורת AI"),
    frontuna: t("Frontuna", "Frontuna"),
    skills: t("Skills pin-out", "מיומנויות"),
    qa: t("Questions", "שאלות"),
    call: t("Contact", "יצירת קשר"),
  },
  /** Datasheet chrome (labels only, no facts). */
  ds: {
    part: "AC-26",
    doc: t("Datasheet", "דף נתונים"),
    rev: t("Rev.", "גרסה"),
    page: t("Page", "עמוד"),
    toc: t("Contents", "תוכן העניינים"),
    figure: t("Figure", "איור"),
    table: t("Table", "טבלה"),
    features: t("Features", "תכונות"),
    applications: t("Applications", "יישומים"),
    description: t("Description", "תיאור"),
    deviceInfo: t("Device information", "פרטים"),
    typical: t("Typical application: the Frontuna AI generation pipeline", "יישום טיפוסי: צינור היצירה מבוסס ה-AI של Frontuna"),
    parameter: t("Parameter", "פרמטר"),
    conditions: t("Conditions", "תנאים"),
    scale: t("Scale", "סקאלה"),
    roleH: t("Roles", "תפקידים"),
    angularCaption: t("Revision history: Angular versions shipped to production", "היסטוריית גרסאות: גרסאות Angular שנמסרו לייצור"),
    reactCaption: t("React, Next.js and Vue milestones", "אבני דרך ב-React, ‏Next.js ו-Vue"),
    colTech: t("Technology", "טכנולוגיה"),
    colWhere: t("Where", "היכן"),
    colYear: t("Year", "שנה"),
    colNote: t("Notes", "הערות"),
    colValue: t("Value", "ערך"),
    aiBlockH: t("Functional block diagram", "תרשים בלוקים פונקציונלי"),
    aiBlockCaption: t("How model calls are wrapped in production", "איך קריאות למודל עטופות בייצור"),
    aiFeaturesH: t("Feature description", "תיאור יכולות"),
    keySpecs: t("Key specifications", "מפרט עיקרי"),
    related: t("Related projects", "פרויקטים קשורים"),
    pinH: t("Pin configuration", "תצורת פינים"),
    pinCaption: t("48 skills, grouped by function.", "48 מיומנויות לפי תפקוד."),
    pinHint: t("Hover or tap a pin or a row to trace it.", "העבירו את העכבר או הקישו על פין או שורה כדי לסמן אותם."),
    pinIdle: t("48 pins · 5 groups", "48 פינים · 5 קבוצות"),
    pinWord: t("Pin", "פין"),
    certCaption: t("Certifications and education", "הסמכות והשכלה"),
    colCert: t("Certification", "הסמכה"),
    colSchool: t("Institution", "מוסד"),
    status: t("Status", "סטטוס"),
    active: t("Active", "פעיל"),
    contactCaption: t("Ordering information: how to reach me", "פרטי הזמנה: איך יוצרים קשר"),
    channel: t("Channel", "ערוץ"),
    address: t("Address", "כתובת"),
  },
  kpiAria: t("Headline numbers", "מספרים מרכזיים"),
  stackFront: t("Front-end", "פרונט-אנד"),
  stackBack: t("Full-stack", "פול-סטאק"),
  impact: {
    h: t("Measured impact across roles", "השפעה מדודה לאורך התפקידים"),
    lede: t("Before and after. Each row has its own scale.", "לפני ואחרי. לכל שורה סקאלה משלה."),
    before: t("Before", "לפני"),
    after: t("After", "אחרי"),
    higher: t("higher is better", "גבוה יותר עדיף"),
    lower: t("lower is better", "נמוך יותר עדיף"),
    tableCaption: t("Measured impact, before and after", "השפעה מדודה, לפני ואחרי"),
    colMetric: t("Metric", "מדד"),
    colWhere: t("Where", "היכן"),
  },
  story: {
    h: t("Experience", "ניסיון מקצועי"),
    earlier: t("Earlier roles", "תפקידים קודמים"),
  },
  journey: {
    h: t("From AngularJS to Angular 22", "מ-AngularJS ועד Angular 22"),
    lede: t("Angular versions I shipped to production, and where.", "גרסאות Angular שמסרתי לייצור, והיכן."),
    reactH: t("React, Next.js & Vue", "React, ‏Next.js ו-Vue"),
    reactLede: t("Where I've built with React, Next.js and Vue.", "היכן בניתי עם React, ‏Next.js ו-Vue."),
    domainH: t("9+ years across regulated industries", "9+ שנים בתעשיות מפוקחות"),
    domainLede: t("Years per domain, from role dates.", "שנים לפי תחום, לפי תאריכי התפקידים."),
    years: t("years", "שנים"),
    axis: t("Years", "שנים"),
    tableCaption: t("Years of experience by domain", "שנות ניסיון לפי תחום"),
    colDomain: t("Domain", "תחום"),
    colYears: t("Years", "שנים"),
  },
  ai: { h: t("AI integrated into product architecture", "AI משולב בארכיטקטורת המוצר") },
  frontuna: {
    h: t("Frontuna by the numbers", "Frontuna במספרים"),
    lede: t("An AI-native UI-component and landing-page generator I architected, built and run on my own.", "מחולל קומפוננטות ודפי נחיתה AI-Native שתכננתי, בניתי ואני מפעיל לבד."),
    pipeH: t("AI generation pipeline", "צינור היצירה מבוסס ה-AI"),
    pipeAria: t(
      "AI generation pipeline: an authenticated, usage-limited plain-English request goes through a multi-step prompt pipeline with per-user design memory, then structured output validation, then framework-specific post-processing for React, Angular, Vue and Svelte, and ends in a live sandboxed preview.",
      "צינור היצירה מבוסס ה-AI: בקשה בשפה פשוטה, עם אימות ומגבלות שימוש, עוברת בצינור פרומפטים רב-שלבי עם זיכרון עיצוב לכל משתמש, אחר כך ולידציה של פלט מובנה, אחר כך עיבוד-המשך ייעודי ל-React, ‏Angular, ‏Vue ו-Svelte, ומסתיימת בתצוגה מקדימה חיה בסביבה מבודדת."
    ),
    archH: t("Architecture: 6 managed services", "ארכיטקטורה: 6 שירותים מנוהלים"),
    archAria: t(
      "Architecture diagram: the Angular front end on Vercel calls a Node, Express and TypeScript API on Google Cloud Run, which stores data in Neon PostgreSQL through Prisma and uses Paddle for billing, Resend for email and Vercel Blob for file storage.",
      "תרשים ארכיטקטורה: פרונט-אנד ב-Angular על Vercel קורא ל-API ב-Node, ‏Express ו-TypeScript על Google Cloud Run, ששומר נתונים ב-Neon PostgreSQL דרך Prisma ומשתמש ב-Paddle לחיוב, ב-Resend למייל וב-Vercel Blob לאחסון קבצים."
    ),
    visit: t("Visit frontuna.com", "לאתר frontuna.com"),
  },
  projects: { h: t("Selected projects", "פרויקטים נבחרים") },
  skills: { h: t("Skills", "מיומנויות") },
  certs: { h: t("Certifications & education", "הסמכות והשכלה") },
  qa: { h: t("Frequently asked questions", "שאלות נפוצות") },
  call: {
    h: t("Get in touch", "יצירת קשר"),
    lede: t("Open to senior front-end, full-stack and AI-integration roles. Tel Aviv, remote-friendly.", "פתוח לתפקידי פרונט-אנד בכיר, Full-Stack ואינטגרציית AI. תל אביב, גם מרחוק."),
    email: t("Email", "מייל"),
    phone: t("Phone", "טלפון"),
    location: t("Location", "מיקום"),
    languages: t("Languages", "שפות"),
    citizenship: t("Citizenship", "אזרחות"),
  },
  meta: {
    title: t("Amir Cabili — AI Architect · Senior Front-End & Full-Stack Developer · Angular · Node.js", "אמיר קבילי — ארכיטקט AI · מפתח פרונט-אנד ו-Full-Stack בכיר · Angular · Node.js"),
    description: t(
      "Senior front-end and full-stack developer. 9+ years of production Angular for cybersecurity, fintech and banking. Node.js, Express, PostgreSQL, AI-native product architecture. Tel Aviv.",
      "מפתח פרונט-אנד ו-Full-Stack בכיר. ‏9+ שנות Angular בייצור (מ-AngularJS ועד Angular 22) בסייבר, פינטק ובנקאות. Node.js, ‏Express ו-PostgreSQL. ארכיטקטורת מוצר AI-Native. תל אביב."
    ),
    ogImageAlt: t("Amir Cabili — Senior Front-End & Full-Stack Developer, AI-native product architecture", "אמיר קבילי — מפתח פרונט-אנד ו-Full-Stack בכיר, ארכיטקטורת מוצר AI-Native"),
  },
};
