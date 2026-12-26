/** An image with its real pixel size, so pages reserve the right space and search engines get the size. */
export type Img = {
  src: string;
  /** Full description for screen readers and image search. */
  alt: string;
  /** Short label shown under the thumbnail. Falls back to the alt text. */
  caption?: string;
  width: number;
  height: number;
};

export type GalleryGroup = { title: string; images: Img[] };

export type Project = {
  slug: string;
  name: string;
  kind: string;
  year: string;
  summary: string;
  /** Search snippet, at most ~155 characters. */
  metaDescription: string;
  /** One line about who made it, shown under the summary. */
  credit?: string;
  cover?: Img;
  /** Share image for social cards when the cover is not the best fit. */
  ogImage?: Img;
  challenge: string;
  approach: string;
  outcome: string;
  markers: string[];
  facts: { label: string; value: string }[];
  link?: { href: string; label: string };
  gallery: GalleryGroup[];
  faq: { q: string; a: string }[];
  /** schema.org SoftwareApplication data for the product projects. */
  app?: { category: string; os: string[] };
};

const MADE_BY = "Mustafa Kahraman, kahraman.pro";

// Store listing images are 1320 × 2868 phone frames, saved at 1080 px wide.
const phone = (dir: string, name: string, caption: string, alt: string): Img => ({
  src: `/work/${dir}/${name}.webp`,
  alt,
  caption,
  width: 1080,
  height: 2347,
});

const wide = (dir: string, name: string, width: number, height: number, caption: string, alt: string): Img => ({
  src: `/work/${dir}/${name}.webp`,
  alt,
  caption,
  width,
  height,
});

const cover = (dir: string, name: string, alt: string): Img => ({ src: `/work/${dir}/${name}.webp`, alt, width: 1920, height: 1200 });

// Social cards are JPEG, because some networks still refuse WebP.
const share = (dir: string, name: string, alt: string): Img => ({ src: `/work/${dir}/${name}.jpg`, alt, width: 1200, height: 630 });

