# AGENTS.md

Handbook for coding agents working in `evanjayalexander.com`.

## Stack & Deployment
- **Framework**: Angular 17.3 standalone components + Angular Material (`deeppurple-amber` prebuilt theme) + Angular SSR (`@angular/ssr` / Express).
- **Routing & Hosting**: Client-side routes live in `src/app/app.routes.ts` (`/`, `/about`, `/projects`, `/resume`, wildcard `**` -> `''`). Production deploys on Vercel with `vercel.json` rewriting `/(.*)` to `/index.html` so deep links resolve cleanly.
- **Node Engine**: `24.x` (`package.json`).

## Routes & Home Scroll-Lock
- `AppComponent` (`src/app/app.component.ts`) renders `<router-outlet>` inside `<main id="body">` and tracks `isHomeRoute` on `ngOnInit` and `NavigationEnd`.
- When on `/`, `AppComponent` toggles `.home-active` on `#all-content` and (when `isPlatformBrowser(platformId)` is true) toggles `.home-page` on `document.body` and `document.documentElement`.
- Never access `window` or `document.body` unguarded during SSR; always use `isPlatformBrowser` and clean up router subscriptions and `home-page` classes in `ngOnDestroy`.

## Single-Source-of-Truth Contracts
- **Resume**: `src/app/resume/resume.data.ts` is the single source of truth feeding both the rendered HTML resume (`ResumeComponent`) and the client-side `.docx` export (`docx` + `file-saver`).
  - **Privacy Rule**: Omit Evan's phone number from `resume.data.ts`, the rendered DOM, and the JS bundle. It stays only in the static `src/assets/Evan_Alexander_Resume.pdf` download.
- **Projects**: `src/app/projects/projects.component.ts` holds the project entries, media galleries, and metadata rendered by `ProjectsComponent`.

## `ahprice` Public-Safety Guardrails
- Always spell the project name lowercase: **`ahprice`**.
- `ahprice` lives in a **private repository**. Never add GitHub repo links for `ahprice`, and never expose API tokens, private IPs/hostnames, internal credentials, or personal character/realm names anywhere in code, metadata, or copy.
- Only reference public URLs (e.g., `https://ahprice.com`) and approved public assets (`src/assets/projects/ahprice-*.png`).

## Styling & `anyComponentStyle` 2kb Budget
- `angular.json` enforces `"anyComponentStyle"` budgets of `2kb` warning / `4kb` error in production builds.
- Keep shared layout, lightbox, and print styles in `src/styles.scss` rather than duplicating them inside component stylesheets:
  - `.page-shell` / `.page-card` for consistent page framing and responsive widths.
  - `.lightbox-backdrop`, `.lightbox-dialog`, `.lightbox-caption`, `.lightbox-close` for project image previews.
  - `@media print` rules for clean resume printing.
- Component `.scss` files should stay minimal (well under 2kb compiled) and avoid redundant selector prefixes.
- All external `target="_blank"` links must include `rel="noopener noreferrer"` and accessible `aria-label` / text where icons are used.

## Verification Commands
- Production build (checks TypeScript, bundling, and `anyComponentStyle` budgets):
  ```bash
  npm run build
  ```
- Unit tests (Karma + Jasmine):
  ```bash
  npm test
  ```
