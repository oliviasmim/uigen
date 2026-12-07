---
status: done
feature: pagina-inicio
---

# Página /inicio: botões Entrar e Criar conta abrindo o AuthDialog existente

Tags: `ui`, `auth`, `enhancement`
Depends on: 001
Blocks: —

## Scope

Add Login/Cadastro buttons to `/inicio` that open the EXISTING auth dialog
(`src/components/auth/AuthDialog.tsx`). Do not create a new dialog or new forms.

- **Client island:** a small `"use client"` component (SWE picks name/location, e.g.
  `src/components/landing/`) that owns `open` and `mode` state and renders:
  - Button "Entrar" (shadcn `Button`, `variant="outline"`) → sets mode `"signin"` and opens
    the dialog.
  - Button "Criar conta" (shadcn `Button`, default variant) → sets mode `"signup"` and opens
    the dialog.
  - `<AuthDialog open={open} onOpenChange={setOpen} defaultMode={mode} />` — the same
    pattern used by `src/components/HeaderActions.tsx` (`handleSignInClick` /
    `handleSignUpClick`). Reuse the pattern, don't refactor `HeaderActions`.
- **Placement:** in the top header of `/inicio`, to the right of the "Vitrine" brand
  (both buttons visible above the fold on mobile and desktop). The page itself
  (`src/app/inicio/page.tsx`) stays a Server Component that renders the client island; the
  route must remain static (○) — the island must not read cookies/session.
- **Post-auth behavior:** unchanged and owned by `useAuth` (`src/hooks/use-auth.ts`): on
  success the dialog closes and the user is navigated to their latest/new project. No new
  redirect logic on `/inicio`.
- **Must not change:** `AuthDialog.tsx`, `SignInForm.tsx`, `SignUpForm.tsx`, `use-auth.ts`,
  `src/actions/*`, `src/proxy.ts`, `src/app/page.tsx`, `src/app/[projectId]/page.tsx`.
- **Tests:** `__tests__/` next to the new client component (and update
  `src/app/inicio/__tests__/page.test.tsx` if the page test now renders the island).
  `@/actions` is a `"use server"` module importing prisma/bcrypt/`next/headers` and cannot
  load in jsdom — `vi.mock("@/actions")`, `vi.mock("@/actions/get-projects")`,
  `vi.mock("@/actions/create-project")` and `vi.mock("next/navigation", () => ({ useRouter:
  () => ({ push: vi.fn() }) }))` (or mock `@/hooks/use-auth`). Use `@testing-library/user-event`
  for clicks; Radix Dialog renders into a portal, so query via `screen`. Assertions via
  `toBeDefined()` / `queryBy… === null` (no jest-dom).

## Acceptance Criteria

- [x] `/inicio` renders a `button` named "Entrar" and a `button` named "Criar conta" in the page
      header.
- [x] Initially no `dialog` role is in the document.
- [x] Clicking "Entrar" opens a `dialog` titled "Welcome back" containing the existing
      SignInForm (email + password fields).
- [x] Clicking "Criar conta" opens a `dialog` titled "Create an account" containing the
      existing SignUpForm.
- [x] After closing the dialog opened by "Entrar" (Escape key), clicking "Criar conta" opens it
      in sign-up mode (mode follows the last button clicked, not stale state).
- [x] Pressing Escape closes the dialog and no `dialog` role remains in the document.
- [x] The new component imports `AuthDialog` from `@/components/auth/AuthDialog`; `git diff main
      -- src/components/auth src/hooks src/actions src/proxy.ts src/app/page.tsx
      "src/app/[projectId]/page.tsx"` is empty.
- [x] `npm run build` still lists `/inicio` as a static (○) route.
- [x] Task 001's assertions still pass (hero, "Começar" → `/`, Recursos, Como funciona).
- [x] `npm run test` and `npm run lint` pass with no new failures.
- [ ] [HUMAN] In the running app, signing up via "Criar conta" on `/inicio` with a new
      email/password closes the dialog and lands the user on a project page (`/<projectId>`).

## User Stories

### Story: New visitor creates an account from the landing page
1. Anonymous visitor opens `/inicio`.
2. Visitor clicks "Criar conta" in the header.
3. A dialog titled "Create an account" opens with email and password fields.
4. Visitor fills `nova@exemplo.com` / a valid password and submits.
5. The dialog closes and the visitor is taken to a new project page `/<projectId>`.

### Story: Returning user signs in from the landing page
1. Anonymous visitor with an existing account opens `/inicio`.
2. Visitor clicks "Entrar".
3. A dialog titled "Welcome back" opens with email and password fields.
4. Visitor submits valid credentials; the dialog closes and they land on their most recent
   project.

### Story: Visitor switches their mind between login and sign-up
1. Visitor on `/inicio` clicks "Entrar" — the sign-in dialog opens.
2. Visitor presses Escape — the dialog closes.
3. Visitor clicks "Criar conta" — the dialog opens in sign-up mode ("Create an account").