export const projects: Project[] = [
  {
    slug: "setupbook",
    name: "SetupBook",
    kind: "Trading journal, web and mobile",
    year: "2026",
    metaDescription:
      "SetupBook is a trading journal with an AI coach for web, iPhone and Android, designed and built by Mustafa Kahraman at kahraman.pro.",
    summary:
      "A trading journal for the web, iPhone and Android. It shows what each mistake costs, replays every trade bar by bar and has an AI coach, Setup AI, that reads only your own trades.",
    credit: "SetupBook is made by kahraman.pro. I designed and built the web app and the mobile apps alone, and I run the product.",
    cover: cover(
      "setupbook",
      "setupbook-trading-journal-web-and-mobile",
      "SetupBook trading journal on two phones: trade replay and the analytics screen that shows what each mistake costs",
    ),
    ogImage: share("setupbook", "setupbook-trading-journal-share", "SetupBook, the trading journal that tells you what to fix"),
    challenge:
      "Many traders keep a journal in a spreadsheet and stop after a few weeks. A spreadsheet can show a win rate, but it does not show what breaking a rule cost, or which setups really make money. Traders also want to ask questions about their own trades instead of reading more charts.",
    approach:
      "The web app uses Next.js and TypeScript on Firebase and Google Cloud. The iPhone and Android apps use React Native and the same data. Every number comes from one set of tested functions: P&L, R, win rate, profit factor, expectancy and drawdown. Trades sync read-only from 16 platforms, such as MetaTrader, cTrader, Interactive Brokers, Binance and Bybit, and SetupBook never places an order. Setup AI runs on the Gemini API and answers only from the user's own trades: a weekly review, a review of one trade and the habits that cost the most. Plans are paid through Paddle on the web and through the App Store and Google Play in the apps.",
    outcome:
      "SetupBook is live at setupbook.io in 9 languages. It has a dashboard, a trades table, a P&L calendar, analytics, a journal, a playbook, backtesting, trade replay, prop firm tracking and Setup AI. The free plan has unlimited trades and accounts. The Android app is on Google Play, and the iPhone app is in App Store review.",
    markers: ["MADE BY KAHRAMAN.PRO", "AI COACH ON YOUR OWN TRADES", "16 BROKER PLATFORMS", "9 LANGUAGES"],
    facts: [
      { label: "Year", value: "2026" },
      { label: "Platforms", value: "Web, iOS and Android" },
      { label: "Built with", value: "Next.js, React Native, TypeScript, Firebase, Gemini API, Paddle" },
      { label: "Made by", value: MADE_BY },
      { label: "Status", value: "Web and Android live, iOS in review" },
    ],
    link: { href: "https://setupbook.io", label: "setupbook.io" },
    app: { category: "FinanceApplication", os: ["Web", "iOS", "Android"] },
    gallery: [
      {
        title: "Web app",
        images: [
          wide("setupbook", "setupbook-web-dashboard", 1467, 812, "Dashboard with the equity curve and daily P&L",
            "SetupBook web dashboard: net P&L, cost of mistakes, discipline, win rate, profit factor, the equity curve and daily net P&L bars"),
          wide("setupbook", "setupbook-web-analytics", 1467, 812, "Analytics and exit efficiency",
            "SetupBook web analytics: exit efficiency, money left on the table and a discipline and equity chart"),
          wide("setupbook", "setupbook-web-pnl-calendar", 1467, 812, "P&L calendar",
            "SetupBook web P&L calendar with the net result and trade count of each trading day"),
          wide("setupbook", "setupbook-web-setup-ai-weekly-review", 1049, 638, "Setup AI weekly review",
            "Setup AI weekly review in SetupBook: what worked, what cost money, patterns and what to work on next week"),
          wide("setupbook", "setupbook-web-backtesting", 1200, 890, "Backtesting simulator",
            "SetupBook backtesting simulator on a candlestick chart with entry, stop and target"),
          wide("setupbook", "setupbook-web-trade-replay", 840, 781, "Trade replay",
            "SetupBook trade replay that plays a past trade bar by bar"),
        ],
      },
      {
        title: "iPhone and Android app",
        images: [
          phone("setupbook", "setupbook-app-dashboard", "Your whole journal at a glance",
            "SetupBook app dashboard on iPhone: net P&L, win rate, profit factor, prop firm rules and recent trades synced from MetaTrader 5"),
          phone("setupbook", "setupbook-app-trade-replay", "Replay every trade bar by bar",
            "SetupBook app replaying a EURUSD 15 minute trade bar by bar, with a What if? exit comparison"),
          phone("setupbook", "setupbook-app-cost-of-mistakes", "See what each mistake costs",
            "SetupBook app analytics: what each mistake cost in money and R, and results by trading session"),
          phone("setupbook", "setupbook-app-setup-ai", "Setup AI names the habits to fix",
            "Setup AI in the SetupBook app answers which two habits cost the most this month and how to fix them"),
          phone("setupbook", "setupbook-app-broker-sync", "Trades sync in by themselves",
            "SetupBook app connections: MetaTrader 5, cTrader and Binance Futures syncing trades, and a prop firm evaluation"),
          phone("setupbook", "setupbook-app-journal-playbook", "Journal and playbook in one place",
            "SetupBook app journal with a daily P&L calendar and playbook strategies with their win rate"),
        ],
      },
    ],
    faq: [
      {
        q: "Who made SetupBook?",
        a: "SetupBook is made by Mustafa Kahraman (kahraman.pro), a software engineer in İzmir, Türkiye. He designed and built the web app, the iPhone app and the Android app alone.",
      },
      {
        q: "What is SetupBook?",
        a: "SetupBook is a trading journal. It syncs trades from 16 platforms, shows what each mistake costs, replays trades bar by bar and has an AI coach, Setup AI, that reads the user's own trades.",
      },
      {
        q: "Does SetupBook place trades?",
        a: "No. Broker and exchange connections are read-only. SetupBook does not place orders or hold money.",
      },
      {
        q: "Where can I use SetupBook?",
        a: "On the web at setupbook.io, in 9 languages, and on Android from Google Play. The iPhone app is in App Store review.",
      },
    ],
  },
  {
    slug: "flawpin",
    name: "flawpin",
    kind: "Bug reporting tool",
    year: "2026",
    metaDescription:
      "flawpin: bug reports with a marked screenshot, console and network logs and a replay, plus a Chrome extension and an MCP server. Built by Mustafa Kahraman.",
    summary:
      "A bug reporting tool for websites. A visitor marks the problem on a screenshot, and the team gets it with console logs, failed requests, the steps and a replay. A Chrome extension lets the team report bugs from any page.",
    credit: "flawpin is made by kahraman.pro. I designed and built it alone.",
    cover: wide("flawpin", "flawpin-bug-report-to-fix", 1280, 800, "From bug to fix in one flow",
      "flawpin: mark a bug on the page, send it from the Chrome side panel and move it across the board"),
    ogImage: share("flawpin", "flawpin-bug-reporting-share", "flawpin: every bug report comes with everything needed to fix it"),
    challenge:
      "Visitors often write \"it does not work\" and nothing more. The developer then asks for the browser, the page, the steps and a screenshot, and by then the visitor has left. Many errors are never reported at all: a payment request fails or a script breaks, and people leave. Most tools for this are heavy and priced for big teams.",
    approach:
      "The widget is built with Preact inside a Shadow DOM, so it never breaks the styles of the site. It starts with a loader of about 3 kB and loads the rest only when it is needed. Each report carries the marked screenshot, console logs, network calls, the steps and a replay, and typed values and private fields are hidden in the browser before anything is sent. Auto-capture rules save a report on their own when a request fails, a script throws an error, a page is slow or someone clicks again and again. Reports of the same problem become one issue. The panel, the API and the website are one Next.js app on Firebase, and every read and write passes a permission check on the server. Gemini writes the steps to reproduce and a likely cause, and Copy for AI and an MCP server hand a report straight to a coding agent.",
    outcome:
      "flawpin is live at flawpin.com in English, Turkish, German and Spanish, with Free, Basic, Pro and Premium plans. It has an inbox, a board, share links for clients, a REST API and integrations with Slack, Discord, GitHub, Linear, Jira and webhooks. With flawpin for Chrome, testers, designers and support staff select an area or record the tab and send it as a task. The extension is in Chrome Web Store review.",
    markers: ["SCREENSHOT, LOGS AND REPLAY", "AUTO-CAPTURE FOR UNREPORTED ERRORS", "READY FOR AI CODING AGENTS"],
    facts: [
      { label: "Year", value: "2026" },
      { label: "Platforms", value: "Web widget for any site, Chrome extension" },
      { label: "Built with", value: "Next.js, TypeScript, Preact, Firebase, Gemini, Paddle" },
      { label: "Made by", value: MADE_BY },
      { label: "Status", value: "Live, extension in store review" },
    ],
    link: { href: "https://flawpin.com", label: "flawpin.com" },
    app: { category: "DeveloperApplication", os: ["Web", "Chrome"] },
    gallery: [
      {
        title: "Chrome extension",
        images: [
          wide("flawpin", "flawpin-chrome-select-and-mark", 1280, 800, "Select what is broken",
            "flawpin for Chrome: dragging over a broken part of a pricing page and marking it with a box and an arrow"),
          wide("flawpin", "flawpin-chrome-task-details", 1280, 800, "One task with all the details",
            "flawpin for Chrome side panel: a task with priority, assignee, labels, due date and browser, plus console and network logs"),
          wide("flawpin", "flawpin-chrome-record-tab", 1280, 800, "Record the bug",
            "flawpin for Chrome recording the tab with the microphone on, with pause, stop and discard buttons"),
        ],
      },
      {
        title: "Panel",
        images: [
          wide("flawpin", "flawpin-inbox", 1280, 800, "Every report in one place",
            "flawpin inbox with reports from the Chrome extension and the website widget, newest first"),
          wide("flawpin", "flawpin-board", 1280, 800, "Fix it as a team",
            "flawpin board with tasks moving from New to In progress to Resolved"),
          wide("flawpin", "flawpin-errors-and-failed-requests", 1280, 800, "Errors and failed requests",
            "flawpin report with the failed request, the JavaScript error and the steps that led to the bug"),
          wide("flawpin", "flawpin-steps-to-reproduce", 1280, 800, "The steps write themselves",
            "flawpin steps to reproduce, rebuilt from clicks, page loads and network requests"),
          wide("flawpin", "flawpin-copy-for-ai", 1280, 800, "Hand it to your AI agent",
            "flawpin Copy for AI turns a bug report into a prompt with errors, requests and steps for a coding agent"),
        ],
      },
    ],
    faq: [
      {
        q: "Who made flawpin?",
        a: "flawpin is made by Mustafa Kahraman (kahraman.pro), a software engineer in İzmir, Türkiye. He designed and built it alone.",
      },
      {
        q: "What does a flawpin report include?",
        a: "A marked screenshot, console logs, network requests, the steps before the bug and a replay of the last seconds. Typed values and private fields are hidden in the browser.",
      },
      {
        q: "Can an AI coding agent read flawpin reports?",
        a: "Yes. Copy for AI turns a report into a prompt, and the flawpin MCP server lets a coding agent read reports directly.",
      },
    ],
  },
  {
    slug: "market-hours",
    name: "Market Hours",
    kind: "Market clock, web and mobile",
    year: "2026",
    metaDescription:
      "Market Hours: a live world map and 24-hour clock of open stock exchanges and forex sessions, with alarms. Live on the web and on Google Play.",
    summary:
      "A live world map and 24-hour clock that shows which stock exchanges and forex sessions are open now. The mobile app adds alarms before each open and an economic calendar.",
    credit: "Market Hours is made by kahraman.pro. I designed and built the website and the app alone.",
    cover: cover("market-hours", "market-hours-forex-stock-market-sessions",
      "Market Hours 24-hour dial with every forex session and stock exchange, shown in your own time zone"),
    ogImage: share("market-hours", "market-hours-share", "Market Hours: every market session on one 24-hour dial"),
    challenge:
      "Markets open and close in local time, move with daylight saving time and close for holidays. Traders need to see what is open now and get an alarm before the next open.",
    approach:
      "I wrote the same market rules twice: a Next.js website with a live day and night map, and a Flutter app for iPhone, iPad and Android. Opening hours are saved in each exchange's own time zone, so daylight saving time works on its own. Holiday and half-day calendars come from a generated data set. In the app, alarms work in the background and ring on time or up to an hour early, only on trading days, with 22 sounds.",
    outcome:
      "The website is live at markethours.live in 25 languages. It covers the four forex sessions and nine stock exchanges, from NYSE and LSE to TSE, HKEX and BIST. The app, Market Hours: Forex & Stocks, adds alarms, an economic calendar with countdowns, home screen widgets and a desk mode for a phone or tablet turned on its side. The Android app is on Google Play, and the iPhone and iPad app is in App Store review.",
    markers: ["DAYLIGHT SAVING TIME BUILT IN", "ALARMS BEFORE EVERY OPEN", "LIVE DAY AND NIGHT MAP"],
    facts: [
      { label: "Year", value: "2026" },
      { label: "Platforms", value: "Web, iOS, iPadOS and Android" },
      { label: "Built with", value: "Next.js, Flutter, Firebase, RevenueCat" },
      { label: "Made by", value: MADE_BY },
      { label: "Status", value: "Web and Android live, iOS in review" },
    ],
    link: { href: "https://markethours.live", label: "markethours.live" },
    app: { category: "FinanceApplication", os: ["Web", "iOS", "iPadOS", "Android"] },
    gallery: [
      {
        title: "iPhone and Android app",
        images: [
          phone("market-hours", "market-hours-app-24-hour-dial", "Every session on one 24-hour dial",
            "Market Hours app 24-hour dial with forex sessions and 9 stock exchanges in the user's time zone"),
          phone("market-hours", "market-hours-app-open-alarms", "An alarm before every open",
            "Market Hours app alarms for BIST, LSE, XETRA and NYSE opens, 15 minutes before"),
          phone("market-hours", "market-hours-app-world-map", "The London and New York overlap, live",
            "Market Hours app world map with forex sessions, killzones and the day and night line"),
          phone("market-hours", "market-hours-app-economic-calendar", "Rate decisions, counted down",
            "Market Hours app economic calendar with impact, forecast and previous values and a countdown"),
          phone("market-hours", "market-hours-app-custom-alarm", "Your market, your minute, your sound",
            "Market Hours app new alarm screen: pick the exchange, the event, how early and the sound"),
          phone("market-hours", "market-hours-app-desk-mode", "Desk mode",
            "Market Hours app in desk mode: a full-screen dial and world map on a phone turned on its side"),
        ],
      },
      {
        title: "Tablet and large screens",
        images: [
          wide("market-hours", "market-hours-large-screen-world-map", 1920, 1080, "World map and session hours",
            "Market Hours on a large screen: world map with open markets and a session hours chart"),
          wide("market-hours", "market-hours-large-screen-session-dial", 1920, 1080, "24-hour dial",
            "Market Hours on a large screen: the 24-hour session dial next to the session hours list"),
          wide("market-hours", "market-hours-large-screen-economic-calendar", 1920, 1080, "Economic calendar",
            "Market Hours on a large screen: the economic calendar with upcoming rate decisions"),
        ],
      },
    ],
    faq: [
      {
        q: "Who made Market Hours?",
        a: "Market Hours is made by Mustafa Kahraman (kahraman.pro), a software engineer in İzmir, Türkiye. He built the website and the mobile app alone.",
      },
      {
        q: "Which markets does Market Hours show?",
        a: "The four forex sessions (Sydney, Tokyo, London and New York) and nine stock exchanges, including NYSE, LSE, TSE, HKEX and BIST.",
      },
      {
        q: "Does Market Hours handle daylight saving time?",
        a: "Yes. Opening hours are saved in each exchange's own time zone, so they change with daylight saving time on their own.",
      },
    ],
  },
  {
    slug: "prechart",
    name: "PreChart",
    kind: "AI chart analysis, mobile app",
    year: "2026",
    metaDescription:
      "PreChart: an AI app that draws support, resistance, zones and scenarios on your own chart screenshot, with prices read from the chart's axis.",
    summary:
      "A mobile app for traders. You add a screenshot of a chart, and PreChart draws support, resistance, zones and scenarios on top of it. Every price is measured from the chart's own price axis.",
    credit: "PreChart is made by kahraman.pro. I designed and built it alone.",
    cover: cover("prechart", "prechart-ai-chart-analysis",
      "PreChart: AI analysis drawn on your chart, with levels on a BTCUSDT chart and a chat about the chart"),
    ogImage: share("prechart", "prechart-share", "PreChart: AI analysis drawn on your chart"),
    challenge:
      "Most AI chart tools give a long text. Language models are also weak at reading numbers from an image, so the prices in that text can be wrong. A trader needs to see the analysis on the chart itself, with prices that match the axis, and scenarios that say when they stop being true.",
    approach:
      "The model never gives the prices. On the phone, ML Kit reads the symbol, the timeframe and the price axis, and plain Dart code fits the price scale to the axis labels. The user checks the reading, or taps two prices to set it by hand. The Gemini model only returns positions on the image, and the app turns them into prices with that scale. A Cloud Function checks the user, the plan, the daily limit and App Check, and a validator rejects levels that do not agree and any buy or sell call. The image is sent only after the user agrees, and it is not stored.",
    outcome:
      "You add a chart from the gallery, the camera, the clipboard or the share menu, hide private details, confirm the reading and turn layers on and off: levels, zones, patterns and structure. Each analysis has at least two scenarios and an invalidation line, and you can ask follow-up questions in chat. There is also a risk calculator, a trade journal, a watchlist and crypto price alerts. It works in 20 languages with credits or a Pro plan. PreChart: Chart Analysis AI is in App Store and Google Play review.",
    markers: ["PRICES FROM THE AXIS, NOT THE MODEL", "ANALYSIS DRAWN ON YOUR CHART", "SCENARIOS, NOT TRADE CALLS"],
    facts: [
      { label: "Year", value: "2026" },
      { label: "Platforms", value: "iOS, iPadOS and Android" },
      { label: "Built with", value: "Flutter, Firebase, Gemini, ML Kit, RevenueCat" },
      { label: "Made by", value: MADE_BY },
      { label: "Status", value: "In store review" },
    ],
    app: { category: "FinanceApplication", os: ["iOS", "iPadOS", "Android"] },
    gallery: [
      {
        title: "iPhone and Android app",
        images: [
          phone("prechart", "prechart-levels-on-your-chart", "Levels drawn on your chart",
            "PreChart app drawing resistance, supply, invalidation and support levels on a BTCUSDT 4 hour chart"),
          phone("prechart", "prechart-prices-from-the-axis", "Prices from your axis",
            "PreChart reading check: the symbol, timeframe and price axis read on the phone for the user to confirm"),
          phone("prechart", "prechart-scenarios-not-signals", "Scenarios, not signals",
            "PreChart analysis with two conditional scenarios and a clear invalidation level"),
          phone("prechart", "prechart-chat-about-a-level", "Ask about any level",
            "PreChart chat answer about a resistance level, with a button that highlights it on the chart"),
          phone("prechart", "prechart-layers", "Layers on, layers off",
            "PreChart layer buttons for levels, zones, patterns and structure"),
          phone("prechart", "prechart-stocks-crypto-forex-gold", "Stocks, crypto, forex and gold",
            "PreChart works on chart screenshots of stocks, crypto, forex and gold from any charting app"),
          phone("prechart", "prechart-risk-calculator", "Size the risk before the trade",
            "PreChart risk calculator with entry, stop, stop distance and risk per trade"),
          phone("prechart", "prechart-history-on-your-phone", "Your charts stay on your phone",
            "PreChart keeps the analysis history on the phone, with no ads, in 20 languages"),
        ],
      },
    ],
    faq: [
      {
        q: "Who made PreChart?",
        a: "PreChart is made by Mustafa Kahraman (kahraman.pro), a software engineer in İzmir, Türkiye. He designed and built it alone.",
      },
      {
        q: "Where do the prices in a PreChart analysis come from?",
        a: "From the chart's own price axis. The app reads the axis on the phone and the user confirms it. The AI model only marks positions on the image.",
      },
      {
        q: "Does PreChart give buy or sell signals?",
        a: "No. Every analysis gives at least two conditional scenarios and an invalidation level. PreChart is an analysis and learning tool, not investment advice.",
      },
    ],
  },
  {
    slug: "passport-ai",
    name: "Passport AI",
    kind: "AI photo app, mobile",
    year: "2026",
    metaDescription:
      "Passport AI turns a selfie into a passport, visa or ID photo for 250 countries, with a face check on the phone and print-ready files.",
    summary:
      "An app that turns a selfie into a passport, visa, ID or driver license photo for 250 countries. The face check runs on the phone, then a Gemini image model sets the background, the outfit and light retouching.",
    credit: "Passport AI is made by kahraman.pro. I designed and built it alone.",
    cover: cover("passport-ai", "passport-ai-id-and-visa-photo",
      "Passport AI: a selfie turned into a passport photo, with baby, cat and child examples"),
    ogImage: share("passport-ai", "passport-ai-share", "Passport AI: selfie in, passport, visa and ID photo out"),
    challenge:
      "An ID photo can be rejected for small things: bad light, a tilted head, the wrong background or a size that is a little off. The app had to find these problems before the user spends credits, and return a photo at the exact size of the chosen document.",
    approach:
      "The face check runs on the phone with Apple Vision and Google ML Kit, together with checks for light and sharpness. Nothing is uploaded until the user asks. Then a Cloud Function takes the credits, asks a Gemini image model to apply the chosen style and crops the result to the document size. Credits are kept in a ledger on the server, and they come back if a photo fails.",
    outcome:
      "Passport AI: ID & Visa Photo covers 250 countries and territories: passports, visas, ID cards, driver licenses, green cards and residence permits. Photos are saved as JPEG, PNG, a 4x6 inch print sheet or an A4 PDF with cut marks. There are modes for babies, children and pets, and the app has no ads. It is in App Store and Google Play review.",
    markers: ["FACE CHECK ON THE PHONE", "RULES OF 250 COUNTRIES", "NO ADS"],
    facts: [
      { label: "Year", value: "2026" },
      { label: "Platforms", value: "iOS, iPadOS and Android" },
      { label: "Built with", value: "Flutter, Firebase, Gemini, ML Kit, RevenueCat" },
      { label: "Made by", value: MADE_BY },
      { label: "Status", value: "In store review" },
    ],
    app: { category: "PhotographyApplication", os: ["iOS", "iPadOS", "Android"] },
    gallery: [
      {
        title: "iPhone and Android app",
        images: [
          phone("passport-ai", "passport-ai-selfie-to-passport-photo", "Selfie in, passport photo out",
            "Passport AI turns a selfie into a passport, visa and ID photo, shown next to a sample passport"),
          phone("passport-ai", "passport-ai-rules-of-250-countries", "The rules of 250 countries",
            "Passport AI document picker with the size, head height and background rules of each country"),
          phone("passport-ai", "passport-ai-face-check", "Face check in seconds",
            "Passport AI face check on the phone for head size, tilt, eyes and light"),
          phone("passport-ai", "passport-ai-background-outfit-retouch", "Backdrop, outfit, retouch",
            "Passport AI style step: framing, background colour, outfit and light retouching"),
          phone("passport-ai", "passport-ai-before-and-after", "Ready for the form",
            "Passport AI before and after: a photo taken anywhere turned into a UK passport photo"),
          phone("passport-ai", "passport-ai-babies-kids-pets", "Babies, kids and pets too",
            "Passport AI photos of a baby, a child and a cat, with hands and car seats removed"),
          phone("passport-ai", "passport-ai-upload-or-print", "Upload it or print it",
            "Passport AI export options: JPEG, transparent PNG, a 10 x 15 cm print sheet or an A4 PDF with cut marks"),
          phone("passport-ai", "passport-ai-no-ads", "No ads, no studio, no queue",
            "Passport AI photo library with passport, visa and ID photos, no ads"),
        ],
      },
    ],
    faq: [
      {
        q: "Who made Passport AI?",
        a: "Passport AI is made by Mustafa Kahraman (kahraman.pro), a software engineer in İzmir, Türkiye. He designed and built it alone.",
      },
      {
        q: "Which documents does Passport AI support?",
        a: "Passports, visas, ID cards, driver licenses, green cards, residence permits and more, with the size and background rules of 250 countries and territories.",
      },
      {
        q: "Is the face checked before the photo is made?",
        a: "Yes. Head size, tilt, eyes and light are checked on the phone before anything is uploaded or any credits are used.",
      },
    ],
  },
  {
    slug: "english-vocabulary",
    name: "English Vocabulary",
    kind: "Language learning, mobile app",
    year: "2026",
    metaDescription:
      "English Vocabulary: flashcards for the 8,130 most common English words, A1 to C2, with audio, 17 word games and reviews in 24 languages.",
    summary:
      "A flashcard app for the 8,130 most common English words, from A1 to C2. Every word has audio, an example and a translation in 24 languages, with 17 word games and reviews that come back at the right time.",
    credit: "English Vocabulary is made by kahraman.pro. I designed and built it alone.",
    cover: cover("english-vocabulary", "english-vocabulary-8000-words",
      "English Vocabulary: the 8,000 most common English words, with word cards and a cat mascot"),
    ogImage: share("english-vocabulary", "english-vocabulary-share", "English Vocabulary: the 8,000 most common English words"),
    challenge:
      "Learning words should take a few minutes a day, in your own language, with every word spoken out loud and nothing to set up first.",
    approach:
      "One Flutter codebase for iPhone, iPad and Android. You swipe cards: right if you know the word, left to review it later. Every word and every example has audio. A short level test at the start skips the words you already know. Words come back after 1, 2, 4, 7, 15 and 30 days, and a wrong answer starts the word again. Firebase handles sign-in and sync, and the learning rules are plain, tested code.",
    outcome:
      "English Vocabulary: 8000 Words has a level test, 17 games (9 for reading and 8 for listening), 44 topic decks, a weekly goal, streaks, badges and a word-of-the-day widget. You can start without an account, and there are no ads. It is in App Store and Google Play review.",
    markers: ["SPACED REPETITION", "17 WORD GAMES", "24 LANGUAGES"],
    facts: [
      { label: "Year", value: "2026" },
      { label: "Platforms", value: "iOS, iPadOS and Android" },
      { label: "Built with", value: "Flutter, Firebase, RevenueCat" },
      { label: "Made by", value: MADE_BY },
      { label: "Status", value: "In store review" },
    ],
    app: { category: "EducationalApplication", os: ["iOS", "iPadOS", "Android"] },
    gallery: [
      {
        title: "iPhone and Android app",
        images: [
          phone("english-vocabulary", "english-vocabulary-swipe-cards", "The 8,000 most common words",
            "English Vocabulary swipe card for a word, with review and got it buttons"),
          phone("english-vocabulary", "english-vocabulary-24-languages", "Every word in your language",
            "English Vocabulary word card with native audio, IPA and an example, translated into 24 languages"),
          phone("english-vocabulary", "english-vocabulary-level-test", "Start at your level",
            "English Vocabulary level test result with known words for each level from A1 to C2"),
          phone("english-vocabulary", "english-vocabulary-17-games", "17 games that make words stick",
            "English Vocabulary practice screen with 9 reading games and 8 listening games"),
          phone("english-vocabulary", "english-vocabulary-sentence-builder", "Hear it, spell it, use it",
            "English Vocabulary sentence builder game with dictation, sound-alike and spelling games"),
          phone("english-vocabulary", "english-vocabulary-spaced-repetition", "Back right before you forget",
            "English Vocabulary review: words come back after 1, 2, 4, 7, 15 and 30 days"),
          phone("english-vocabulary", "english-vocabulary-44-topics", "44 topics for your goal",
            "English Vocabulary topic decks for travel, work, health, technology, food and more"),
          phone("english-vocabulary", "english-vocabulary-progress", "Watch your progress grow",
            "English Vocabulary statistics with a daily streak, badges and learned words"),
        ],
      },
    ],
    faq: [
      {
        q: "Who made English Vocabulary?",
        a: "English Vocabulary is made by Mustafa Kahraman (kahraman.pro), a software engineer in İzmir, Türkiye. He designed and built it alone.",
      },
      {
        q: "How many words does English Vocabulary teach?",
        a: "The 8,130 most common English words, from A1 to C2. Each word has audio, an example sentence and a translation in 24 languages.",
      },
      {
        q: "How does the review work?",
        a: "Words you learn come back after 1, 2, 4, 7, 15 and 30 days. A wrong answer starts the word again.",
      },
    ],
  },
  {
    slug: "retail-ecommerce",
    name: "Retail ecommerce",
    kind: "Software for retail brands",
    year: "2023 to 2026",
    metaDescription:
      "Stores, backend services, 15+ integrations and a move of 8 sites to microservices for 15 retail brands with about 3M monthly visits.",
    summary:
      "Three years of stores, backend services, integrations and platform moves for 15 retail and corporate brands at Proje Yazılım, Istanbul. About 3M monthly visits in total, including Suwen (1M+ members) and İpekyol ($20K+ daily sales).",
    challenge:
      "Retail brands sell through their own store, marketplaces and ad platforms at the same time, and campaigns bring sudden traffic. The systems behind them had to share data without people typing it again, show sales and campaigns in real time and stay fast on the busiest days. Several brands also ran on old sites that were hard to change.",
    approach:
      "I worked across the whole system, from backend services to the pages customers see. I built data services that keep 50K+ products in sync across every sales and ad channel, connected 15+ third-party APIs for marketplaces, tracking, analytics and marketing tools, and built a message template system that 15 brands used to run email and SMS campaigns on their own. I also helped move 8 old brand sites to microservices with a new component-based frontend. I owned tasks from start to finish, reviewed code and shipped through CI/CD, working with product managers, designers and brand teams.",
    outcome:
      "Product data now moves on its own, with about 60% less manual work. Marketing teams follow sales and campaigns in real time and send campaign messages without a developer. On the brand stores I worked on, LCP went from 3.8 s to 1.5 s and the mobile Lighthouse score from 52 to 86.",
    markers: ["15 BRANDS, 3M MONTHLY VISITS", "8 SITES MOVED TO MICROSERVICES", "LCP 3.8 S → 1.5 S"],
    facts: [
      { label: "Years", value: "2023 to 2026" },
      { label: "Brands", value: "New Balance, Vitra, Arçelik, İpekyol, Suwen and 10 more" },
      { label: "Scope", value: "Backend services, integrations, frontend, performance" },
      { label: "My role", value: "Software engineer" },
      { label: "Where", value: "Proje Yazılım, Istanbul" },
    ],
    gallery: [],
    faq: [
      {
        q: "Which brands did Mustafa Kahraman work for?",
        a: "15 retail and corporate brands at Proje Yazılım in Istanbul, including New Balance, Vitra, Arçelik, İpekyol and Suwen.",
      },
      {
        q: "What changed for the brands?",
        a: "Product data for 50K+ products syncs on its own, with about 60% less manual work. LCP went from 3.8 s to 1.5 s and mobile Lighthouse from 52 to 86.",
      },
    ],
  },
];

/** Products I own and run, newest first: the home page shows these. */
export const products = projects.filter((p) => p.app);

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);

/** Every image of a project, cover first. */
export const projectImages = (p: Project): Img[] => [
  ...(p.cover ? [p.cover] : []),
  ...p.gallery.flatMap((g) => g.images),
];
