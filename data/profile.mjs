// Single source of truth for every fact on webplace.co.il.
// Sources: the three December 2026 CV PDFs in this folder, plus facts checked against the Frontuna code.
// Do not add facts, titles or numbers that are in neither. Unverified metrics were removed on purpose.
// Years of experience: "12+" is the only count used, because it is the count in all three CVs.
//
// Text fields are { en, he }. In Hebrew strings, wrap left-to-right runs that contain
// arrows or mixed symbols in [[...]]. Numbers like "12+" are isolated automatically.

const t = (en, he) => ({ en, he });

export const profile = {
  identity: {
    name: t("Amir Cabili", "אמיר קבילי"),
    title: t("Senior Full-Stack & AI Engineer", "מהנדס Full-Stack ו־AI בכיר"),
    focus: [
      t("AI Solutions Architecture", "ארכיטקטורת פתרונות AI"),
      t("Applied AI", "AI יישומי"),
      t("Cloud Engineering", "הנדסת ענן"),
    ],
    description: t(
      "I design and build end-to-end AI-powered software products, combining modern frontend engineering, scalable APIs, data architecture, cloud infrastructure and intelligent LLM workflows.",
      "אני מתכנן ובונה מוצרי תוכנה מבוססי AI מקצה לקצה, המשלבים הנדסת פרונט־אנד מודרנית, ממשקי API שנבנו לגדול, ארכיטקטורת נתונים, תשתית ענן ותהליכי LLM חכמים."
    ),
    support: t(
      "12+ years of software development experience across cybersecurity, fintech and banking. Founder and sole engineer of Frontuna, an AI-powered SaaS platform built from architecture to deployment.",
      "יותר מ־12 שנות ניסיון בפיתוח תוכנה בעולמות הסייבר, הפינטק והבנקאות. מייסד ומפתח יחיד של Frontuna, פלטפורמת SaaS מבוססת AI שבניתי משלב הארכיטקטורה ועד לפריסה בענן."
    ),
    location: t("Tel Aviv, Israel", "תל אביב, ישראל"),
    availability: t("Open to remote work and relocation", "פתוח לעבודה מרחוק ולרילוקיישן"),
    languages: t("Hebrew (native), English (full professional)", "עברית (שפת אם), אנגלית (רמה מקצועית מלאה)"),
    citizenship: t("EU citizen (Poland)", "אזרחות אירופית (פולין)"),
    phone: "+972-54-690-2616",
    phoneHref: "tel:+972546902616",
    email: "amircabili@gmail.com",
    links: {
      linkedin: { url: "https://www.linkedin.com/in/amir-cabili-9275291b/", label: "linkedin.com/in/amir-cabili-9275291b" },
      github: { url: "https://github.com/amircabili", label: "github.com/amircabili" },
      frontuna: { url: "https://frontuna.com/", label: "frontuna.com" },
    },
    siteUrl: "https://www.webplace.co.il/",
  },

  /** The first entry is the default download everywhere on the site. Files are the supplied PDFs, unmodified. */
  cvs: [
    {
      file: "Amir-Cabili-Senior-Full-Stack-AI-Engineer-CV-2026.pdf",
      name: t("Senior Full-Stack & AI Engineer", "מהנדס Full-Stack ו־AI בכיר"),
      text: t("End-to-end product engineering: Angular and TypeScript, Node.js APIs, PostgreSQL, cloud deployment and LLM features.", "הנדסת מוצר מקצה לקצה: Angular ו־TypeScript, ממשקי API ב־Node.js, בסיס נתונים PostgreSQL, פריסה בענן ויכולות LLM."),
      for: t("For full-stack, software engineering and AI product roles", "לתפקידי Full-Stack, הנדסת תוכנה ומוצרי AI"),
    },
    {
      file: "Amir-Cabili-AI-Solutions-Architect-CV-2026.pdf",
      name: t("AI Solutions Architect", "ארכיטקט פתרונות AI"),
      text: t("Architecture, AI application design and integrated systems: service boundaries, data, security and reliability.", "ארכיטקטורה, תכנון יישומי AI ומערכות משולבות: גבולות שירות, נתונים, אבטחה ואמינות."),
      for: t("For solutions and software architecture roles", "לתפקידי ארכיטקטורת פתרונות ותוכנה"),
    },
    {
      file: "Amir-Cabili-Applied-AI-FDE-CV-2026.pdf",
      name: t("Applied AI / Forward-Deployed Engineering", "AI יישומי / Forward-Deployed Engineering"),
      text: t("Practical AI delivery: integrations, problem solving with product and engineering teams, and end-to-end development.", "יישום AI בשטח: אינטגרציות, פתרון בעיות עם צוותי מוצר והנדסה, ופיתוח מקצה לקצה."),
      for: t("For applied AI and customer-facing engineering roles", "לתפקידי AI יישומי והנדסה מול לקוחות"),
    },
  ],

  /** Hero figure: the deployed Frontuna stack, one row per layer. */
  layers: [
    { icon: "monitor", name: t("Interface", "ממשק"), tech: "Angular · TypeScript · Vercel" },
    { icon: "server", name: t("APIs", "ממשקי API"), tech: "Node.js · Express · Google Cloud Run" },
    { icon: "cpu", name: t("AI", "AI"), tech: t("LLM pipeline · output validation", "צינור LLM · ולידציה של הפלט") },
    { icon: "database", name: t("Data", "נתונים"), tech: "PostgreSQL · Prisma" },
  ],

  ai: {
    intro: t(
      "My focus is applied AI: designing software around language models rather than treating the model as an isolated feature. I work across application architecture, server-side APIs, structured outputs, authentication, data storage, failure handling and user experience.",
      "המיקוד שלי הוא AI יישומי: תכנון תוכנה סביב מודלי שפה, ולא התייחסות למודל כפיצ׳ר מבודד. אני עובד על ארכיטקטורת היישום, ממשקי API בצד השרת, פלט מובנה, אימות, אחסון נתונים, טיפול בכשלים וחוויית משתמש."
    ),
    /** kind: app = deterministic code, model = probabilistic. */
    flow: [
      { kind: "app", name: t("Interface", "ממשק"), role: t("Loading, streaming and error states", "מצבי טעינה, סטרימינג ושגיאה") },
      { kind: "app", name: t("Application API", "API של היישום"), role: t("Authentication, usage limits, prompt assembly", "אימות, מגבלות שימוש, הרכבת פרומפט") },
      { kind: "model", name: t("Language model", "מודל שפה"), role: t("Can be slow, wrong or unavailable", "עלול להיות איטי, שגוי או לא זמין") },
      { kind: "app", name: t("Output validation", "ולידציה של הפלט"), role: t("Output treated as untrusted input", "הפלט מטופל כקלט לא מהימן") },
      { kind: "app", name: t("Product result", "תוצאה במוצר"), role: t("Usable output, or a fallback path", "פלט שמיש, או נתיב גיבוי") },
    ],
    pillars: [
      { title: t("AI application architecture", "ארכיטקטורת יישומי AI"), text: t("Multi-step LLM prompt pipelines, structured output validation, framework-specific post-processing, streaming interactions and fallback patterns, grounded in Frontuna and my enterprise AI integration work.", "צינורות פרומפטים רב־שלביים, ולידציה של פלט מובנה, עיבוד המשך לפי פריימוורק, סטרימינג ותבניות גיבוי, על בסיס Frontuna ועבודת אינטגרציית ה־AI שלי בארגונים.") },
      { title: t("APIs and data architecture", "ממשקי API וארכיטקטורת נתונים"), text: t("Node.js, Express and TypeScript APIs; PostgreSQL with Prisma; authenticated service boundaries, application data, usage limits and integrations. Google Cloud Run and Vercel are part of the Frontuna deployment.", "ממשקי API ב־Node.js, Express ו־TypeScript; בסיס נתונים PostgreSQL עם Prisma; גבולות שירות מאומתים, נתוני יישום, מגבלות שימוש ואינטגרציות. הפריסה של Frontuna כוללת את Google Cloud Run ואת Vercel.") },
      { title: t("Reliable product delivery", "מסירת מוצר אמינה"), text: t("Testing, code review, CI/CD, explicit response contracts and resilient user-facing states. I separate deterministic application logic from probabilistic AI output and treat generated output as untrusted input.", "בדיקות, סקירת קוד, CI/CD, חוזי תגובה מפורשים ומצבי ממשק עמידים. אני מפריד בין לוגיקה דטרמיניסטית לפלט AI הסתברותי, ומתייחס לפלט שנוצר כקלט לא מהימן.") },
    ],
    /** Evidence matrix. f = Frontuna, h = HUB. Only techniques named in the CVs or found in the Frontuna code. */
    evidence: [
      { name: t("Structured output validation", "ולידציה של פלט מובנה"), f: true, h: true },
      { name: t("Streaming responses", "תגובות בסטרימינג"), f: true, h: true },
      { name: t("Fallback paths", "נתיבי גיבוי"), f: true, h: true },
      { name: t("Prompt versioning", "ניהול גרסאות פרומפטים"), f: false, h: true },
      { name: t("Multi-step prompt pipelines", "צינורות פרומפטים רב־שלביים"), f: true, h: false },
      { name: t("Framework-specific post-processing", "עיבוד המשך לפי פריימוורק"), f: true, h: false },
      { name: t("Per-user design memory", "זיכרון עיצוב לכל משתמש"), f: true, h: false },
      { name: t("Sandboxed preview of generated code", "תצוגה מבודדת של קוד שנוצר"), f: true, h: false },
    ],
    learning: [
      t("Retrieval-augmented generation (RAG)", "יצירה מועשרת באחזור (RAG)"),
      t("Embeddings and vector search", "ייצוגים וקטוריים (embeddings) וחיפוש וקטורי"),
      t("Multi-agent architecture and orchestration", "ארכיטקטורה ותזמור של מערכות מרובות סוכנים"),
      t("AI evaluation and observability", "הערכה ונצפות של מערכות AI"),
      t("AI infrastructure", "תשתיות AI"),
    ],
  },

  frontuna: {
    oneLine: t("An independently designed and deployed AI-powered developer platform that generates UI components and landing pages from natural-language requests.", "פלטפורמה למפתחים מבוססת AI, שתכננתי ופרסתי באופן עצמאי, המייצרת קומפוננטות ממשק ודפי נחיתה מבקשות בשפה טבעית."),
    facts: [
      { k: t("Role", "תפקיד"), v: t("Founder & Sole Engineer", "מייסד ומפתח יחיד") },
      { k: t("Period", "תקופה"), v: t("2025 – Present", "2025 – היום") },
      // Checked Dec 2026: the product currently offers Angular and React only. Do not add Vue or Svelte.
      { k: t("Generates code for", "מייצר קוד עבור"), v: t("Angular and React", "Angular ו־React") },
    ],
    problem: t("Developers need a faster way to turn interface ideas into usable, framework-specific components while retaining control over output quality and integration into existing applications.", "מפתחים צריכים דרך מהירה יותר להפוך רעיונות לממשק לקומפוננטות שמישות שמתאימות לפריימוורק שלהם, בלי לוותר על שליטה באיכות הפלט ובשילוב ביישומים קיימים."),
    solution: t("I designed and built the full product stack, combining an Angular client, a Node.js/Express/TypeScript API, PostgreSQL and an LLM generation pipeline with output validation, framework-specific post-processing and live sandboxed preview.", "תכננתי ובניתי את כל שכבות המוצר: לקוח Angular, שרת API ב־Node.js/Express/TypeScript, בסיס נתונים PostgreSQL וצינור יצירה מבוסס LLM עם ולידציה של הפלט, עיבוד המשך לפי פריימוורק ותצוגה מקדימה חיה בסביבה מבודדת."),
    pipeline: [
      { icon: "users", name: t("User request", "בקשת משתמש"), role: t("Plain-language description", "תיאור בשפה פשוטה") },
      { icon: "monitor", name: t("Angular client", "לקוח Angular"), role: t("Hosted on Vercel", "מתארח ב־Vercel") },
      { icon: "server", name: t("API", "שרת API"), role: t("JWT authentication and usage check, on Cloud Run", "אימות JWT ובדיקת מגבלת שימוש, ב־Cloud Run") },
      { icon: "layers", name: t("LLM pipeline", "צינור LLM"), role: t("Multi-step prompts with per-user design memory", "פרומפטים רב־שלביים עם זיכרון עיצוב לכל משתמש") },
      { icon: "shieldCheck", name: t("Output validation", "ולידציה של הפלט"), role: t("Structure checked before use", "המבנה נבדק לפני שימוש") },
      { icon: "code", name: t("Post-processing", "עיבוד המשך"), role: t("Adapted to the target framework", "התאמה לפריימוורק היעד") },
      { icon: "eye", name: t("Sandboxed preview", "תצוגה מבודדת"), role: t("Generated code runs in isolation", "הקוד שנוצר רץ בסביבה מבודדת") },
    ],
    services: [
      { icon: "database", name: "Neon PostgreSQL", role: t("Application data, through Prisma", "נתוני היישום, דרך Prisma") },
      { icon: "card", name: "Paddle", role: t("Billing", "חיוב") },
      { icon: "send", name: "Resend", role: t("Transactional email", "מיילים תפעוליים") },
      { icon: "box", name: "Vercel Blob", role: t("File storage", "אחסון קבצים") },
    ],
    owned: [
      { title: t("Architecture", "ארכיטקטורה"), text: t("Client, API, data model, AI pipeline and the boundaries between them.", "הלקוח, שרת ה־API, מודל הנתונים, צינור ה־AI והגבולות ביניהם.") },
      { title: t("Implementation", "מימוש"), text: t("Angular frontend, API services, prompt pipelines, validation and admin workflows.", "פרונט־אנד ב־Angular, שירותי API, צינורות פרומפטים, ולידציה ותהליכי ניהול.") },
      { title: t("Deployment", "פריסה"), text: t("Vercel and Google Cloud Run, with automated checks and deploys in GitHub Actions.", "סביבות Vercel ו־Google Cloud Run, עם בדיקות ופריסות אוטומטיות ב־GitHub Actions.") },
      { title: t("Product", "מוצר"), text: t("Billing, email and storage integrations, plus eight developer tools on the same LLM pipeline.", "אינטגרציות חיוב, מייל ואחסון, ועוד שמונה כלים למפתחים על אותו צינור LLM.") },
    ],
    next: [
      t("Retrieval-augmented generation with embeddings, pgvector and cited sources", "יצירה מועשרת באחזור עם embeddings, pgvector וציטוט מקורות"),
      t("Product-level agents with tool calling and a controlled MCP server", "סוכנים ברמת המוצר עם קריאה לכלים ושרת MCP מבוקר"),
      t("Queues, when a real workload justifies them", "תורים, כשעומס אמיתי יצדיק אותם"),
      t("Evaluation datasets that score the quality of generated output", "מערכי הערכה שמדרגים את איכות הפלט שנוצר"),
    ],
    // Plans, not experience. When one becomes real work, move it to the evidence table or the skills list.
    upcoming: [
      t("Agent-to-agent communication (A2A), alongside MCP", "תקשורת בין סוכנים בפרוטוקול A2A, לצד MCP"),
      t("Durable agents that resume long tasks after a failure", "סוכנים עמידים שממשיכים משימות ארוכות גם אחרי תקלה"),
      t("Agent observability: traces, cost and latency for every step", "נצפות לסוכנים: מעקב, עלות וזמן תגובה בכל שלב"),
      t("Agent identity, permissions and human approval", "זהות והרשאות לסוכנים, עם אישור אנושי"),
      t("Generative UI, assembled by agents from approved components", "ממשק גנרטיבי שסוכנים בונים מרכיבים מאושרים"),
      t("Small AI models that run on the user's device", "מודלי AI קטנים שרצים על המכשיר של המשתמש"),
    ],
  },

  stack: [
    { title: t("Full-stack software architecture", "ארכיטקטורת תוכנה Full-Stack"), text: t("Frontend architecture, server-side services and the contracts between them, from business requirement to working software.", "ארכיטקטורת פרונט־אנד, שירותי שרת והחוזים ביניהם, מדרישה עסקית ועד תוכנה עובדת."), tech: "Angular · TypeScript · Node.js", proof: t("Frontuna end to end; frontend architecture contributions at HUB.", "מוצר Frontuna מקצה לקצה; תרומה לארכיטקטורת הפרונט־אנד ב־HUB.") },
    { title: t("API design and development", "תכנון ופיתוח API"), text: t("REST APIs with clear integration boundaries and structured response contracts.", "ממשקי REST עם גבולות אינטגרציה ברורים וחוזי תגובה מובנים."), tech: "Node.js · Express · TypeScript", proof: t("The Frontuna API; enterprise API integration at Aman Group.", "שרת ה־API של Frontuna; אינטגרציה עם ממשקי API ארגוניים ב־Aman Group.") },
    { title: t("Data architecture", "ארכיטקטורת נתונים"), text: t("Relational modelling, migrations and per-user application data.", "מידול רלציוני, מיגרציות ונתוני יישום לכל משתמש."), tech: "PostgreSQL · Prisma · MongoDB", proof: t("Accounts, usage, billing state and design memory in Frontuna. MongoDB from MERN training.", "חשבונות, שימוש, מצב חיוב וזיכרון עיצוב ב־Frontuna. הניסיון ב־MongoDB מגיע מהכשרת MERN.") },
    { title: t("Cloud deployment", "פריסה בענן"), text: t("Separate frontend and API deployments, automated from the repository.", "פריסות נפרדות לפרונט־אנד ול־API, אוטומטיות מתוך מאגר הקוד."), tech: "Google Cloud Run · Vercel · GitHub Actions", proof: t("Frontuna is deployed this way.", "כך פרוס Frontuna.") },
    { title: t("Authentication and security", "אימות ואבטחה"), text: t("Authenticated access, usage limits, validated output and isolated execution of generated code.", "גישה מאומתת, מגבלות שימוש, ולידציה של הפלט והרצה מבודדת של קוד שנוצר."), tech: t("JWT · usage limits · sandboxing", "JWT · מגבלות שימוש · סביבה מבודדת"), proof: t("Implemented in Frontuna.", "ממומש ב־Frontuna.") },
    { title: t("Testing and engineering quality", "בדיקות ואיכות הנדסית"), text: t("Unit and end-to-end tests, code review and CI quality checks.", "בדיקות יחידה וקצה לקצה, סקירת קוד ובדיקות איכות ב־CI."), tech: "Jest · Jasmine/Karma · Playwright", proof: t("Automated tests and CI checks at Frontuna and HUB.", "בדיקות אוטומטיות ובדיקות CI ב־Frontuna וב־HUB.") },
  ],

  experience: [
    {
      id: "hub", company: t("HUB Cyber Security", "HUB Cyber Security"), title: t("Senior Full-Stack Developer with UI Expertise, AI Implementer", "מפתח Full-Stack בכיר עם מומחיות UI, מיישם AI"), dates: t("Apr 2024 – Sep 2026", "אפריל 2024 – ספטמבר 2026"), field: t("Cybersecurity", "סייבר"), url: "https://hubsecurity.com/",
      bullets: [
        t("Developed enterprise cybersecurity applications with Angular, TypeScript, Signals, RxJS and reusable component architecture.", "פיתחתי יישומי סייבר ארגוניים עם Angular, TypeScript, Signals, RxJS וארכיטקטורת קומפוננטות לשימוש חוזר."),
        t("Integrated OpenAI-powered features into B2B applications, working with backend, product and security engineers on streaming, prompt versioning, fallbacks and output validation.", "שילבתי יכולות מבוססות OpenAI ביישומי B2B, בעבודה עם מהנדסי בק־אנד, מוצר ואבטחה על סטרימינג, ניהול גרסאות פרומפטים, נתיבי גיבוי וולידציה של הפלט."),
        t("Contributed to frontend architecture, state management, shared components, code review and automated testing.", "תרמתי לארכיטקטורת הפרונט־אנד, לניהול מצב, לקומפוננטות משותפות, לסקירות קוד ולבדיקות אוטומטיות."),
      ],
    },
    {
      id: "etoro", company: t("eToro", "eToro"), title: t("Senior Full-Stack Developer with Frontend and UI Expertise, Marketing Technology", "מפתח Full-Stack בכיר עם מומחיות בפרונט־אנד וב־[[UI]], [[Marketing Technology]]"), dates: t("Mar 2022 – Mar 2024", "מרץ 2022 – מרץ 2024"), field: t("Fintech", "פינטק"), url: "https://www.etoro.com/",
      bullets: [
        t("Built multilingual web experiences and reusable Angular/TypeScript components for a global fintech platform.", "בניתי חוויות ווב רב־לשוניות וקומפוננטות Angular/TypeScript לשימוש חוזר עבור פלטפורמת פינטק גלובלית."),
        t("Worked on responsive interfaces, performance, browser compatibility and marketing integrations.", "עבדתי על ממשקים רספונסיביים, ביצועים, תאימות דפדפנים ואינטגרציות שיווק."),
      ],
    },
    {
      id: "aman", company: t("Aman Group / Discount Bank", "Aman Group / בנק דיסקונט"), title: t("Senior Full-Stack Developer with UI Expertise", "מפתח Full-Stack בכיר עם מומחיות UI"), dates: t("Jul 2017 – Mar 2022", "יולי 2017 – מרץ 2022"), field: t("Banking", "בנקאות"), url: "https://www.aman.co.il/",
      bullets: [
        t("Delivered customer-facing banking web applications for Discount Bank using AngularJS, Angular and TypeScript.", "פיתחתי יישומי ווב בנקאיים ללקוחות בנק דיסקונט עם AngularJS, Angular ו־TypeScript."),
        t("Contributed to legacy frontend modernization, architecture planning and enterprise API integration.", "תרמתי למודרניזציה של פרונט־אנד ותיק, לתכנון ארכיטקטורה ולאינטגרציה עם ממשקי API ארגוניים."),
      ],
    },
    {
      id: "matrix", company: t("Matrix Digital", "Matrix Digital"), title: t("Senior Web Client Developer", "מפתח צד־לקוח בכיר"), dates: t("Aug 2016 – Jul 2017", "אוגוסט 2016 – יולי 2017"), field: t("Enterprise web", "ווב ארגוני"), url: "https://www.matrix.co.il/",
      bullets: [t("Delivered enterprise web interfaces with JavaScript, HTML, SCSS and Bootstrap alongside .NET/C# backend systems.", "פיתחתי ממשקי ווב ארגוניים עם JavaScript, HTML, SCSS ו־Bootstrap לצד מערכות שרת ב־[[.NET/C#]].")],
    },
  ],
  earlier: t("Frontend Developer, Ness SES; Web Client Designer/Programmer, Kenes International; Web Developer, Zarmon Goldman DDB.", "מפתח פרונט־אנד ב־Ness SES; מעצב ומתכנת צד־לקוח ב־Kenes International; מפתח ווב ב־Zarmon Goldman DDB."),
  angular: [
    t("Angular has been my production framework since 2017, and it is still where I am strongest.", "אני עובד עם Angular בייצור מאז 2017, וזה עדיין התחום החזק ביותר שלי."),
    t("Aman Group: AngularJS and Angular for Discount Bank, including work on moving legacy interfaces to modern Angular.", "בקבוצת Aman: עבודה עם AngularJS ו־Angular עבור בנק דיסקונט, כולל השתתפות במעבר מממשקים ותיקים ל־Angular מודרני."),
    t("eToro: reusable Angular components for multilingual pages.", "בחברת eToro: קומפוננטות Angular לשימוש חוזר בדפים רב־לשוניים."),
    t("HUB: modernized applications with standalone components, Signals and OnPush.", "בחברת HUB: מודרניזציה של יישומים עם קומפוננטות standalone, Signals ו־OnPush."),
    t("Frontuna: the entire product client.", "במוצר Frontuna: כל צד הלקוח."),
    t("React comes from MERN training (2023), and Next.js from the MammyZone project. I do not count either as years of production experience.", "הידע ב־React מגיע מהכשרת MERN בשנת 2023, והידע ב־Next.js מפרויקט MammyZone. אני לא מציג אותם כשנות ניסיון בייצור."),
  ],

  project: {
    name: "MammyZone", when: "2026", url: "https://mammyzone.vercel.app/",
    text: t("Independent project: a Next.js 14 App Router frontend scaffold and homepage with TypeScript, Tailwind CSS and internationalization.", "פרויקט עצמאי: שלד פרונט־אנד ב־Next.js 14 App Router ודף בית, עם TypeScript, Tailwind CSS ותמיכה בריבוי שפות."),
  },

  skills: [
    { group: t("AI engineering", "הנדסת AI"), note: t("Used at Frontuna and HUB", "בשימוש ב־Frontuna וב־HUB"), items: ["OpenAI API", "LLM prompt pipelines", "Structured output validation", "Streaming", "Fallbacks", "Prompt versioning"] },
    { group: t("Frontend engineering", "הנדסת פרונט־אנד"), note: t("In production since 2017", "בייצור מאז 2017"), items: ["Angular", "TypeScript", "JavaScript", "RxJS", "NgRx", "Signals", "UI architecture", "HTML", "SCSS"] },
    { group: t("APIs and data", "ממשקי API ונתונים"), note: t("Used at Frontuna; MongoDB and C# from training", "בשימוש ב־Frontuna; הידע ב־MongoDB וב־[[C#]] מהכשרה"), items: ["Node.js", "Express", "REST APIs", "PostgreSQL", "Prisma", "MongoDB", "C#/.NET foundations"] },
    { group: t("Cloud and product", "ענן ומוצר"), note: t("Used at Frontuna", "בשימוש ב־Frontuna"), items: ["Google Cloud Run", "Vercel", "GitHub Actions", "CI/CD", "JWT", "Paddle", "Resend", "Vercel Blob"] },
    { group: t("AI-assisted development", "פיתוח בסיוע AI"), note: t("My engineering workflow", "תהליך העבודה שלי"), items: ["Claude Code", "Cursor", "Subagents", "Hooks", "MCP in development workflows"] },
    { group: t("Testing and quality", "בדיקות ואיכות"), note: t("Used at Frontuna and HUB", "בשימוש ב־Frontuna וב־HUB"), items: ["Jest", "Jasmine/Karma", "Playwright", "Code review", "CI quality checks"] },
    { group: t("Training and project work", "הכשרה ופרויקטים"), note: t("Not years of production use", "לא שנות עבודה בייצור"), items: ["React (MERN)", "Next.js", "Tailwind CSS"] },
  ],
  education: [
    { title: t("Software Architecture certification", "הסמכה בארכיטקטורת תוכנה"), school: t("DevOps Experts College", "מכללת DevOps Experts"), year: "2024" },
    { title: t("Full-Stack Development, MERN", "פיתוח Full-Stack במסלול MERN"), school: t("Yaniv Arad College", "מכללת יניב ארד"), year: "2023" },
    { title: t("Software Development Diploma, C#/.NET", "דיפלומה בפיתוח תוכנה, [[C#/.NET]]"), school: t("John Bryce College", "מכללת ג׳ון ברייס"), year: "" },
    { title: t("Management & Computer Science studies", "לימודי ניהול ומדעי המחשב"), school: t("Open University of Israel", "האוניברסיטה הפתוחה"), year: "" },
  ],

  faq: [
    { q: t("Are you a frontend or a full-stack engineer?", "אתה מהנדס פרונט־אנד או Full-Stack?"), a: t("Full-stack, with my deepest experience in frontend. My roles in cybersecurity, fintech and banking were frontend roles. At Frontuna I designed, built and deployed every layer: Angular client, Node.js API, PostgreSQL, LLM pipeline and cloud setup.", "מהנדס Full-Stack, כשהניסיון העמוק ביותר שלי הוא בפרונט־אנד. התפקידים שלי בסייבר, בפינטק ובבנקאות היו תפקידי פרונט־אנד. ב־Frontuna תכננתי, בניתי ופרסתי כל שכבה: לקוח Angular, שרת API ב־Node.js, בסיס נתונים PostgreSQL, צינור LLM וסביבת הענן.") },
    { q: t("Which AI work have you implemented, and what is newer for you?", "איזו עבודת AI כבר מימשת, ומה חדש יותר עבורך?"), a: t("Implemented: LLM prompt pipelines, output validation, streaming and fallbacks, at Frontuna and in B2B applications at HUB. Newer, in my first year of work experience: RAG, vector search, multi-agent systems, AI evaluation and AI infrastructure.", "מה שמימשתי: צינורות פרומפטים, ולידציה של פלט, סטרימינג ונתיבי גיבוי, ב־Frontuna וביישומי B2B ב־HUB. תחומים חדשים יותר, שבהם אני בשנת הניסיון הראשונה שלי: RAG, חיפוש וקטורי, מערכות מרובות סוכנים, הערכת AI ותשתיות AI.") },
    { q: t("How do you use AI when you write code?", "איך אתה משתמש ב־AI כשאתה כותב קוד?"), a: t("I work with Claude Code and Cursor, including subagents, hooks and MCP connections. That is my development workflow, not a feature of the products. Generated code goes through review and tests like any other code.", "אני עובד עם Claude Code ועם Cursor, כולל תתי־סוכנים, hooks וחיבורי MCP. זה תהליך הפיתוח שלי, לא יכולת של המוצרים. קוד שנוצר עובר סקירה ובדיקות כמו כל קוד אחר.") },
    { q: t("Where can you work?", "איפה אתה יכול לעבוד?"), a: t("I am based in Tel Aviv, hold Polish (EU) citizenship, and am open to remote work and relocation. Whether a role can be done from Israel depends on the employer.", "אני גר בתל אביב, בעל אזרחות פולנית (אירופית), ופתוח לעבודה מרחוק ולרילוקיישן. האפשרות לבצע תפקיד מישראל תלויה במעסיק.") },
  ],
  openTo: ["Senior Full-Stack Engineer", "Senior Software Engineer", "Full-Stack AI Engineer", "AI Product Engineer", "AI Solutions Architect", "Applied AI Engineer", "Forward-Deployed Engineer", "Software Architect"],
};

