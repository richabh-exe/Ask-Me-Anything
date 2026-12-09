# One-time setup: the switches only you can flip

The code for every item below is already in the app. Each step here is a setting in an account that only you can sign in to, and each takes a few minutes.

## Vercel Analytics and Speed Insights

**Done on 30 October 2026.** Both are switched on for **ask-me-anything**, and the production build loads their scripts. Read them in Vercel → **ask-me-anything** → **Analytics** and **Speed Insights**.

Neither uses cookies, so no cookie banner is needed. Vercel Web Analytics shows UTM parameters, so the tagged links in [utm-links.md](./utm-links.md) show up by campaign. On the Hobby plan, check Vercel's current event limits and its non-commercial-use terms; move to Pro before any paid feature launches, as the playbook notes.

## PostHog

**Done on 30 October 2026.** The project runs on PostHog's US cloud, and the production build loads it with the privacy settings in `lib/analytics.ts`.

- **Discard client IP data** is on. Askers' events already carry no browser ID, cookie or person, and this keeps IP addresses out of PostHog too. PostHog still works out country and city before it discards the IP, so the city split in [paid-ads-test.md](./paid-ads-test.md) still works.
- `NEXT_PUBLIC_POSTHOG_KEY` and `NEXT_PUBLIC_POSTHOG_HOST` are set for **Production only**. Preview deploys have no key, so they never load PostHog, and test clicks never mix with real numbers. Without the key, the app simply skips PostHog.
- The [Poocho launch dashboard](https://us.posthog.com/project/698222/dashboard/2280231) is pinned in the project. It stays empty until real visitors arrive.
- **Events go through Poocho's own domain.** The browser sends them to `/chai`, which `next.config.ts` relays to PostHog, so tracking blockers don't drop host events. Nothing extra is collected. Asker events already go from our server to PostHog directly.

**Project settings, tidied on 2 November 2026**

- The project is named **Poocho**, reports in **Asia/Kolkata** time, and starts weeks on Monday, so daily and weekly charts match Indian days and the Monday review.
- The launch dashboard is the project's home dashboard.
- Session replay, console logs and network timing are off in the project too, not only in the app, to match the pledge.
- The founder's account is marked as an internal user, and the five host charts on the launch dashboard leave internal users out. New insights leave them out by default. To leave out a teammate, open their person in PostHog and set `$internal_or_test_user` to `true`.
- All nine events below are listed in PostHog's **Data management** with the same descriptions, tags and the founder as owner, so they show up described even before they first fire.

**Error tracking, switched on 2 November 2026**

PostHog error tracking replaces the optional Sentry item. Read errors in PostHog → **Error tracking**, where they're grouped into issues.

- **Browser errors.** Uncaught errors and rejected promises are captured, including a crash on first paint or a hydration mismatch before PostHog has loaded (`instrumentation-client.ts` holds those and sends them once it arrives). `console.error` is not captured. The capture code is bundled with the app, because PostHog normally fetches it from its CDN and our setup blocks that.
- **Server errors.** Server actions, route handlers, page rendering and the proxy report through `onRequestError` in `instrumentation.ts`. Each report is sent like an asker event: a random ID, no person, no URL, cookies or headers, only the route's file path (such as `/u/[handle]`) and a `digest` that matches the one on the error page.
- **No question or answer text, by construction.** Every report goes through `lib/error-scrub.ts`. Messages keep only their first line, so a failed database query's parameters never go out, and lose quoted strings, URL queries, email addresses and any Hindi or other non-ASCII text. A thrown value that isn't an Error loses its message entirely. Stack frames keep only file, function, line and column, URLs lose their query strings, and breadcrumbs are dropped. `tests/error-scrub.test.ts` checks this against real JSON.parse and database errors.
- **Exception autocapture** is on in the project's Error tracking settings. The app switches capture on in `lib/analytics.ts` itself, so turning that setting off doesn't stop it: change the code instead. To mute a noisy error, add a suppression rule in PostHog.
- **Stack traces are minified.** Source maps aren't uploaded yet, so frames point into built files. The messages, types and routes are usually enough to find the line. To get readable frames later, add PostHog's source map upload to the Vercel build, which needs a personal API key stored in Vercel.

**Events the app sends**

| Event | Properties | Fired when |
| --- | --- | --- |
| `signup_started` | `step` | A signed-out visitor reaches the account step of `/start` |
| `signup_completed` | `method` (`google` or `email`) | The new host's link is created |
| `link_shared` | `channel` (`share_sheet`, `download`, `copy`) | A host shares or copies their link |
| `question_sent` | `mode` | Any question is sent (server-side, random ID) |
| `question_filtered` | `reason` | A question goes to Filtered (server-side, random ID) |
| `answer_published` | `template`, `public` | A host saves an answer |
| `card_shared` | `channel`, `template` | A host shares or saves an answer card |
| `ask_page_cta_clicked` | `placement` (`after_send`, `unclaimed`, `sample`) | An asker taps "Get your own link": the viral loop |
| `pwa_installed` | | The app is installed to a home screen |

`push_enabled`, the playbook's tenth event, will be added with push notifications, which aren't built yet.

**What the launch dashboard shows**

| Chart | What it answers |
| --- | --- |
| Weekly shared answers | The north star: `answer_published` plus `card_shared`, by week |
| Links shared by channel | `link_shared` split by share sheet, download and copy |
| Sign-up funnel by first source | `signup_started` → `signup_completed`, by `$initial_utm_source` |
| Viral loop: ask page to new host | An `/@` page view → `ask_page_cta_clicked` → `signup_completed`. This is the viral conversion KPI |
| Host retention (weekly) | New hosts who came back, read at week 1 for D7 |
| Questions sent and filtered | `question_sent` and `question_filtered` by day |

## Uptime monitor

1. Create a free account at uptimerobot.com (or Better Stack).
2. Add three HTTP(s) monitors at 5-minute intervals: `https://poocho.vercel.app/`, `https://poocho.vercel.app/@demo` and `https://poocho.vercel.app/api/health`.
3. Add a fourth monitor at a **60-minute** interval: `https://poocho.vercel.app/api/health?db=1`.
4. Alert to your email and, if you use it, Telegram.

`/api/health` only says the app is serving; it never touches the database. `/api/health?db=1` also queries the database and answers 503 when it can't reach it, so a database outage alerts even when the homepage still loads. Keep that one hourly: Neon's free compute sleeps after 5 idle minutes, and a 5-minute database check kept it awake all day and used up the month's compute quota by 19 November 2026. After Domain day, change the URLs to poocho.app.

## The admin numbers page

`/admin` shows this week's hosts, answers, activation, active hosts, questions, filtered share and indexable profiles, plus a tagged-link builder. It's limited to the Clerk user IDs in `ADMIN_USER_IDS`.

**Done on 30 October 2026** for the founder's account: open `https://poocho.vercel.app/admin` while signed in. To let someone else in, copy their ID from Clerk → **Users** (it starts with `user_`), add it to `ADMIN_USER_IDS` in Vercel after a comma, and redeploy.

Everyone else gets a 404. The same numbers are in [weekly-review.sql](./weekly-review.sql) for the Neon SQL editor.

## Social profiles

Claim the same handle everywhere. In order of preference: **@poocho.app**, **@poochoapp**, **@getpoocho**. Use **Poocho** as the display name and `creatives/profile-avatar.png` as the photo on all three.

**Instagram bio (150 characters max)**

> Get asked anything. Only by real people. 🫶
> Anonymous Q&A for your story. No fake questions, ever. 18+
> ⬇️ Get your link

Link: the Instagram bio link from [utm-links.md](./utm-links.md).

**X bio**

> Anonymous questions from real people, filtered before you see them, answered as story cards. No fake questions, no paid hints. 18+. Built in India.

Header: `creatives/banner-x-1500x500.png`.

**LinkedIn company page**

- Tagline: *Anonymous Q&A where every question is real*
- About: *Poocho gives creators, teams and classrooms one link for anonymous questions. Every question is typed by a real person, cruel questions are filtered before anyone reads them, and answers become story cards. We never send fake questions and never sell hints about who asked. Adults only.*
- Banner: `creatives/banner-linkedin-1584x396.png`

**Then tell Google they belong together.** Add the three profile URLs to `SOCIAL_PROFILES` in `lib/seo.ts`. They go into the Organization structured data as `sameAs`, which helps Google show a brand panel for "Poocho".

## After each deploy

Run PageSpeed Insights (pagespeed.web.dev) on the homepage and `/@demo` with the **Mobile** tab. The target is LCP under 2.5 seconds. Speed Insights in Vercel then tracks the real-user number over time.

## Search Console and Bing

**Wait for Domain day.** Google should learn the final address first; submitting `poocho.vercel.app` now means migrating its signals later.

1. In Search Console, add a **Domain** property for `poocho.app` and verify it with the DNS TXT record it gives you (add it in Vercel → Domains → poocho.app → DNS records).
2. **Sitemaps** → submit `https://poocho.app/sitemap.xml`.
3. **URL Inspection** → request indexing for `/`, `/hi`, `/pledge`, `/guides`, `/alternatives/ngl` and `/guides/anonymous-questions-instagram-story`. While you're there, use **View crawled page** on `/@demo` to confirm the title sits in the head for Googlebot.
4. Add `https://poocho.vercel.app` as a URL-prefix property too, and use **Change of address** if Search Console offers it.
5. At bing.com/webmasters, sign in and choose **Import from Google Search Console**. Bing's index also feeds DuckDuckGo, Yahoo and several AI assistants.

IndexNow is already wired: its key file is live, and pings start automatically once the site runs on poocho.app.

## Domain day

When poocho.app is bought:

1. Vercel → **ask-me-anything** → **Settings** → **Domains**: add `poocho.app` and `www.poocho.app`. Make `poocho.app` the primary and set `www` to redirect to it.
2. **Environment Variables**: change `NEXT_PUBLIC_SITE_URL` (Production) from `https://poocho.vercel.app` to `https://poocho.app`.
3. Redeploy production. From that deploy on, the app itself 308-redirects every production request on `*.vercel.app` to poocho.app with the path and UTM tags intact, so every story card already shared keeps working. Keep that redirect forever. (You can also set `poocho.vercel.app` to redirect to `poocho.app` under **Domains**, so Vercel's edge does it before the app runs; having both is fine.)
4. Clerk: create the production instance on poocho.app (Clerk dashboard → **Deploy to production**), add the DNS records it lists, and swap the Clerk keys in Vercel.
5. Do [Search Console and Bing](#search-console-and-bing), update the uptime monitors, and swap the link in each social bio.
6. Find and replace `poocho.vercel.app` with `poocho.app` in this folder's docs. The images need no change.
