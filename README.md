# Portfolio

A personal portfolio built with **Angular 21**: a static, prerendered site in English, Arabic, French and German, hosted on GitHub Pages. The contact form sends messages by email through [Web3Forms](https://web3forms.com). The `api` folder holds an optional .NET 10 contact API for hosts that can run one.

## Design decisions

| Decision | Why |
|---|---|
| Angular site is **prerendered to static HTML** (`outputMode: static`) | Fast first paint, readable by search engines, and it can be hosted on any static host for free. |
| Content lives in typed files (`web/src/app/content`) | One place to edit text. Every string has an English and an Arabic version, and the compiler stops a missing translation. |
| **Runtime** language switch with signals, not separate builds | One site for both languages, right-to-left layout through the `dir` attribute and CSS logical properties. The prerendered HTML is English, and the saved choice is applied after hydration, so the first render always matches. |
| Dark mode from the system setting, saved after the first choice | Respects the visitor's preference. |
| The .NET API only does what a static site cannot: **receive a contact message** | No database and no admin panel to maintain. |
| Contact endpoint: server-side validation, a honeypot field, a per-client rate limit, a 16 KB body cap and an explicit CORS list | The form is the only public write, so it is the part that needs hardening. |
| Messages go through an `IContactSink` | Today they are appended to a JSON-lines file. Swapping in email or a chat webhook changes one class, not the endpoint. |

## Adding photos, a phone number and the CV

Everything personal is configured in `web/src/app/content/profile.ts`. Nothing shows until you set it.

| What | How |
|---|---|
| Hero portrait | Replace `web/public/portrait-640.jpg` (640 px) and `portrait-320.jpg` (320 px), square. |
| Photo in the About section | Replace `web/public/images/about.jpg` (800 x 1000, 4:5) and update `ABOUT_PHOTO_ALT`. Set `ABOUT_PHOTO = null` to hide it. |
| Screenshots on a project page | Put files in `web/public/images/` and list them in that project's `images: [...]`. |
| Phone number | Set `CONTACT.phone`. It stays off the site while it is `null`. |
| Download CV button | Put the PDF in `web/public/cv/` and set `CONTACT.cvUrl = 'cv/Mohamed_Abdulnabi_CV_EN.pdf'`. The button is hidden while it is `null`. |

## Structure

```text
web/                      Angular 21 site
  src/app/content/        profile, projects and UI text (English and Arabic)
  src/app/core/           language and theme services
  src/app/pages/          home sections, hero, portrait, project cards and pages
  src/app/contact/        form, validation (mirrors the server), API client
api/
  Portfolio.Api/          minimal API: POST /api/contact, GET /api/health
  Portfolio.Api.Tests/    xUnit tests
```

## Run it

You need Node 20 or later and the .NET 10 SDK.

```powershell
# API (accepts messages on http://localhost:5090)
dotnet run --project api/Portfolio.Api --urls http://localhost:5090

# Site (the dev server proxies /api to the API)
cd web
npm install
npm start
```

## Tests and build

```powershell
dotnet test api          # 13 tests, including rate limiting, honeypot and CORS
cd web
npm test -- --watch=false   # language, theme, sections, translations, scrolling, contact form
npm run build               # prerenders the home page, the privacy policy and every project page
```

## Deploying

- **Site:** every push to `main` runs `.github/workflows/deploy.yml`, which tests, builds and publishes `web/dist/web/browser` to GitHub Pages (Settings → Pages → Source: GitHub Actions). For a project site instead of `<user>.github.io`, build with `ng build --base-href /<repo>/`.
- **Contact form:** messages go to `https://api.web3forms.com/submit` with the public access key in `WEB3FORMS_ACCESS_KEY` (`web/src/app/contact/contact.api.ts`). Web3Forms emails each message to the address the key was created for.

## Known limits

- The prerendered HTML is English. Arabic is applied in the browser, so search engines index the English text.

## License

MIT