/** Interface labels. */
export const ui = {
  skip: t("Skip to content", "דילוג לתוכן"),
  langSwitch: t("עברית", "English"),
  langAria: t("Read this page in Hebrew", "Read this page in English"),
  navAria: t("Page sections", "חלקי העמוד"),
  topAria: t("Back to top", "חזרה למעלה"),
  cvButton: t("Download CV", "הורדת קורות חיים"),
  cvCard: t("Download PDF", "הורדת PDF"),
  cvDefault: t("Main CV", "קורות החיים הראשיים"),
  viewAi: t("View AI architecture", "לארכיטקטורת AI"),
  explore: t("Explore Frontuna", "להכיר את Frontuna"),
  contactMe: t("Contact", "יצירת קשר"),
  emailButton: t("Email me", "שליחת מייל"),
  mailSubject: t("Hello from webplace.co.il", "פנייה מ־webplace.co.il"),
  layersCap: t("The Frontuna stack. I designed, built and deployed every layer.", "השכבות של Frontuna. תכננתי, בניתי ופרסתי כל אחת מהן."),
  nav: {
    cover: t("Overview", "סקירה"),
    ai: t("AI Architecture", "ארכיטקטורת AI"),
    frontuna: t("Frontuna", "Frontuna"),
    stack: t("Full-Stack & Cloud", "Full-Stack וענן"),
    story: t("Experience", "ניסיון"),
    skills: t("Skills", "מיומנויות"),
    cv: t("CV", "קורות חיים"),
    call: t("Contact", "יצירת קשר"),
  },
  ai: {
    h: t("Engineering AI Systems That Work in Real Applications", "הנדסת מערכות AI שעובדות ביישומים אמיתיים"),
    cap: t("The pattern I build on: application code surrounds the model on both sides.", "התבנית שעליה אני בונה: קוד היישום עוטף את המודל משני צדדיו."),
    app: t("Deterministic application code", "קוד יישום דטרמיניסטי"),
    model: t("Probabilistic model", "מודל הסתברותי"),
    evH: t("What I have implemented, and where", "מה מימשתי, ואיפה"),
    tech: t("Technique", "טכניקה"),
    yes: t("Implemented", "מומש"),
    no: t("Not claimed", "לא נטען"),
    learnH: t("First year of work experience", "שנה ראשונה של ניסיון בעבודה"),
    learnP: t("Newer AI areas where I am in my first year of work experience.", "תחומי AI חדשים יותר, שבהם אני בשנת הניסיון הראשונה שלי."),
  },
  frontuna: {
    h: t("Frontuna: AI-Powered Developer SaaS", "מוצר Frontuna: פלטפורמת SaaS מבוססת AI למפתחים"),
    problem: t("Problem", "הבעיה"),
    solution: t("Solution", "הפתרון"),
    flowH: t("How a request becomes a component", "איך בקשה הופכת לקומפוננטה"),
    flowCap: t("The deployed request path, in order.", "מסלול הבקשה כפי שהוא פרוס, לפי הסדר."),
    servicesH: t("Services the API depends on", "שירותים שה־API נשען עליהם"),
    ownedH: t("What I was responsible for", "על מה הייתי אחראי"),
    nextH: t("Possible next steps, not built", "צעדים אפשריים, עוד לא נבנו"),
    upcomingH: t("On my list for 2027", "ברשימה שלי לשנת 2027"),
    visit: t("Visit Frontuna", "לאתר Frontuna"),
  },
  stack: {
    h: t("Full-Stack & Cloud Engineering", "הנדסת Full-Stack וענן"),
    lede: t("I build the interfaces, services and data layers that make AI-enabled applications usable: frontend architecture, APIs, authentication, validation, database access and integrations across the product lifecycle.", "אני בונה את הממשקים, השירותים ושכבות הנתונים שהופכים יישומי AI לשמישים: ארכיטקטורת פרונט־אנד, ממשקי API, אימות, ולידציה, גישה לנתונים ואינטגרציות לאורך חיי המוצר."),
    proof: t("Where", "איפה"),
  },
  story: {
    h: t("Experience", "ניסיון"),
    earlier: t("Earlier roles", "תפקידים קודמים"),
    angular: t("Angular and frontend depth", "העומק שלי ב־Angular ובפרונט־אנד"),
    projectH: t("Other project", "פרויקט נוסף"),
  },
  skills: { h: t("Skills", "מיומנויות"), edu: t("Certifications and education", "הסמכות והשכלה") },
  cv: { h: t("Download the CV that fits the role", "קורות החיים שמתאימים לתפקיד"), lede: t("The same experience, with a different emphasis in each.", "אותו ניסיון, בדגש שונה בכל גרסה.") },
  qa: { h: t("Common questions", "שאלות נפוצות") },
  call: {
    h: t("Let’s talk about what you are building", "נדבר על מה שאתם בונים"),
    open: t("Open to these roles", "פתוח לתפקידים האלה"),
    email: t("Email", "מייל"),
    phone: t("Phone", "טלפון"),
    location: t("Location", "מיקום"),
    languages: t("Languages", "שפות"),
    citizenship: t("Citizenship", "אזרחות"),
  },
  meta: {
    title: t("Amir Cabili | Senior Full-Stack & AI Engineer", "אמיר קבילי | מהנדס Full-Stack ו־AI בכיר"),
    description: t("Senior Full-Stack & AI Engineer in Tel Aviv, 12+ years in software. AI products end to end: Angular, Node.js APIs, PostgreSQL, cloud and LLM workflows.", "מהנדס Full-Stack ו־AI בכיר מתל אביב, יותר מ־12 שנות ניסיון. מוצרי AI מקצה לקצה: Angular, ממשקי API ב־Node.js, בסיס נתונים PostgreSQL, ענן ותהליכי LLM."),
    ogImageAlt: t("Amir Cabili, Senior Full-Stack & AI Engineer", "אמיר קבילי, מהנדס Full-Stack ו־AI בכיר"),
  },
};
