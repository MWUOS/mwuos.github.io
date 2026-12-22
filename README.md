# Intelligent μWave Energy Center (IMEC)

Official website of the **Intelligent μWave Energy Center** (지능형 전파 에너지 연구 센터),
School of Electrical and Computer Engineering, University of Seoul.

- **Website:** https://mwuos.github.io/
- **Admin page (lab members):** https://app.pagescms.org/github/MWUOS/mwuos.github.io/main

> We plan to move to a university domain (`iuec.uos.ac.kr`).

---

# Editing the content

**You do not need to know how to code.** All text and data live in the JSON files under `content/`.
Edit those and the site follows; there is no need to touch the code that draws the pages.

| What to edit | Admin page menu | File |
|---|---|---|
| Students and alumni | 학생·졸업생 | `content/members.json` |
| Publications | 논문 | `content/publications.json` |
| Patents | 특허 | `content/patents.json` |
| Professor | 교수 | `content/professor.json` |
| Research areas and ongoing projects | 연구 분야 | `content/research.json` |
| Past projects | 과거 프로젝트 | `content/past-projects.json` |
| Album | 앨범 | `content/album.json` |
| Home page announcements (recruiting, etc.) | 홈 공지 (모집 등) | `content/announcement.json` |
| Lab name, address and contact details | 사이트 정보·연락처 | `content/site.json` |
| News | Not available (the News page is hidden for now) | `content/news.json` |

For patents, copy the Korean title, English title and numbers exactly as recorded in KIPRIS.
Only patents whose `status` is `registered` appear on the site; `filed` ones are kept as a record.

## The easy way: the admin page