### Story: Visitor dismisses the dialog and keeps browsing
1. Visitor on `/inicio` clicks "Entrar".
2. Visitor presses Escape (or clicks the dialog's close button).
3. The dialog closes; the landing page content and the "Começar" CTA are still visible and
   usable.

## Out of scope

- Translating AuthDialog/SignInForm/SignUpForm strings to Portuguese (existing component; i18n
  non-goal).
- Hiding the buttons for logged-in users (would require reading the session and make the route
  dynamic).
- Any new redirect logic; any change to `HeaderActions`.

---

Blocked by: 001

## Log

### [PA] 2026-12-07 — Grooming

**Summary**
Header buttons "Entrar" / "Criar conta" on `/inicio` that open the existing `AuthDialog` in
sign-in / sign-up mode.

**Key decisions**
- Reuse `AuthDialog` as-is via the controlled `open`/`onOpenChange`/`defaultMode` API, mirroring
  `HeaderActions`; isolated in a client island so `page.tsx` stays a static Server Component.
- Spec's "Login/Cadastro" mapped to action-oriented pt-BR labels "Entrar" / "Criar conta".
- Post-auth navigation left to `useAuth` (no new redirects — non-goal).
- Tests mock `@/actions*` and `next/navigation` because the server-action module can't load in
  jsdom.

**Dependencies**
- 001 — provides `src/app/inicio/page.tsx` and its header where the buttons live.

Ready for implementation.

### [SWE] 2026-12-07 20:45 — Implementação

**Arquivos modificados**
- `src/components/landing/InicioAuthButtons.tsx` — novo client island: botões "Entrar" (outline) / "Criar conta" (default) + `<AuthDialog open onOpenChange defaultMode>` (padrão de `HeaderActions`).
- `src/app/inicio/page.tsx` — renderiza o island no header, à direita de "Vitrine" (`ml-auto`); a página segue Server Component.
- `src/components/landing/__tests__/InicioAuthButtons.test.tsx` — 6 testes (botões, sem dialog inicial, Entrar→"Welcome back" com email/senha, Criar conta→"Create an account", Escape fecha, modo segue último botão, toggle interno não vaza).
- `src/app/inicio/__tests__/page.test.tsx` — mocks de `@/actions*`/`next/navigation` + teste de botões no `banner`; testes da 001 intactos.

**Testes**
- Unit: 23 arquivos / 258 testes passando, 0 falhando.
- Integration: N/A.

**Critérios de aceitação**
- [x] Botões no header — `page.test.tsx::header renders Entrar and Criar conta buttons and no dialog`
- [x] Sem dialog inicial — idem + `InicioAuthButtons.test.tsx::renders Entrar and Criar conta buttons...`
- [x] Entrar → "Welcome back" com email/senha — `clicking Entrar opens the sign-in dialog...`
- [x] Criar conta → "Create an account" — `clicking Criar conta opens the sign-up dialog`
- [x] Modo segue último botão após Escape — `mode follows the last button clicked after closing`
- [x] Escape fecha — `Escape closes the dialog`
- [x] Import de `@/components/auth/AuthDialog`; `git diff main -- src/components/auth src/hooks src/actions src/proxy.ts src/app/page.tsx "src/app/[projectId]/page.tsx"` vazio
- [x] `npm run build`: `└ ○ /inicio`
- [x] Testes da 001 passam
- [x] `npm run test` / `npm run lint` sem novas falhas
- [ ] [HUMAN] Cadastro real via "Criar conta" leva a `/<projectId>`

**Evidence**
```
$ npm run test -- --run
 Test Files  23 passed (23)
      Tests  258 passed (258)
$ npm run lint
✖ 3 problems (0 errors, 3 warnings)   # pré-existentes: src/app/page.tsx, AuthDialog.tsx, file-system-context.tsx (idênticos na main)
$ npx tsc --noEmit                     # sem saída
$ npm run build
└ ○ /inicio
$ curl -s localhost:3000/inicio | grep -o 'Criar conta\|>Entrar<' | sort -u
>Entrar<
Criar conta
```

**Notas**
- `AuthDialog` guarda `mode` interno e só sincroniza quando `defaultMode` muda. Sem correção, Entrar → link "Sign up" no dialog → Escape → Entrar reabriria em sign-up (estado obsoleto, mesmo bug latente em `HeaderActions`). Resolvido sem tocar no `AuthDialog`: `key={openCount}` remonta o dialog a cada abertura. Coberto por `in-dialog mode toggle does not leak into the next open`. Bug análogo em `HeaderActions` fica fora de escopo — sugerir tarefa separada.
- Fluxo de clique no browser não exercitado manualmente (só SSR via curl + testes jsdom); o item [HUMAN] cobre o fluxo real.

### [Tester] 2026-12-07 20:55 — QA

**Test summary**
- Format / lint / pre-commit: lint PASS (0 errors, 3 warnings pré-existentes em src/app/page.tsx, AuthDialog.tsx, file-system-context.tsx); `npx tsc --noEmit` limpo. (Projeto não usa make; usa npm.)
- Unit tests: 258 passed / 0 failed (23 arquivos)
- Integration tests: N/A
- Warnings novos: 0

**E2E adversarial pass** (Chrome headless via playwright contra o dev server em :3000, viewports 375x667 e 1280x800, 0 erros de console/pageerror)
- Happy path: `/inicio` -> "Entrar" abre "Welcome back"; "Criar conta" abre "Create an account"; ambos os botões dentro do viewport (375px: x=164..351, y=16) (PASS)
- Break 1 (estado obsoleto): Entrar -> link "Sign up" -> Escape -> Entrar => "Welcome back" (PASS)
- Break 2 (formas de fechar): Escape, botão Close e clique no overlay fecham; nenhum dialog resta; CTA "Começar" visível depois (PASS)
- Break 3 (duplo clique rápido em Entrar): 1 único dialog (PASS)
- Break 4 (entrada inválida): signin com credenciais inexistentes => "Invalid credentials", dialog permanece, sem navegação; signup com confirmação divergente => "Passwords do not match" (PASS)
- Fluxo real de signup: "Criar conta" + email novo + senha válida => dialog fechou e URL = `/cmxdx6mdv00028omxwl8bwawa` (/<projectId>) (PASS; evidência para o item [HUMAN])
- Build (cópia isolada em scratchpad, `next build --webpack`, para não tocar o .next do dev do usuário): `○ /inicio` estático (PASS). O build com Turbopack não foi possível na cópia (limitação de symlink de node_modules).
- Limpeza: usuário/projeto de teste `qa-task002-*` removidos do prisma/dev.db.

**Acceptance criteria**
- [x] PASS — botões no header — `page.test.tsx::header renders Entrar and Criar conta buttons and no dialog`; e2e confirmado
- [x] PASS — sem dialog inicial — mesmo teste; e2e "dialogs initially 0"
- [x] PASS — Entrar -> "Welcome back" com email/senha — `InicioAuthButtons.test.tsx::clicking Entrar opens the sign-in dialog...`; e2e
- [x] PASS — Criar conta -> "Create an account" — `clicking Criar conta opens the sign-up dialog`; e2e
- [x] PASS — modo segue último botão — `mode follows the last button clicked after closing` + `in-dialog mode toggle does not leak`; e2e
- [x] PASS — Escape fecha — `Escape closes the dialog`; e2e
- [x] PASS — import de `@/components/auth/AuthDialog` (InicioAuthButtons.tsx:5); `git diff main --stat -- <caminhos protegidos>` vazio
- [x] PASS — `/inicio` estático (build isolado)
- [x] PASS — testes da 001 intactos e passando
- [x] PASS — test/lint sem novas falhas
- [ ] [HUMAN] — signup real: exercitado por mim com sucesso (ver acima); aguarda confirmação humana

**Other issues found (não bloqueantes)**
- Clique no overlay logo após abrir o dialog (sem espera) uma vez não fechou em 1280px; com 800ms de espera funcionou. Comportamento do Dialog shadcn/Radix (animação), não do novo código.
- `HeaderActions` tem o mesmo bug latente de modo obsoleto (já apontado pelo SWE); sugerir tarefa separada.

**VERDICT: PASS**

### [PR Reviewer] 2026-12-07 20:49 — Review

**VERDICT: NO BLOCKERS**

PR #13 (`feat/pagina-inicio`). Revisados 6 arquivos, 891 linhas (430 de código/testes + 461 de specs de tarefa). Blockers: 0; Nits: 2. Dimensões A–D e F percorridas; E pulada (projeto sem `docs/adr/` nem `docs/glossary.md`). `eslint` limpo e 17/17 testes passando nos caminhos alterados.

- NO BLOCKERS — **Nits** (também anexados à descrição do PR #13):
  1. [Clean code / duplicação] — `src/components/landing/InicioAuthButtons.tsx:10-33` vs `src/components/HeaderActions.tsx:43,72-80,96-112` — o mesmo bloco de botões Entrar/Cadastro + `AuthDialog` existe agora em 2 lugares, e só a cópia nova tem a correção de modo obsoleto via `key={openCount}`. Follow-up: extrair um `AuthButtons` compartilhado (labels/classes via props) e usá-lo no `HeaderActions`, o que corrige o bug latente lá também. A spec 002 deixou isso explicitamente fora de escopo ("don't refactor HeaderActions"), por isso não bloqueia.
  2. [Standards / copy] — `src/components/landing/InicioAuthButtons.tsx:24-27` + `src/components/auth/AuthDialog.tsx:41-47,63-79` — os botões pt-BR ("Entrar", "Criar conta") abrem um dialog em inglês ("Welcome back", "Sign up"), então a página fica com dois idiomas. A tradução está fora de escopo pela spec 002; sugerir uma tarefa de i18n do `AuthDialog`/`SignInForm`/`SignUpForm`.
