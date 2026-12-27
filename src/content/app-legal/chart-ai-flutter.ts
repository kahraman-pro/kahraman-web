import {
  acceptableUseSection, accountSection, appleSection, availabilitySection, changesSection, childrenSection, contactSection,
  deletionSections, disclaimerSection, docPath, generalSection, googlePlaySection, ipSection, lawSection, legalBasesSection,
  liabilitySection, licenseSection, mailtoLink, noSelling, privacyIntro, processorsSection, refundsSection, rightsSection,
  securitySection, subscriptionSection, supportSections, termsChangesSection, termsContactSection, termsIntro,
  terminationSection, thirdPartySection, transfersSection, EMAIL,
  type App,
} from './shared';

const app: App = {
  repo: 'chart-ai-flutter',
  // The case study (src/content/work.ts slug) that links to these documents.
  project: 'prechart',
  name: 'PreChart',
  platforms: 'iOS and Android',
  updated: '2026-12-27',
};

app.privacy = [
  privacyIntro(app, 'PreChart reads a screenshot of your own chart and draws the analysis on top of it. Because the chart image is sent to an AI service, this policy explains exactly when that happens and what is kept.'),
  {
    heading: 'Your charts',
    body: `**Your charts stay on your phone unless you turn on cloud history.** The chart image you analyzed, the analysis result and your chat with the app are saved on your device, in the app's storage, until you delete them. We keep a copy on our server only if you turn on cloud history, described below. It is off by default.

**The chart is read on your phone first.** Before anything is sent, the app reads the symbol, timeframe and price axis on the device with Google's ML Kit text recognition, and calculates the price scale itself. You confirm or correct that reading. Image information such as location (EXIF) is removed from the copy that is prepared for analysis.

**The image is sent for analysis only with your consent.** When you ask for an analysis, a reduced copy (at most 1600 pixels on its longest side) of the image you approved, after your crop and any areas you hid, is sent to our server function and from there to Google's Gemini API, which returns the levels, zones and scenarios. If you add charts of other timeframes, those images are sent the same way. You give this permission in one of two ways: if you use the app without an account, on a consent screen before the first analysis; if you sign in or link an account (Apple, Google or email), by continuing from the sign-in screen, which says that your chart is sent to Google Gemini for analysis. Some app versions show the consent screen in both cases. To produce the answer, images are processed in memory and are **not stored** by us afterwards; our servers don't write them to logs. A copy is stored on our server only if you use cloud history.

**What goes with the image.** The symbol, timeframe and market you confirmed, the analysis style, tone and language you chose, your own checklist rules, and your trader profile if you filled it in (trading style, direction preference and your note). When you chat about a chart, the app sends the analysis, the conversation so far, your message, the prices of the levels and any levels you drew. These are used only to produce that answer and aren't stored on our servers, except for the analyses and chats you save with cloud history.

**You can withdraw consent** at any time in **Settings › Data and privacy**. New analyses are then unavailable, and your existing history is kept. Cloud history has its own switch on the same screen.

**Hide what is private.** The crop screen lets you cut the picture down and cover details such as an account number, balance or name before it is sent. Please do that: anything left visible in the image is sent to the AI service. For the same reason, don't put personal details in your profile note or chat messages.`,
  },
  {
    heading: 'Cloud history (optional)',
    body: `Cloud history saves your analyses to your PreChart account, so you can see them on every phone you sign in on. It is available in app versions that show **Cloud history** in **Settings › Data and privacy**, and it needs a linked account (Apple, Google or email).

**Nothing is saved to the cloud until you turn it on.** The app asks you to confirm first. The choice applies to your account: another phone that signs in to the same account saves its new analyses there too.

**What is stored.** For each analysis: the chart image you approved (after your crop, with the areas you hid covered and without location information), the symbol, timeframe, price scale and analysis result, your tags, the outcome you marked, the chat about it with your ratings, and the dates. Anything still visible in the image or written in the chat is stored with it.

**Analyses made before you turned it on** stay on your phone only, unless you choose to add them. The app asks about them separately.

**What is not stored there.** Your trade journal, watchlist, rules, trader profile and preferences are not part of cloud history.

**Who can see it.** Anyone signed in to your account can see the history saved in it, so don't share your sign-in details. We use this data only to show your history on your phones, and we don't look at it unless it is needed for support or operations. It is not used to train AI models.

**Turning it off or deleting.** Turning cloud history off deletes the copy on our server; analyses already on your phones stay there. Deleting an analysis removes it from our server and from your other phones the next time they connect. If you delete while offline, the server copy is deleted when your phone is back online. When you sign out, analyses that are saved to your account are removed from that phone and come back when you sign in again.`,
  },
  {
    heading: 'Other data we collect',
    body: `**Anonymous ID and account.** You can use the app without signing up: it creates an anonymous ID (Firebase Authentication). If you choose to link an account, we also store the sign-in method and the email address, using Apple, Google, or your email address with a password or with a sign-in link we email you. Passwords are handled by Firebase Authentication; we never see them, or your Apple or Google password.

**Usage counters.** Our server records how many analyses and chat messages your ID has used and the credits they cost, and how much AI processing (tokens) they used, to charge credits correctly, prevent abuse and manage costs. Short-lived rate-limit records protect the service from bursts of requests.

**Plan and credits.** Your plan and its renewal status, through RevenueCat, and your credit balance (your plan's allowance for the current period and the credits you bought or got for free), stored on our server under your user ID. Payment details stay with Apple or Google; we never receive card numbers.

**Price alerts.** For each alert you set: the symbol and market, the price, whether it triggers above or below it, its name (for example “upper resistance”), the analysis it came from, the app language, and when and at what price it triggered.

**Notifications.** If you allow notifications, a push token for your device (Firebase Cloud Messaging), the platform (iOS or Android) and the app language, stored under your user ID so we can send your price alerts. Turning price alerts off in **Settings › Notifications** removes the token from our server.

**Live prices.** For the watchlist, alerts and the live price on an analysis, the app sends the symbols to our server, which fetches the price from Binance's public market data API and keeps a short cache per symbol, not linked to you. Only crypto pairs are supported for now; forex, stock and index prices are not available.

**Support requests.** If you write to us from the in-app support form, we receive the topic, your message, the email address you want the reply sent to, and details that help us answer: app version, operating system, device model, language, your plan, your user ID and, if you choose to include it, the ID of your last analysis. We use them only to answer your request.

**Reports.** If you report an analysis or a chat answer that looks wrong, we receive the reason, your note, a short text summary of the output and the analysis ID. The image is not sent.

**Usage and crash logs.** Firebase Analytics records a few events (for example that a chart was added, a reading was confirmed or corrected, an analysis was shown or failed, the paywall was shown), and Crashlytics records crashes (device model, app version, error details). They don't contain your chart images or chat text.

**App integrity.** Firebase App Check (Play Integrity on Android, App Attest or DeviceCheck on iOS) checks that requests come from the genuine app.

**Server logs.** Our server functions log errors and timings with your user ID, never the image or chat text.

The app has no advertising. Camera and photo library access are used only when you take or pick a chart.`,
  },
  {
    heading: 'What stays on your device',
    body: `These features work on your phone, and their data is stored only there. Apart from the uses named here, we don't receive it or back it up:

- your analysis history, charts and chats, tags and the outcomes you mark, unless you turn on cloud history;
- the trade journal and paper trades, including trades you import or export as CSV;
- your watchlist (only the symbols are sent to our server to get prices);
- statistics and coaching, calculated on the device from your history and journal;
- the calculators (risk, pip, lot, liquidation, breakeven, Fibonacci);
- academy progress: lessons done, quiz results, XP and streak;
- prop firm rules, your checklist rules, your trader profile and AI settings, and your preferences such as language and theme.

**Widgets and Live Activities.** If you add the PreChart home screen widget (iOS and Android), the app saves the symbol, timeframe, direction and a short summary of your latest analysis in storage on your phone that the widget reads. If you pin a live price to the lock screen (a Live Activity on iOS, an ongoing notification on Android), it shows the symbol and its latest price, updated while the app is open. Nothing is sent to us to display them.`,
  },
  {
    heading: 'How we use it',
    body: `- To produce the analysis and answer your questions about a chart.
- To save your history to your account and show it on your phones, if you turn on cloud history.
- To show live prices and send the price alerts you set.
- To manage your credits and your plan's allowance, and keep the service secure.
- To verify your subscription and purchases and give you access to Pro.
- To find and fix crashes and improve the app, and to review analyses you report.
- To answer your support requests.`,
  },
  legalBasesSection([
    `**Contract** — to provide the service you asked for: the analysis, chat, live prices, price alerts, cloud history if you turn it on, your plan and credits, as described in the [terms](${docPath('terms', app)}).`,
    '**Explicit consent** — for sending your chart image to the AI service. You give it on the in-app consent screen or when you sign in, and can withdraw it in Settings › Data and privacy.',
    '**Consent** — for push notifications, which you can turn off in the app or in your device settings.',
    '**Legitimate interests** — to keep the service secure, prevent abuse, measure stability and costs, improve the app and answer support requests. You can object at any time.',
    '**Legal obligation** — to keep purchase records required by tax and accounting law and to answer lawful requests.',
  ]),
  noSelling('- We don\'t store your chart images unless you turn on cloud history, and we never use them to train AI models. Google processes the images sent for analysis under its paid Gemini API terms, which don\'t allow it to use them to train its models.'),
  processorsSection([
    { name: 'Google Gemini API', role: 'reads the chart image you approve and produces the analysis and chat answers', data: 'Google LLC' },
    { name: 'Google Firebase / Google Cloud', role: 'sign-in (Authentication), database for usage counters, credits, price alerts, device tokens, reports, support requests and, if you turn it on, your cloud history (Cloud Firestore), server functions (Cloud Functions), push notifications (Cloud Messaging), App Check, Remote Config, Analytics and Crashlytics', data: 'Google LLC / Google Ireland Ltd.' },
    { name: 'RevenueCat', role: 'manages subscriptions, credit pack purchases and plan status', data: 'RevenueCat, Inc., USA' },
    { name: 'Apple and Google', role: 'sign-in with Apple or Google if you link an account, delivery of push notifications, and payment for plans and credit packs bought in the App Store or Google Play' },
  ], 'Live crypto prices come from **Binance**\'s public market data API. Our server asks it only for the price of a symbol; no data about you is sent to it.'),
  transfersSection('Our server functions and database are hosted by Google Cloud in the European Union (Belgium, europe-west1). The chart image you send is processed by Google\'s Gemini API, and Firebase and RevenueCat may process data in the United States and other countries where they operate.'),
  {
    heading: 'How long we keep it',
    body: `- **Chart images, analyses, chats and everything else on your device**: until you delete them or the app. Without cloud history, we don't keep the image on our servers after the answer is produced.
- **Cloud history** (if you turn it on): until you delete the analyses, turn cloud history off or delete your account. The server copy is then deleted right away; with a large history this can take a few minutes.
- **Usage counters, plan records and credit balance**: until you delete your account.
- **Price alerts**: until you delete them or your account. Alerts that have triggered stay in your list until you delete them.
- **Push tokens**: until you turn price alert notifications off, the token stops working, or you delete your account.
- **Support requests and reports**: up to 24 months after we handle them. If you delete your account, they are unlinked from it.
- **Purchase records**: as long as tax and accounting law requires (Apple, Google and RevenueCat keep their own records under their policies).
- **Analytics and crash logs**: for the standard retention period of Firebase.
- **Server logs**: up to 30 days.`,
  },
  rightsSection(app, `In the app you can export your analyses as a file, delete them and turn cloud history on or off in **Settings › Data and privacy**, delete price alerts in **My alerts**, and delete your account in **Settings › Account › Delete account** ([how](${docPath('delete-account', app)})). To get a copy of the data we hold on our servers, or to use any other right, email us.`),
  securitySection('The AI service and price data are reached only through our server functions, which check your ID, your plan and App Check; no AI key is stored in the app, and the app can\'t read our database directly.'),
  childrenSection(18),
  {
    heading: 'Not investment advice',
    body: 'PreChart describes the chart you give it. It does not give buy or sell signals, price targets or personal investment advice, and what it shows, including live prices and price alerts, is not a recommendation.',
  },
  changesSection(),
  contactSection(app),
];