[Pages CMS](https://app.pagescms.org/github/MWUOS/mwuos.github.io/main) shows the files above as simple forms.

1. Open the [admin page](https://app.pagescms.org/github/MWUOS/mwuos.github.io/main) and **sign in with GitHub**.
   If you do not have a GitHub account, ask the site administrator for an email invitation.
2. Check that the top left shows `mwuos.github.io` and `main`.
3. Pick what you want to edit from the menu on the left.
4. Fill in the form and press **Save**.

Saving commits the change to GitHub, and the site usually updates within 1–2 minutes.

**Before you save:**

- **Changes go public right away, with no review step.** Do not enter private information or unconfirmed facts.
- **Fill in both English and Korean** wherever a field has both. If only one is filled in, the update fails.
- **Resize photos first.** Large originals slow the site down. Keep member photos around 400px wide (3:4 portrait)
  and album photos at most 1600px wide.
- **Research figures and the professor's photo** also need their actual width and height in pixels
  (on Windows: file Properties → Details).
- **Do not change Configuration in the Admin menu.** It is the form definition (`.pages.yml`).
  Ask the site developer to add or change fields.

If a value has the wrong format, the update stops and the site stays on its last working version.
Open the **Actions** tab on GitHub, click the red X to see what went wrong, then fix it and save again.

## Editing the JSON directly in the browser

Use this if the admin page is unavailable. You do not need to install git.

1. Open the file on GitHub (for example, `content/publications.json`).
2. Click the **pencil icon** (Edit this file) at the top right.
3. Make your changes.
4. Click **Commit changes**.

An automatic check runs after each commit. **A red X means the format is wrong, and the log tells you where.**
A green check means everything is fine.

The sections below describe the JSON format of each file.

---

## Adding a publication

Add an entry at the **top** of `content/publications.json`. The order does not matter, because the site
sorts by year, but keeping recent papers first makes them easier to find.

```json
{
  "id": "hong2026-metasurface",
  "type": "journal",
  "title": "A Reconfigurable Metasurface for Wireless Power Transfer",
  "authors": ["Gildong Hong", "Minsu Kim", "Chulsoo Park"],
  "venue": "IEEE Transactions on Antennas and Propagation",
  "year": 2026,
  "volume": "74",
  "pages": "1234-1240",
  "doi": "10.1109/TAP.2026.1234567",
  "url": "",
  "pdf": "",
  "code": "",
  "award": null,
  "sci": true,
  "highlight": true
}
```

| Field | Description |
|---|---|
| `id` | Any unique string. We recommend `surname2026-keyword` |
| `type` | One of `journal` `conference` `preprint` `patent` `thesis` |
| `authors` | **Exactly as published, in the same order and spelling.** All authors are shown in the same weight |
| `year` | A number without quotes: `2026`, not `"2026"` |
| `volume` | **The number only:** `"74"`, not `"vol. 74"`. The site adds `vol.` automatically |
| `pages` | `"1234-1240"` |
| `doi` | **The identifier only:** `"10.1109/..."`, not `"https://doi.org/10.1109/..."`. The link is created automatically |
| `award` | `null` if there is none, otherwise something like `"Best Paper Award"` |
| `sci` | `true` if the journal was indexed in SCI(E) at the time of publication. This adds an SCI(E) badge |
| `highlight` | `true` shows the paper on the home page. Use it for 2–3 representative papers only |

Leave unknown fields as `""` and the site skips them. **Never make up missing information.**

---

## Adding a member

`content/members.json`

```json
{
  "id": "gildong-hong",
  "name": "Gildong Hong",
  "nameKo": "홍길동",
  "role": "phd",
  "photo": "/images/members/gildong-hong.jpg",
  "email": "hong@uos.ac.kr",
  "interests": ["Wireless Power Transfer", "Metasurfaces"],
  "links": { "scholar": "", "github": "", "linkedin": "", "homepage": "" },
  "joined": "2024-03",
  "left": null
}
```

| Field | Description |
|---|---|
| `name`, `nameKo` | The name in English and in Korean |
| `role` | One of `pi` `postdoc` `phd` `ms` `undergrad` `staff` `alumni`. Members are grouped on the page in this order |
| `photo` | `null` if there is no photo (a placeholder is shown). Otherwise see "Adding photos" below. Photos are cropped to 3:4 portrait, so an ID-style photo with the face near the top center works best |
| `joined` | `"2024-03"` (YYYY-MM), or `null` if unknown |
| `links` | Leave a link as `""` to hide it |

### When a member graduates

**Do not delete the entry.** Change only these fields.

```json
"role": "alumni",
"degree": "ms",
"left": "2026-02",
"title": { "en": "Engineer, OO Electronics", "ko": "OO전자 연구원" }
```

- `degree` is one of `phd` (Ph.D. graduate), `phd-coursework` (Ph.D. coursework completed) or `ms` (M.S. graduate).
- `title` is the person's current position, in **both English and Korean**. Include it only if they have agreed
  to make it public. If you do not know it, leave `title` out.

Graduates are listed on the Alumni page.

---

## Adding news

> The News page is hidden until there is news to publish, so entries added here do not appear on the site yet.

`content/news.json`

```json
{
  "id": "2026-09-best-paper",
  "date": "2026-09-15",
  "title": "Gildong Hong receives the Best Paper Award at APMC 2026",
  "body": "The award recognizes work on reconfigurable metasurfaces.",
  "link": ""
}
```

`date` must be in `YYYY-MM-DD` format. Entries are sorted with the newest first.
If `link` contains a URL, a link appears below the title.

---

## Research areas

`content/research.json` holds broad **research areas**, each with its **ongoing projects** underneath.
The home page shows only the areas; the Research page shows each area with its projects.

```json
{
  "id": "microwave-plasma",
  "title": { "en": "Microwave Plasma Sources", "ko": "마이크로파 플라즈마" },
  "summary": { "en": "One or two sentences.", "ko": "한두 문장으로 이 분야를 설명합니다." },
  "projects": [
    {
      "id": "microwave-plasma-source",
      "title": { "en": "...", "ko": "화합물 반도체 기반 초고주파 플라즈마 소스 개발" },
      "points": { "en": ["..."], "ko": ["플라즈마 모델링 및 ... 개발"] },
      "image": { "src": "/images/research/microwave-plasma-array.png", "width": 778, "height": 300, "alt": "..." }
    }
  ]
}
```

- For an area with no ongoing project, use `"projects": []` and only the description is shown.
  You can add photos to the area itself with `"images": [ {...}, {...} ]`. They appear in a row below the
  description on the Research page, and the home card shows the first one large with the next two beside it.
  Without area photos, the home card uses the figure of the first project that has one.
- **When a project ends,** remove it here and add it to `content/past-projects.json` with its start and end dates.
  Past projects are sorted with the newest first.
- Use `"image": null` if there is no figure. Otherwise set `width` and `height` to the actual size of the file.

---

## Adding photos

1. **Resize the photo first:** about 400px wide for member photos, at most 1600px for banners.
   Uploading originals of several MB slows the site down.
2. Upload it to `public/images/members/` or `public/images/research/`.
3. In the JSON, set `photo` or `image` to a path like `/images/members/filename.jpg`.
   Do not include `public` in the path.

To upload in the browser, open the folder on GitHub and choose **Add file → Upload files**.

---

## Adding album photos

The Album page groups photos of conferences and lab events by event.

1. Resize the photos to **at most 1600px wide**. Do not upload phone originals of several MB.
2. Upload them to a new folder, `public/images/album/event-name/` (for example, `public/images/album/2025-apmc/`).
3. Add an event to `content/album.json`.

```json
{
  "id": "2025-apmc",
  "title": { "en": "APMC 2025", "ko": "APMC 2025 학회 참석" },
  "date": "2025.11",
  "photos": [
    { "src": "/images/album/2025-apmc/poster.jpg", "alt": "A student presenting a poster", "caption": { "en": "Poster session", "ko": "포스터 발표" } },
    { "src": "/images/album/2025-apmc/group.jpg", "alt": "Lab members in front of the venue" }
  ]
}
```

| Field | Description |
|---|---|
| `date` | `"2025.11"` or `"2025.11.20"`. If the month is unknown, give only the year, as in `"2025"`. The newest events come first |
| `photos` | **The first photo is the album cover.** Put a representative one first, such as a group photo |
| `alt` | One sentence **in English** describing what the photo shows (for screen readers) |
| `caption` | Text shown below the enlarged photo. Optional |

Photos appear in the order listed in `photos`.

---

## English and Korean

Visitors can switch languages with the **EN / KO** button at the top of the site, so most text is written in both.

```json
"title": { "en": "Research", "ko": "연구" }
```

- If you change only one language, the other keeps showing the old text. **Please update both.**
- The titles, authors and venues of publications are not translated. The lab name also stays in English,
  except in the footer of the Korean version.
- Member names go in `name` (English) and `nameKo` (Korean).

---

## Values not decided yet: `TODO:`

If you do not know a value, do not make one up. Leave a marker instead.

```json
"title": { "en": "TODO: English title", "ko": "TODO: 한글 제목" }
```

Values starting with `TODO:` are **deliberately highlighted on the site with a dashed border**.
A site with visible gaps is better than one that pretends to be complete, and the highlight shows what still
needs to be filled in. It disappears once the real value is entered.

---

## When the format is wrong

The automatic check shows a message like this. The first line is in Korean and means
"the format of content/publications.json does not match the schema".

```
content/publications.json 형식이 스키마와 맞지 않습니다:
  - 0.type: Invalid option: expected one of "journal"|"conference"|"preprint"|"patent"|"thesis"
  - 0.year: Invalid input: expected number, received string
  - 1.authors: Invalid input: expected array, received undefined
```

`0.` means the **first entry** and `1.` the second (counting starts at 0).

Common mistakes:

- A missing **comma** between entries, or an extra comma after the last one
- A number in quotes (`"2026"` instead of `2026`)
- Single quotes or curly quotes instead of straight double quotes

Fix the problem and commit again. **The build fails when the format is wrong, so a badly formatted file never
reaches the site.** The published site stays on its last successful version.

---

# Development

Requires Node.js 22 or later.

```bash
git clone https://github.com/MWUOS/mwuos.github.io.git
cd mwuos.github.io
npm install
npm run build     # required once after cloning (see below)
npm run dev       # http://localhost:3000
```

| Command | Description |
|---|---|
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm run lint` | ESLint |
| `npm run typecheck` | Type checking |

> Run `npm run build` once after cloning, or `typecheck` will fail.
> Next.js 16 generates its route types during the build.

## Structure

```
app/            Pages (one folder per route)
components/     Reusable UI
content/        All text and data
lib/content.ts  Data loader and schema: the single entry point for reading content
public/         Images and attachments
.pages.yml      Form definition for the admin page (keep in sync with lib/content.ts)
```

Built with Next.js 16 (App Router), TypeScript, Tailwind CSS 4 and zod.
The site is exported as static files, so it needs no server.

## Contributing

Please read [CLAUDE.md](CLAUDE.md) (in Korean) before changing the code. It covers the stack decisions, content
rules, commit message conventions and the limits of static export.

Tasks and decisions are tracked in [Issues](https://github.com/MWUOS/mwuos.github.io/issues).
