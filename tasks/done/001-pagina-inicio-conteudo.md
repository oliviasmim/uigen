---
status: done
feature: pagina-inicio
---

# Página /inicio: hero, Recursos e Como funciona

Tags: `ui`, `enhancement`
Depends on: None
Blocks: 002

## Scope

Create a public, static marketing page at the route `/inicio`, all copy in Portuguese (pt-BR).

- **Route/file:** `src/app/inicio/page.tsx` (App Router). The static segment `inicio` takes
  precedence over `src/app/[projectId]/page.tsx` by App Router rules — no change to
  `[projectId]` is needed or allowed.
- **Server Component, static:** the page must NOT call `getUser()`, `cookies()`, `headers()`,
  Prisma, or any server action. It must render identically for anonymous and authenticated
  visitors and be prerendered as a static route.
- **Metadata:** export `metadata` with `title: "Início · Vitrine"` and a Portuguese
  `description` (e.g. "Crie componentes React com IA: descreva no chat, veja o preview ao vivo
  e ajuste o código.").
- **Layout/visual:** dark theme inherited from the root layout (`<html className="dark">`);
  Tailwind v4 utilities + existing shadcn `Button` (`src/components/ui/button.tsx`, supports
  `asChild`) and `lucide-react` icons. No new dependencies. Responsive: cards and steps stack
  in one column on mobile and go into 3 columns from `md:` up.
- **Exact user-facing copy (tests assert on it):**
  1. **Header/brand:** text "Vitrine".
  2. **Hero** (`<section>` with an accessible name, e.g. `aria-labelledby` pointing at the h1):
     - `<h1>`: "Crie componentes React com IA"
     - Subtitle `<p>`: "Descreva o que você precisa no chat, veja o resultado ao vivo e ajuste
       o código — tudo no navegador."
     - CTA: a link (`<a>`, via `next/link`) with visible text "Começar" and `href="/"`.
       Styled as the primary `Button` (`<Button asChild><Link href="/">…</Link></Button>`).
  3. **Recursos** — `<section>` with `<h2>` "Recursos", then exactly 3 cards, each with an
     `<h3>` title + one-sentence description:
     - "Chat com IA" — "Descreva o componente em linguagem natural e a IA escreve o código
       para você."
     - "Preview ao vivo" — "Veja o componente renderizado na hora, a cada alteração."
     - "Editor de código" — "Abra os arquivos gerados e ajuste o código diretamente no
       editor."
  4. **Como funciona** — `<section>` with `<h2>` "Como funciona", then an ordered list
     (`<ol>`) with exactly 3 `<li>` steps in this order, each with a title and one-sentence
     description:
     1. "Descreva" — "Conte no chat qual componente você quer criar."
     2. "Gere" — "A IA cria os arquivos e o preview aparece em segundos."
     3. "Ajuste" — "Peça mudanças no chat ou edite o código no editor."
- **Heading hierarchy:** exactly one `<h1>` on the page; section titles are `<h2>`; card/step
  titles are `<h3>`.
- **Must not change:** `src/app/page.tsx`, `src/app/[projectId]/page.tsx`, `src/proxy.ts`,
  `src/app/layout.tsx`.
- **Tests:** `src/app/inicio/__tests__/page.test.tsx` (Vitest + Testing Library, jsdom).
  Render the default export of `page.tsx` directly (it's a sync Server Component with no server
  APIs). Follow repo conventions: `afterEach(cleanup)`, assertions via `toBeDefined()` /
  `getAttribute` (no jest-dom installed). Mock `next/link` only if needed.

## Acceptance Criteria

- [x] Creates `src/app/inicio/page.tsx` exporting a default page component and a `metadata`
      object whose `title` is "Início · Vitrine".
- [x] Renders exactly one `heading` level 1 with text "Crie componentes React com IA".
- [x] Renders the subtitle text "Descreva o que você precisa no chat, veja o resultado ao vivo e
      ajuste o código — tudo no navegador."
- [x] Renders a `link` named "Começar" whose `href` attribute is exactly "/".
- [x] Renders a level-2 heading "Recursos" followed by exactly 3 level-3 headings "Chat com IA",
      "Preview ao vivo", "Editor de código", each with its specified description.
- [x] Renders a level-2 heading "Como funciona" and an ordered list whose 3 items appear in the
      order "Descreva", "Gere", "Ajuste", each with its specified description.
- [x] `src/app/inicio/page.tsx` does not import `@/actions`, `@/lib/auth`, `@/lib/prisma`,
      `next/headers`, or call `getUser` (verified by grep).
- [x] `npm run build` succeeds and its route table lists `/inicio` as a static (○) route.
- [x] With the dev server running and no session cookie, `curl -s -o /dev/null -w "%{http_code}"
      http://localhost:3000/inicio` returns `200`, and the HTML contains "Começar" (public, no
      redirect to `/`, not handled by `[projectId]`).
- [x] `git diff main -- src/app/page.tsx "src/app/[projectId]/page.tsx" src/proxy.ts
      src/app/layout.tsx` is empty.
- [x] `npx vitest run src/app/inicio` passes; `npm run test` and `npm run lint` pass with no
      new failures.
- [ ] [HUMAN] At 375px and 1280px viewport widths the page is legible, cards/steps stack on
      mobile and sit in 3 columns on desktop, and the dark theme has adequate contrast.

## User Stories

### Story: Anonymous visitor learns what Vitrine does and starts using it
1. Visitor (not logged in, no cookies) opens `http://localhost:3000/inicio`.
2. The page loads without any redirect; the visitor sees "Vitrine" and the heading
   "Crie componentes React com IA" with the subtitle beneath it.
3. Visitor clicks "Começar".
4. Browser navigates to `/` and the visitor sees the editor (chat | preview | code layout).

### Story: Visitor scans the features
1. Visitor on `/inicio` scrolls to the "Recursos" section.
2. Visitor sees three cards: "Chat com IA", "Preview ao vivo", "Editor de código", each with a
   one-line description of what it does.

### Story: Visitor understands the workflow in three steps
1. Visitor on `/inicio` scrolls to "Como funciona".
2. Visitor sees a numbered list: 1. "Descreva", 2. "Gere", 3. "Ajuste", each with one sentence
   explaining the step.

### Story: Logged-in user opens /inicio and goes to their work
1. User with a valid session cookie opens `/inicio`.
2. The page renders the same content as for anonymous visitors (no redirect, no error).
3. User clicks "Começar"; `/` redirects them to their most recent project (existing behavior).

### Story: Existing routes keep working
1. User opens `/` — sees the same editor as before this change.
2. Authenticated user opens `/<some-project-id>` — sees that project as before.

## Out of scope

- Login/Cadastro buttons (task 002).
- Session-aware content, project dashboard, redirects, i18n.
- Any change to `/`, `[projectId]`, `src/proxy.ts`, or the root layout.

---

Blocked by: (none)

## Log

### [PA] 2026-12-07 — Grooming

**Summary**
Static, public Portuguese landing page at `/inicio` with hero (CTA "Começar" → `/`), Recursos
(3 cards) and Como funciona (3 ordered steps).

**Key decisions**
- Kept the page a static Server Component (no `getUser`) so it prerenders and is trivially
  public; logged-in users get the same page and "Começar" → `/` already routes them to their
  latest project.
- Brand copy uses "Vitrine" (existing product name in `layout.tsx` / `main-content.tsx`).
- Exact pt-BR copy pinned in Scope so tests can assert on it.
- Route precedence over `[projectId]` comes from App Router rules; verified via build output
  and curl rather than modifying dynamic routes.

**Dependencies**
- None

Ready for implementation.

### [SWE] 2026-12-07 20:40 — Implementation

**Files modified**
- `src/app/inicio/page.tsx` — new static Server Component for `/inicio` (header "Vitrine", hero with h1/subtitle/CTA "Começar" → `/`, Recursos with 3 cards, Como funciona with a 3-step `<ol>`) + `metadata` (`title: "Início · Vitrine"`, pt-BR description). Uses the existing `Button asChild` + `next/link` + `lucide-react` icons; no new deps. Responsive grid `grid-cols-1 md:grid-cols-3`.
- `src/app/inicio/__tests__/page.test.tsx` — 10 Vitest/Testing Library tests (metadata, brand, single h1, hero region labelled by h1, subtitle, CTA link href, Recursos cards + title/description pairing, Como funciona ordered list order + descriptions, heading hierarchy).

**Tests**
- Unit: 251 passing, 0 failing (241 baseline + 10 new) — `npm run test -- --run`
- Integration: N/A — no infra changes

**Acceptance criteria**
- [x] page.tsx exports default component + `metadata.title` "Início · Vitrine" — `page.test.tsx::exports metadata with the Início title and a description`
- [x] exactly one h1 "Crie componentes React com IA" — `::renders exactly one h1 with the hero title`, `::hero section is labelled by the h1`
- [x] subtitle — `::renders the hero subtitle`
- [x] link "Começar" with `href="/"` — `::renders a Começar link pointing at /`
- [x] Recursos h2 + 3 h3 cards with descriptions — `::renders the Recursos section with exactly 3 feature cards in order`, `::each Recursos card pairs its title with its own description`
- [x] Como funciona h2 + `<ol>` with Descreva/Gere/Ajuste in order — `::renders Como funciona with an ordered list of 3 steps in order`
- [x] no forbidden imports / `getUser` — grep below returns nothing
- [x] `npm run build` lists `○ /inicio` — build output below
- [x] dev server, no cookie: `/inicio` → 200, HTML contains "Começar" — curl below
- [x] `git diff main` on protected files is empty — 0 lines
- [x] `npx vitest run src/app/inicio` passes; `npm run test` + `npm run lint` no new failures (lint: 0 errors, same 3 pre-existing warnings as baseline)
- [ ] [HUMAN] 375px / 1280px layout + dark-theme contrast — needs manual verification

**Evidence**
```
$ npx vitest run src/app/inicio
 ✓ src/app/inicio/__tests__/page.test.tsx (10 tests)
      Tests  10 passed (10)
   (red phase against a `return null` stub: all 10 failed on assertions, not import errors)

$ npm run test -- --run
 Test Files  22 passed (22)
      Tests  251 passed (251)

$ npm run lint
✖ 3 problems (0 errors, 3 warnings)   # identical to baseline before this change

$ npm run build
Route (app)
┌ ƒ /
├ ○ /_not-found
├ ƒ /[projectId]
├ ƒ /api/chat
├ ƒ /api/review
└ ○ /inicio

$ grep -nE "@/actions|@/lib/auth|@/lib/prisma|next/headers|getUser|cookies\(|headers\(" src/app/inicio/page.tsx
(none)

$ git diff main -- src/app/page.tsx "src/app/[projectId]/page.tsx" src/proxy.ts src/app/layout.tsx | wc -l
0

$ curl -s -o /dev/null -w '%{http_code}' http://localhost:3000/inicio   # no cookie, no -L
200
$ curl -s http://localhost:3000/inicio | grep -c ...
Começar: 1 | Crie componentes React com IA: 1 | Recursos: 1 | Como funciona: 1
<title>Início · Vitrine</title>: 1 | href="/": 1
$ curl -s -o /dev/null -w '%{http_code}' http://localhost:3000/
200
```

**Notes**
- Repo has no Makefile / Prettier / pre-commit config; the QA loop was `npx eslint --fix src/app/inicio` + `npm run lint` + `npx tsc --noEmit` (no errors in `src/app/inicio`) + `npm run test`.
- Build emits pre-existing Prisma bundling warnings tracing through `src/app/[projectId]/page.tsx`; unrelated to this task.
- The curl smoke ran against an already-running `next dev` on :3000 (cwd `/Users/iasmim/uigen`, picked up the new route via HMR); my own dev instance exited with EADDRINUSE, so nothing was left running.
- Logged-in story (same content with a session cookie) is covered structurally: the page reads no cookies/session and is prerendered static, so output can't vary by auth. Not exercised with a real cookie.
- Step numbers in "Como funciona" are a decorative `aria-hidden` badge; the `<ol>` provides the semantic numbering.

### [Tester] 2026-12-07 20:50 — QA

**Test summary**
- Format / lint / pre-commit: PASS (no Makefile/Prettier in repo; `npm run lint` 0 errors, 3 pre-existing warnings in unrelated files; `npx tsc --noEmit` has no errors mentioning `inicio`)
- Unit tests: 251 passed / 0 failed (22 files; 10 new in `src/app/inicio/__tests__/page.test.tsx`)
- Integration tests: N/A (no separate suite)
- Warnings: 0 new

**E2E adversarial pass**
- Happy path: `curl http://localhost:3000/inicio` (no cookie) -> 200, no redirect, `<title>Início · Vitrine</title>`, h1, "Começar", `href="/"`, Recursos (3 cards), Como funciona (3 steps in order) (PASS)
- Break path 1 (state: authenticated session): forged valid HS256 JWT `auth-token` cookie (dev secret) -> `/inicio` 200, no redirect; visible text diff anon vs auth is empty (TEXT-IDENTICAL) (PASS)
- Break path 2 (malformed input: garbage cookie): `Cookie: auth-token=garbage.jwt.value` -> 200 (PASS)
- Break path 3 (route conflict with `[projectId]`): `/inicio` serves the static page; `/abc123` -> 307 to `/` (dynamic route still works); `/Inicio` (case) -> 307 to `/` via `[projectId]`, expected case-sensitive behavior; `/inicio/` -> 308 to `/inicio`; `/inicio/foo` -> 404 (PASS)
- Break path 4 (hostile input): `/inicio?x=<script>alert(1)</script>` -> 200, query not reflected (page reads no params) (PASS)
- Break path 5 (method/concurrency): `POST /inicio` -> 200; 30 concurrent GETs -> 30x 200 (PASS)
- Break path 6 (protected files / deps): `git diff main` on the 4 protected files = 0 lines; package.json / lockfile untouched; `git status` shows only `src/app/inicio/` (+ tooling/tasks dirs) as new; `/` still 200 after build (PASS)
- Smell check: no dead code, copy lists are data-driven, icons `aria-hidden`, step badge `aria-hidden` with `<ol>` providing semantics, no client JS/`use client`. Nothing to flag.

**Acceptance criteria**
- [x] PASS — default export + `metadata.title` "Início · Vitrine": `page.tsx:6-10`; test `exports metadata with the Início title and a description`
- [x] PASS — exactly one h1: `renders exactly one h1 with the hero title`, `hero section is labelled by the h1`; `page.tsx:56-61`
- [x] PASS — subtitle: `renders the hero subtitle`; present in served HTML
- [x] PASS — link "Começar" href "/": `renders a Começar link pointing at /`; `page.tsx:70-75`; served HTML `href="/"`
- [x] PASS — Recursos h2 + 3 h3 with descriptions: `renders the Recursos section with exactly 3 feature cards in order`, `each Recursos card pairs...`
- [x] PASS — Como funciona h2 + `<ol>` of 3 in order: `renders Como funciona with an ordered list of 3 steps in order`
- [x] PASS — no forbidden imports/getUser: `grep -nE "@/actions|@/lib/auth|@/lib/prisma|next/headers|getUser|cookies\(|headers\(" src/app/inicio/page.tsx` -> no matches (exit 1)
- [x] PASS — build lists static route: `npm run build` -> `└ ○ /inicio`; `.next/server/app/inicio.html` exists (prerendered)
- [x] PASS — curl no cookie -> 200, contains "Começar" (see happy path)
- [x] PASS — protected files diff empty (0 lines)
- [x] PASS — `npx vitest run` 251/251 pass; `npm run lint` 0 errors
- [ ] [HUMAN] — Awaiting human verification (375px/1280px layout, dark contrast). Code review: `grid-cols-1 md:grid-cols-3` on both cards and `<ol>`; uses theme tokens (`bg-card`, `text-muted-foreground`) under `<html class="dark">`.

**Evidence**
```
$ npx vitest run  -> Test Files 22 passed (22) / Tests 251 passed (251)
$ npm run lint    -> 0 errors, 3 warnings (pre-existing)
$ npm run build   -> ○ /inicio (Static); ƒ /, ƒ /[projectId] unchanged
$ curl -s -o /dev/null -w "%{http_code}" http://localhost:3000/inicio -> 200
```

**Other issues found**
- (Note, non-blocking) The SWE's "logged-in story" was only argued structurally; I exercised it with a forged valid cookie and it holds.
- (Note, non-blocking) Tests are fully jsdom/structural; responsive classes (`md:grid-cols-3`) are not asserted, which is acceptable since that criterion is [HUMAN].

**VERDICT: PASS**

### [PR Reviewer] 2026-12-07 20:49 — Review

**VERDICT: NO BLOCKERS**

PR #13 (`feat/pagina-inicio`). Revisados 6 arquivos, 891 linhas (430 de código/testes + 461 de specs de tarefa). Blockers: 0; Nits: 2. Dimensões A–D e F percorridas; E pulada (projeto sem `docs/adr/` nem `docs/glossary.md`). `eslint` limpo e 17/17 testes passando nos caminhos alterados.

- NO BLOCKERS — **Nits** (também anexados à descrição do PR #13):
  1. [Clean code / duplicação] — `src/components/landing/InicioAuthButtons.tsx:10-33` vs `src/components/HeaderActions.tsx:43,72-80,96-112` — o mesmo bloco de botões Entrar/Cadastro + `AuthDialog` existe agora em 2 lugares, e só a cópia nova tem a correção de modo obsoleto via `key={openCount}`. Follow-up: extrair um `AuthButtons` compartilhado (labels/classes via props) e usá-lo no `HeaderActions`, o que corrige o bug latente lá também. A spec 002 deixou isso explicitamente fora de escopo ("don't refactor HeaderActions"), por isso não bloqueia.
  2. [Standards / copy] — `src/components/landing/InicioAuthButtons.tsx:24-27` + `src/components/auth/AuthDialog.tsx:41-47,63-79` — os botões pt-BR ("Entrar", "Criar conta") abrem um dialog em inglês ("Welcome back", "Sign up"), então a página fica com dois idiomas. A tradução está fora de escopo pela spec 002; sugerir uma tarefa de i18n do `AuthDialog`/`SignInForm`/`SignUpForm`.
