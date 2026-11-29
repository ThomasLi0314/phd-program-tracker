# PhD Program & Faculty Tracker

A free workspace for applying to graduate school. It has a searchable database
of PhD programs and the professors who advise in them, and a private planner
that keeps your deadlines, letters, emails and results in one place.

**▶ Live site: <https://thomasli0314.github.io/phd-program-tracker/>**. No
sign-up, nothing to install, no server.

> [!IMPORTANT]
> **What you save stays only in this browser until you turn on the Google Drive backup.**
> If you clear your browsing data, use a private window or move to another computer, you
> start from nothing. The setup takes about ten minutes and you only do it once. After that,
> every change is copied to your own Drive a few seconds after you make it.
> **[Set up the Drive backup →](#back-up-to-google-drive)**

| | |
|---|---|
| Programs | **1,436** PhD/MSc programs at **75** universities (US, UK, Europe, Canada, Asia-Pacific) across 20 fields |
| Advisors | **15,863** faculty profiles on 563 programs |
| Stipends | **1,225** programs with a figure an official page states; 211 checked with nothing published |
| Rent | average monthly rent for all 66 university locations |
| Master's abroad | **215** taught master's programs in 14 countries, with tuition and scholarship rules |
| Cycle | built for **Fall 2027** entry |

**Contents:** [What you can do](#what-you-can-do) ·
[Back up to Google Drive](#back-up-to-google-drive) ·
[Your data and privacy](#your-data-and-privacy) ·
[How far to trust the database](#how-far-to-trust-the-database) ·
[Run or fork it yourself](#run-or-fork-it-yourself) ·
[Repository map](#repository-map)

---

## What you can do

The top bar has **Explore**, **Saved**, **Plan** and **Contact**, plus
**Master's abroad** and **Settings**. Most of the site works with nothing set
up. A few features need a Google connection or a DeepSeek API key. Both are
optional, and both are your own.

| Feature | What it's for | Needs |
|---|---|---|
| [Explore](#explore) | Filter programs, read their requirements and funding, browse advisors | — |
| [Saved](#saved) | Your shortlist of programs and advisors, with notes | — |
| [Plan](#plan) | One row per application: status, deadlines, SOP, fee waiver, results | — |
| [Letter Writers](#letter-writers) | Every recommender and every letter, with checklists to send them | — · Google for live Sheets and *Check Gmail now* · DeepSeek for letter deadlines |
| [Contact](#contact) | Which professors you emailed and who replied | Google |
| [Master's abroad](#masters-abroad) | Taught master's programs and a separate plan for them | — |
| [Exports](#getting-your-plan-out) | A live Google Sheet of the plan; Excel files | Google for the Sheet |
| [**Drive backup**](#back-up-to-google-drive) | Keeps everything you save in your own Google Drive | Google |

### Explore

- **Filter programs** by field, sub-field, degree, region, application fee and
  GRE policy.
- **Open a program** to see its deadline, fee, GRE and English requirements,
  how many letters it wants, its funding, its admission model (program-based,
  rotation, direct advisor match…), and whether to email faculty first. It also
  shows the stipend, the local rent, and the advisor roster grouped by research
  area.
- **Search advisors** across every school, or browse school by school.
- **Correct what you know better.** Edit a program's fields on its page in the
  plan, and your version shows on Explore too. Every edited field has a
  *revert to database* link.

### Saved

Star programs and advisors at three priority levels, and keep your own notes on
each.

### Plan

The application plan (`#/planner`) is a workspace of its own. It has a
Dashboard, Programs, Faculty, Letter Writers and a Research Profile.

- **Programs.** Each program gets an interest level (Dream → Drop) and an
  application status: Considering → Researching → Contacting Faculty → Preparing
  → *Applied, Fee Unpaid* → Submitted → Interview → Offer, Waitlisted, Rejected
  or Withdrawn. You can group programs under categories you name, and change any
  field, including the website, the portal and the deadline (with a date picker).
- **Each program's page** tracks your statement of purpose (Not started →
  Drafting → Getting feedback → Revising → Final version → Uploaded). It tracks
  the fee waiver too (No waiver, Auto-waived, To request, Requested, Granted,
  Denied), and the Programs table shows that status for every program at once.
  The page also lists the faculty you saved there, along with your contact
  status with each.
- **Dashboard → Deadlines** is a timeline with one stop per date. Each program
  due that day is marked ✓ submitted (with its result once there is one), ◐
  applied with the fee unpaid, or ○ still to do. A passed deadline turns red
  only if something on it didn't go out.
- **Dashboard → Application results** is the checklist from submission to
  decision. It has one row per program, with columns for Submitted, Letters
  (received of needed), Interview and Decision. The counts at the top double as
  filters. Tick a step in the table and the date it happened fills itself in,
  and you can click that date to correct it.
- **Core curriculum** *(DeepSeek key)*: paste a curriculum page's link, or its
  text if the page needs a login. You get back the core courses, elective
  rules, credits and other requirements. Each item is checked against the page
  and flagged if it isn't there. Nothing is saved until you accept it, and the
  pasted text is never stored. A course listed only by number gets its name
  looked up: first on the page itself, then in the catalog entry it links to,
  then by a search of the university's own site. A name is kept only if it is
  printed beside that exact number.

### Letter Writers

- **Enter each recommender once**, with title, institution, email, how they
  know you and notes. Then attach them to programs.
- **Track every letter:** Not requested → Asked → Agreed to write →
  Invitation sent → Reminder sent → Letter received (or Declined). Each
  program's page shows its writers against the number of letters it asks for.
- **Send each writer a checklist** of their programs and deadlines, with the
  letters already in ticked off. You can send it as an Excel file, or as a live
  **Google Sheet** that updates whenever their list changes. If you share the
  Sheet with the writer as an editor, a box they tick marks that letter
  received in your plan. *(For clickable boxes in the Sheet, enable the Google
  Sheets API in [Step 2](#step-2-turn-on-the-apis). Without it, the column
  shows TRUE/FALSE and still works.)*
- **Check Gmail now** *(Google)* reads the emails application portals send
  about letters, such as "request sent", "reminder sent", "recommendation
  received" and "writer declined", and moves each letter forward. It updates a
  letter on its own only when the email is unambiguous: it names your writer,
  comes from one school where that writer has exactly one of your programs, and
  says plainly what happened. Every update shows the sentence it came from, a
  link to the email and an **Undo**. A letter never moves backwards. Anything
  unclear waits in a list for you to apply or ignore.
- **Look up letter deadlines** *(DeepSeek key)*. Some programs want letters
  earlier than the application. This reads each program's official pages and
  proposes the letter deadline, with the quote behind it. Once you accept it,
  every checklist gains a "Letter due" column.

### Contact

Connect Gmail and the site reads the **headers** of your *Sent* mail (To, From,
Subject, Date) to work out which professors you emailed and who replied. Each
record links straight to that conversation in Gmail. The site never sends mail
for you.

### Master's abroad

`#/masters` holds the master's database: tuition by citizenship tier,
scholarship routes and language requirements. **My plan**
(`#/masters/plan`) adds deadlines, costs, a document checklist and notes per
program, and has its own Excel export.

### Getting your plan out

- **Google Sheet** *(Google)*: one click makes a Sheet of the plan in your own
  Drive, with advisors grouped under each program and columns for stipend, rent
  and letters. From then on the Sheet rewrites itself a few seconds after every
  change. Its link never changes, so you can bookmark or share it, and File →
  Download still gives you an .xlsx. The Sheet mirrors the plan, so make your
  edits in the plan, not in the Sheet.
- **Letter checklist:** an Excel file for your recommenders. It lists the
  programs soonest-deadline first, leaves out Drop and Withdrawn, and gives each
  row a checkbox for when the letter is in.
- **Program notes** *(Google)*: a button on each program creates a Google Doc
  in your Drive and links to it.

---

## Back up to Google Drive

**Why you want it.** The site has no server, so it keeps what you save in your
browser's `localStorage`. That copy is erased when you clear browsing data, and
it doesn't exist in a private window or on another computer. The Drive backup
keeps a second copy in your own Google Drive and brings everything back when
you reconnect.

**What you get once it's on:**

- Every change, whether a starred program, a deadline or a letter's status,
  reaches Drive about five seconds later. If you close the tab or switch away
  from it first, the change goes up straight away.
- A new or cleared browser restores itself as soon as you connect the same
  Google account.
- The backup file sits in a hidden app-data folder in your Drive. It doesn't
  clutter your files, and no other app or person can open it.
- The same connection turns on [Contact](#contact), program note Docs, the
  plan's live Google Sheet and *Check Gmail now*.

**Why you need a Client ID of your own.** Google lets a website read your Gmail
or Drive only through an app registered with Google. This site has no server
and no Google app of its own. So you register a small app for yourself in
Google Cloud. It's free, it takes about ten minutes once, and the access you
grant goes to an app that only you control.

**What you need:** a desktop browser, and the Google account whose Drive will
hold the backup. A personal `@gmail.com` account is the easiest choice. School
and work (Google Workspace) accounts sometimes block apps like this one.

### Part 1: Register your app in Google Cloud (once, about 10 minutes)

#### Step 1: Create a project

1. Open <https://console.cloud.google.com/> and sign in. Accept the terms if
   asked.
2. Click the **project picker** at the top left → **New project**.
3. Give it a name, e.g. `phd-tracker`, and click **Create**. No billing account
   is needed.
4. Check that the new project is **selected** in the picker before you go on.

#### Step 2: Turn on the APIs

Open each link with your project selected, and click **Enable**:

| API | Needed? | Why |
|---|---|---|
| [Gmail API](https://console.cloud.google.com/apis/library/gmail.googleapis.com) | **Yes, even for backup only** | Connecting reads your Gmail address to know which account signed in |
| [Google Drive API](https://console.cloud.google.com/apis/library/drive.googleapis.com) | **Yes** | The backup itself, plus note Docs and the plan's Sheet |
| [Google Sheets API](https://console.cloud.google.com/apis/library/sheets.googleapis.com) | Optional | Only makes the boxes clickable in letter writers' checklist Sheets |

#### Step 3: Set up the consent screen

Go to **Google Auth Platform** at <https://console.cloud.google.com/auth/overview>.
(In older menus this is *APIs & Services → OAuth consent screen*.) Click
**Get started**:

1. **App information**: enter an app name you'll recognise, e.g.
   `My PhD Tracker`, and your own address as the support email. Click **Next**.
2. **Audience**: choose **External**, then **Next**.
3. **Contact information**: enter your email, then **Next**.
4. **Finish**: tick the box to agree to the Google API Services User Data
   Policy, then click **Continue** → **Create**.

#### Step 4: Add yourself as a test user

In Google Auth Platform → **Audience**:

- Leave the publishing status at **Testing**. Don't click *Publish app*.
- Under **Test users**, click **Add users**, enter the Google account you'll back
  up to, and click **Save**.

Only accounts on this list can sign in to your app.

#### Step 5: Add the scopes

In Google Auth Platform → **Data Access**, click **Add or remove scopes**. At the
bottom of the panel, under **Manually add scopes**, paste these three lines:

```text
https://www.googleapis.com/auth/gmail.readonly
https://www.googleapis.com/auth/drive.appdata
https://www.googleapis.com/auth/drive.file
```

Click **Add to table** → **Update** → **Save**.

| Scope | What it lets the site do |
|---|---|
| `drive.appdata` | Read and write the backup file in a hidden folder that belongs to your app alone |
| `drive.file` | Use only files the site itself creates (note Docs, the plan's Sheet, letter-writer Sheets). It can't open the rest of your Drive. |
| `gmail.readonly` | Read Sent-mail headers for Contact, and letter-related mail for *Check Gmail now*. It can't send, delete or change mail. |

#### Step 6: Create the OAuth Client ID

In Google Auth Platform → **Clients**, click **Create client**:

1. **Application type:** Web application.
2. **Name:** anything, e.g. `PhD tracker web`.
3. **Authorized JavaScript origins** → **Add URI**, and enter exactly:

   ```text
   https://thomasli0314.github.io
   ```

   Type `https://`, with no path and no trailing slash. The site lives under
   `/phd-program-tracker/`, but Google wants only the origin. If you also run
   the site locally, add `http://localhost:5173` as a second origin. If you run
   [your own fork](#run-or-fork-it-yourself), use
   `https://<your-github-username>.github.io` instead.
4. Leave **Authorized redirect URIs** empty, and click **Create**.
5. **Copy the Client ID.** It looks like
   `1234567890-abc123def456.apps.googleusercontent.com`. You don't need the
   client secret, because the site never uses one.

A new client can take a few minutes to start working. If Part 2 fails right
away with an origin error, wait five minutes and try again.

> [!TIP]
> **Save the Client ID outside the browser**, for example in a password manager or a
> note on your phone. It isn't a secret, but clearing browsing data erases the site's copy,
> and you need it to get your backup back. If you lose it, find it again under
> Google Auth Platform → Clients in the **same** project. Don't make a new project:
> each project has its own hidden Drive folder, so a new one can't see the old backup.

### Part 2: Connect the site (1 minute)

1. Open the [live site](https://thomasli0314.github.io/phd-program-tracker/) and
   click **Settings** in the top-right corner.
2. In the **Google account** card, paste your Client ID into **OAuth Client ID**
   and click **Connect & authorize**.
3. A Google pop-up opens. Choose the account you added as a test user.
4. Google warns **"Google hasn't verified this app."** That is expected, since
   this is your own app in testing. Click **Continue**. (Older screens say
   **Advanced** → **Go to *your app name* (unsafe)**.)
5. On the access screen, **tick every box**, including the Drive one ("See,
   create, and delete its own configuration data in your Google Drive"). If you
   leave a box unticked, that feature fails with a permission error. Then click
   **Continue**.
6. Back on the site, the card reads **connected · *you*@gmail.com**, and **Drive
   auto-backup** shows **on**. Backup is on by default. The checkbox *Back up
   automatically whenever my data changes* turns it off.

### Part 3: Check that it works

- Under **Drive auto-backup** the site should say *Everything is backed up —
  Drive copy from …* with a time. Click **Back up now** whenever you want to
  send a copy immediately.
- The backup is one file, `phd-tracker-backup.json`. You won't see it in My
  Drive, because app-data folders are hidden by design. The status line in
  Settings is where to check on it.

### Restore on a new computer, or after clearing your browser

1. Open the site and go to **Settings**.
2. Paste the **same Client ID** and click **Connect & authorize** with the
   **same Google account**.
3. That's all. The empty browser finds the Drive backup, restores everything
   and reloads: saved programs and advisors, the plan, letter writers, the
   master's plan, contact records and your edits.

> [!WARNING]
> **On a new browser, connect before you save anything there.** The automatic restore only
> happens in a browser that holds no data yet. If you star a program or add a plan entry
> first and then connect, that browser counts as the newer copy and is uploaded over your
> backup. If you've already saved something in the new browser, clear the site's data in
> your browser settings before you connect, then redo those few changes once the backup is
> back. Don't import a backup file afterwards: an import replaces everything in the browser,
> and that replacement is then backed up to Drive too.

To replace a browser's data with the Drive copy at any other time, use
**Restore from Drive…** in the same card.

### Using two computers

Connect both with the same Client ID and account, and each one keeps Drive up to
date. Suppose you edit on one computer and later open the other. If Drive has a
newer copy than the one this browser last sent, automatic backup **pauses** and
a yellow box asks you to choose:

- **Use the Drive copy (replaces this browser)**: take the other computer's work.
- **Keep this browser (overwrites Drive)**: keep what's here.

Nothing is overwritten until you pick.

### About once a week: reconnect

Google lets an app in *Testing* keep your sign-in for seven days. After that,
Settings shows *Google connection expired — reconnect in Settings to resume
backups.* Your edits stay safe in the browser in the meantime. Click **Connect
& authorize** again (the Client ID is still filled in) and the next change
syncs.

### Troubleshooting

| What you see | Why | Fix |
|---|---|---|
| An **Error 400** page (`origin_mismatch` or `redirect_uri_mismatch`) | The site's address isn't an authorized JavaScript origin | Step 6: enter `https://thomasli0314.github.io` with no path and no trailing `/`. Wait a few minutes after saving. |
| **Error 403: access_denied**, "has not completed the Google verification process" | The account isn't a test user | Step 4: add it under Audience → Test users |
| "Google hasn't verified this app" | Normal for an app in Testing | Click **Continue** |
| The pop-up never appears, or closes at once | The browser blocked it | Allow pop-ups for `thomasli0314.github.io` and click again |
| *Gmail API error 403* when connecting | The Gmail API is off | Step 2: enable the Gmail API |
| Connected, but the backup reports a 403 or permission error | The Drive API is off, or the Drive box was unticked | Enable the Drive API (Step 2), then **Disconnect** and connect again, ticking every box |
| *No backup found in Drive yet.* when restoring | A different Google account, or a Client ID from a different project | Use the original account and the original project's Client ID |
| *Google connection expired — reconnect in Settings…* | The seven-day Testing sign-in lapsed | Settings → **Connect & authorize** |

### Without Google: a backup file

**Settings → Backup file → Export backup** downloads one JSON file with
everything you have saved. **Import backup…** loads it on another machine and
replaces what that browser holds. API keys are never included. This works with
no account, but it only protects you when you remember to export.

### Turning it off

Untick *Back up automatically* to stop backups, or click **Disconnect** to sign
out. To remove the app's access to your Google account altogether, go to
<https://myaccount.google.com/connections>.

---

## Your data and privacy

**Everything you create is written to your browser's `localStorage` as you
work. Connect a Google account, and all of it is also copied to your own
Google Drive.** Nothing is uploaded to anyone else's server, and whoever
publishes the site cannot see any of it.

| What you save | In your browser | Copied to your Drive |
|---|---|---|
| Saved programs, school tiers, saved advisors, advisor notes | yes | yes |
| Application plan (programs, faculty, letter writers, notes) | yes | yes |
| Master's plan (programs, checklists, notes) | yes | yes |
| Contact records synced from Gmail | yes | yes |
| Your edits to any program field | yes | yes |
| Program note documents | — | yes, as ordinary Google Docs you own |
| The plan's Google Sheet | the link only | yes, as an ordinary Google Sheet you own |
| API keys (DeepSeek, OAuth client ID) | yes | **no**, deliberately left out of backups |

### The optional connections, and what leaves your browser

Each one is off until you set it up in **Settings** with your own credentials.

- **Google (Gmail + Drive).** The access token is held in memory only and is
  never stored. Gmail is requested read-only, and the Contact sync asks for
  **message headers** (To/From/Subject/Date), not message bodies.
  There are two exceptions:
  - The AI reply-reading feature below, which reads bodies only if you switch
    it on.
  - **Check Gmail now**, which reads the text of mail that mentions
    recommendations or references, plus mail from your letter writers. It looks
    back as far as the June before your entry year (June 2026 for Fall 2027).
    That text is read in your browser and sent nowhere, not even to DeepSeek.

  The backup lives in `appDataFolder`, which only your app, signed in as you,
  can read. Note Docs and Sheets use the per-file `drive.file` scope, so
  connecting doesn't open the rest of your Drive.
- **DeepSeek AI.** Add a DeepSeek API key and some features send text to
  `api.deepseek.com`: research summaries, reply reading, letter deadlines and
  core curriculum. Pages read for them are fetched through the public reader
  proxy `r.jina.ai`. Leave the key blank and neither service is ever called.

### What the site owner and GitHub can see

Nothing you save. The published site is static files on GitHub Pages, so there
is nowhere for it to send your data. (GitHub serves the files and logs requests
the way any web host does.) The "request a field" form only works when the site
is run locally with `server.mjs`. On the published site it tells you to send the
request yourself.

To erase everything, clear the site's data in your browser settings.

---

## How far to trust the database

Every program carries its deadline, application fee, GRE policy, number of
recommendation letters, English requirement, funding status and years, and
admission model. It also records whether to contact faculty before applying,
the duration, official links, and a stipend wherever a university publishes one.
Each advisor carries a title, sub-field, research tags, a short summary and
links.

**The rule for this dataset: never guess.** A fact is recorded only when an
official page states it. Otherwise the field reads **"Unknown / Verify"**, which
means *nobody has confirmed this yet*, not *there is no requirement*.

Worth knowing before you rely on a number:

- **Stipends** say whose figure they are: the program's own, a school-wide
  standard, or a university-wide minimum. Each comes with the year, the source
  link and the sentence the page used. Periods stay as published (per year,
  12-month, 9-month, monthly, per term, per semester, per quarter), and a
  per-term figure is never multiplied into a yearly one. Anything older than
  2024 is flagged.
- **Rent** is an average of published figures, not a quote for a real flat. In
  the US it is the mean of three figures: HUD's FY2026 one-bedroom Fair Market
  Rent for the county, the same measure for the residential ZIP next to campus,
  and Zillow's latest city rent index. Elsewhere it is the mean of published
  one-bedroom rents, official statistics first. Every component is listed on
  the program page with its source.
- **"Rent as a share of stipend"** divides twelve months of that rent by the
  stipend. It's a rough yardstick for one person renting alone. Most students
  share, and a 9-month stipend leaves out summer pay.
- **Recruiting status** says "Looking for Students" only where a department or
  the professor states it outright.
- **Deadlines** belong to the cycle shown and should be re-checked when
  applications open.

---

## Run or fork it yourself

Prerequisites: **Node 20+** (24 recommended) and npm.

```bash
git clone https://github.com/ThomasLi0314/phd-program-tracker.git
cd phd-program-tracker/frontend
npm install
npm run dev            # http://localhost:5173
```

Build the published site (this is what GitHub Pages serves):

```bash
npm run build:pages    # splits the dataset, type-checks, writes ../docs
```

To publish your own copy, push to GitHub. Then under **Settings → Pages**,
choose *Deploy from a branch* → branch `main`, folder `/docs`. The site is fully
static, so any static host works. For Google features on your copy, add its
origin to your OAuth client ([Step 6](#step-6-create-the-oauth-client-id)).

Other commands:

- `npm run build`: build into `frontend/dist`.
- `npm run preview`: serve a build.
- `npm run lint`: run the linter.
- `npm run serve`: a small Node server that also accepts the "request a field"
  form and appends it to `frontend/reports/`, which is git-ignored.

The `*.ps1` scripts in the repo root are Windows helpers from before GitHub
Pages. They build the site, serve it from a laptop and expose it through a
Cloudflare tunnel. You don't need them to use or publish the site.

---

## Repository map

| Path | What it is |
|---|---|
| `frontend/src/` | the app: `components/` (Explore, program pages, advisors, contact, settings), `planner/` (application plan, its Google Sheet and letter checklists), `europe/` (master's database and plan), `lib/` (data loading, storage, Google, Drive backup, Excel) |
| `frontend/src/data/mock_data.json` | **the database**: every program and advisor, the single source of truth |
| `frontend/public/data/` | what the site loads: `index.json`, one file per field, `europe.json` (master's), `housing.json` (rent) |
| `docs/` | the built site GitHub Pages serves; generated, so don't edit it by hand |
| `scripts/` | Node scripts that build and maintain the database (below) |
| `pipeline/` | the original Python scraping pipeline (`gradintel/`), with its schemas, tests and weekly refresh job |

### Scripts that build the data

Run these from the repo root with `node scripts/<name>.mjs`.

| Script | Purpose |
|---|---|
| `split-data.mjs` | splits `mock_data.json` into the per-field files the site loads (runs inside `build:pages`) |
| `add-programs.mjs` | adds whole programs from JSON files; idempotent |
| `merge-faculty.mjs` | merges advisor rosters additively, validating and clipping fields |
| `add-requested-advisors.mjs` | promotes advisors added in the browser, refusing any without a source URL |
| `dedupe-faculty.mjs`, `dedupe-programs.mjs` | collapse duplicates |
| `stipend-worklist.mjs`, `stipend-prompt.mjs` | plan a stipend research pass and print the brief for each batch |
| `verify-stipends.mjs` | re-fetches every stipend source and checks the number is really on the page (headless Chrome for sites that block scripts, direct links for Box/Drive files, text extraction for PDFs) |
| `merge-stipends.mjs` | merges only verified figures; anything unconfirmed is held back and reported |
| `housing-us.mjs`, `build-housing.mjs` | build the rent table from HUD and Zillow data plus researched international rents |
| `europe-source.mjs`, `build-europe.mjs`, `check-europe-links.mjs`, `asia-source.mjs` | build and check the master's dataset |

The Python pipeline (`pipeline/`) fetches program pages and proposes changes.
`python weekly_refresh.py` writes a dated report to `pipeline/review/` and
**never edits the dataset itself**, so a verified value is replaced only when a
person applies the change.

### If you add data

Keep the rule: a value goes in only when an official page states it, with the
source URL recorded. Otherwise leave it as `Unknown/Verify`.
`verify-stipends.mjs` is the model to follow: it re-reads each source and
refuses anything it can't find there.

---

## Credits and reuse

Program and faculty information belongs to the universities that publish it,
and was collected from their official pages. Rent figures come from HUD, Zillow,
national statistics offices and named rent reports, each cited in the app. This
repository has no licence file yet, so default copyright applies. Open an issue
if you would like to reuse the code.