app.terms = [
  termsIntro(app, 18),
  licenseSection(),
  accountSection('You can use PreChart without signing up, with an anonymous ID. Your credits and alerts are tied to that ID: if you delete the app or sign out before linking an account (Apple, Google or email), we can\'t restore them. A subscription can be brought back with “Restore purchases” using the same store account.'),
  subscriptionSection(app, {
    plans: 'PreChart runs on **credits** (see below). The free plan includes no credits. **PreChart Pro** is an auto-renewing subscription, offered weekly, monthly, every 6 months or yearly, that includes a credit allowance: **50 credits per week** on the weekly plan, and **200 credits per month** on the monthly, 6-month and yearly plans. You can also buy one-time **credit packs**, with or without Pro. Plans, credit packs, their prices and what they include are shown in the app before you buy.',
    extra: 'Only the 6-month and yearly plans include a **3-day free trial**, which comes with 25 credits; the weekly and monthly plans have none. A free trial is available once per subscriber.',
  }),
  {
    heading: 'Credits',
    body: `- Credits are spent when you use the AI: **a chart analysis costs 5 credits**, each extra timeframe chart added to it **2 more credits**, and **each chat question 1 credit**. The cost is shown in the app. Requests that fail are not charged.
- **Plan allowance.** Your subscription's credits are renewed at the start of each billing period (each week on the weekly plan, each month on the monthly, 6-month and yearly plans). Unused allowance doesn't roll over: it ends when the period or the plan ends. The allowance is used before your purchased credits.
- **Credit packs** (25, 100 or 300 credits) are one-time purchases made through Apple or Google and processed by RevenueCat. They don't renew. **Purchased credits never expire** while your account exists.
- Your balance is kept on our server under your PreChart account.
- Credits have no cash value and can't be sold, transferred to another account or exchanged for money.
- Credits are tied to your PreChart account, not to your store account, so “Restore purchases” doesn't bring them back. If you use the app anonymously and delete it or sign out without linking an account, your credits can be lost. Deleting your account deletes your remaining credits.
- Refunds for credit packs follow Apple's and Google's refund policies. If a payment is refunded or reversed, we may remove the credits it added. We may correct balances that are wrong because of an error or abuse.`,
  },
  refundsSection(),
  {
    heading: 'Not investment advice',
    body: `PreChart uses AI to describe the chart image you upload and draws the result on top of your chart. It shows levels, zones and conditional scenarios for information and learning. **Nothing in the app is a buy or sell signal, a price target or personal investment advice**, and it does not take your finances or goals into account. You alone are responsible for your trading and investment decisions. Trading carries a risk of loss.

The analysis can be wrong or incomplete. Check the reading of the symbol, timeframe and price axis before you analyze, and check every level against your own chart.`,
  },
  {
    heading: 'Live prices and price alerts',
    body: `Live prices come from a third-party market data source through our server and are provided on a best-effort basis: they can be delayed, differ from your broker's prices or be unavailable. Only crypto pairs are supported for now.

Price alerts are checked about once a minute and sent as push notifications. Delivery depends on the data source, our servers, Apple's and Google's notification services and your phone's settings (notification permission, battery saving, connectivity), so **we don't guarantee that an alert arrives on time or at all**. A price alert tells you that a level you chose was crossed; it is not a signal to trade. Don't rely on the app alone for time-critical decisions.`,
  },
  {
    heading: 'Your charts',
    body: 'You keep all rights to the charts you add and to the analyses made from them. You give us a limited license to process the image you approve only to produce the answer you asked for and, if you turn on cloud history, to store it with its analysis and chat in your account and show it on your phones. You confirm that you have the right to use every image you add, and that you have hidden any personal data of others that you do not want processed.',
  },
  {
    heading: 'Cloud history',
    body: `Cloud history is optional and saves your analyses to your account, as described in the [privacy policy](${docPath('privacy', app)}). An account can hold up to 1,000 analyses; analyses above that limit stay on your phone only. It is a convenience, not a backup service, so export anything you can't afford to lose. Turning it off or deleting your account permanently deletes the server copy.`,
  },
  acceptableUseSection([
    'send images that contain other people\'s personal data or account details without their permission',
    'send automated or bulk requests, or work around the credit system',
    'use the app to present its output as advice from a licensed adviser, or to sell it as such',
  ]),
  ipSection(),
  availabilitySection(),
  thirdPartySection('Apple, Google, Firebase, the Google Gemini API, Binance\'s market data and RevenueCat'),
  disclaimerSection('In particular, we don\'t warrant that an analysis, a live price or a price alert is accurate, complete or on time, or that it will lead to any result.'),
  liabilitySection('To the extent the law permits, we accept no liability for losses arising from decisions made on the basis of an analysis, a live price or a price alert, or from an alert that arrives late or not at all.'),
  terminationSection(app),
  appleSection(),
  googlePlaySection(),
  lawSection(),
  termsChangesSection(),
  generalSection(),
  termsContactSection(app),
];

app['delete-account'] = deletionSections(app, {
  steps: [
    'Open **Settings** and go to **Account**.',
    'Tap **Delete account** and read what will be deleted.',
    'Type **DELETE** to confirm and tap **Permanently delete account**.',
  ],
  beforeYouGo: 'Cancel an active plan in the App Store or Google Play first. Your analyses, chats and journal are erased too, on this phone and in your cloud history, so export anything you want to keep (analyses in **Settings › Data and privacy › Export my data**, trades from the journal as CSV). Remaining credits are deleted with the account and can\'t be moved to another account.',
  deleted: [
    'Your account: the anonymous ID and, if you linked one, the email address and sign-in methods.',
    'Your usage counters (including AI usage counts), your plan records and your credit balance on our servers.',
    'Your cloud history, if you turned it on: the analyses, chart images and chats saved on our server.',
    'Your price alerts and the push tokens of your devices.',
    'On this phone: your analysis history and chats, journal, watchlist, rules, trader profile, academy progress and settings.',
  ],
  kept: [
    '**Subscriptions and purchase records.** Apple, Google and RevenueCat keep the transaction history they need for billing, refunds and tax law. Deleting your account doesn\'t cancel a plan.',
    '**Support requests and reports** you sent, unlinked from your account (your user ID is removed), up to 24 months after we handled them. A support request still contains the message and the reply email you gave; ask us by email to delete it sooner.',
    '**Analytics and crash logs**, which are not linked to your name, for the standard Firebase retention period.',
    '**Server logs**, up to 30 days.',
    '**Other copies** you made, such as exported files or shared images, and a home screen widget\'s last content, until you delete them or the app.',
  ],
  timing: 'Deleting in the app takes effect immediately and can\'t be undone. For security, our sign-in provider may refuse to delete an account you haven\'t signed in to recently; if your account still shows as linked after deleting, sign in again and repeat, or email us. Requests by email are completed within 30 days. Uninstalling the app does not delete your account.',
  partial: 'To remove your history but keep your account, plan and credits, delete single analyses from your history, or use **Delete all analyses** in **Settings › Data and privacy**, which clears the analysis history and chats on this phone together with the journal and watchlist. If cloud history is on, deleting one analysis or all of them also deletes them from our server and your other phones. To delete only the server copy, turn **Cloud history** off on the same screen. Price alerts can be deleted one by one in **My alerts**.',
});

app.support = supportSections(app, {
  intro: 'Something wrong with an analysis, your plan or credits? Use the support form in **Settings › Help and feedback** (it adds your app version, device and plan so we can help faster), use the report button on the analysis screen, or email us.',
  faqs: [
    {
      q: 'How PreChart works',
      a: 'Add a screenshot of your chart, crop it and hide anything private. The app reads the symbol, timeframe and price axis on your phone and asks you to confirm them. With your consent, the cropped image goes to the AI, and the levels, zones and scenarios are drawn on top of your chart. Then you can ask questions about it in the chat. It describes the chart; it isn\'t investment advice.',
    },
    {
      q: 'Credits and plans',
      a: 'Everything runs on credits: a chart analysis costs 5 credits, each extra timeframe chart 2 more, and each chat question 1. Failed requests aren\'t charged. The free plan includes no credits. PreChart Pro includes 50 credits a week (weekly plan) or 200 credits a month (monthly, 6-month and yearly plans); the allowance refills at the start of each billing period and unused allowance doesn\'t carry over. Only the 6-month and yearly plans have a 3-day free trial, with 25 credits.',
    },
    {
      q: 'Buying credits',
      a: 'Credit packs (25, 100 or 300 credits) are one-time purchases, with or without Pro. Your plan\'s allowance is used first, then purchased credits. Purchased credits never expire, have no cash value and are tied to your PreChart account, not to your store account, so “Restore purchases” doesn\'t bring them back. If you use the app without an account, link Apple, Google or email in **Settings › Account** to keep your credits when you change phones or reinstall.',
    },
    {
      q: 'Seeing my history on another phone',
      a: 'Your analyses stay on your phone unless you turn on **Cloud history** in **Settings › Data and privacy** (if you don\'t see it, your app version doesn\'t have it yet). It needs a linked account. Once it is on, sign in to the same account on the other phone and your analyses appear there. Turning it off deletes the copy on our server and keeps the analyses on your phone.',
    },
    {
      q: 'Live prices and price alerts',
      a: 'Live prices are available for crypto pairs only for now. To set an alert, tap a level on an analysis and choose **Set alert**; manage your alerts in **My alerts**. The free plan allows 2 active alerts, Pro 20. Allow notifications for PreChart and keep price alerts on in **Settings › Notifications**. Alerts are checked about once a minute and can arrive late, so don\'t rely on them alone.',
    },
    {
      q: 'Widgets and the lock screen',
      a: 'Add the PreChart widget from your home screen\'s widget list; it shows your latest analysis. On an analysis, tap the lock icon next to the live price to show it on the lock screen (a Live Activity on iPhone, an ongoing notification on Android). It updates while the app is open.',
    },
    {
      q: 'The app read my chart wrongly',
      a: 'On the reading check screen you can correct the symbol and timeframe by hand. If the price axis could not be read, tap **Calibrate** and tap two prices on the chart. Use a screenshot that shows the whole price axis on the right.',
    },
    {
      q: 'An analysis looks wrong',
      a: `Use the report button on the analysis screen, or email ${mailtoLink(EMAIL, `${app.name}: analysis looks wrong`)} with a screenshot. The analysis is a description of your chart, not advice, so always check it against the chart yourself.`,
    },
    {
      q: 'Hiding private details',
      a: 'On the **Crop and check** screen, cut the picture down to the chart and price axis, and use **Hide info** to cover an account number, balance or name before you continue.',
    },
  ],
});

export default app;
