# JK Hospital Website Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build, test, automate, publish, and production-verify a premium public website for JK Hospital.

**Architecture:** A statically rendered Next.js App Router application will keep verified hospital facts in a typed content module and compose focused presentational sections on the home route. Local optimized facility photography, semantic server components, a small accessible client navigation component, structured data, and native contact links keep the site fast and resilient without a backend or patient-data collection.

**Tech Stack:** Next.js App Router, React, TypeScript, CSS Modules/global CSS, Vitest, Testing Library, GitHub Actions, Dependabot, Vercel.

## Global Constraints

- Use only facts verified in the approved design specification and the 2025 KPME certificate.
- Do not publish private credential documents, signatures, payment records, affidavits, or obsolete 2022 prices.
- Do not claim continuous availability, accreditation, insurance support, or specific treatments unless verified.
- No patient-data collection form is included; appointments are initiated by phone.
- Meet responsive, keyboard, focus, reduced-motion, contrast, semantic HTML, and image-layout stability requirements.
- The public repository is `hssling/jk-hospital`; `main` is the Vercel production branch.

## File map

- `package.json`, `tsconfig.json`, `next.config.ts`, `eslint.config.mjs`, `vitest.config.ts`, `vitest.setup.ts`: build and quality toolchain.
- `src/app/layout.tsx`: global metadata, fonts, structured document shell.
- `src/app/page.tsx`: home-page section composition and hospital JSON-LD.
- `src/app/globals.css`: complete responsive visual system and component styling.
- `src/content/hospital.ts`: verified typed business, service, facility, and navigation content.
- `src/components/site-header.tsx`: accessible responsive navigation client component.
- `src/components/hero.tsx`: primary promise, credentials, and contact actions.
- `src/components/sections.tsx`: focused reusable content sections for trust, about, services, facilities, leadership, patient journey, and contact.
- `src/components/site-footer.tsx`: registration, contact, and disclaimer footer.
- `src/components/__tests__/page.test.tsx`: content, landmark, and contact-link behavior.
- `public/images/facilities/*`: optimized authentic facility photographs.
- `.github/workflows/ci.yml`, `.github/dependabot.yml`: pull-request/main quality checks and weekly dependency updates.
- `.gitignore`, `README.md`: repository hygiene and operator documentation.

---

### Task 1: Application foundation and verified content

**Files:**
- Create: `package.json`, `tsconfig.json`, `next.config.ts`, `eslint.config.mjs`, `vitest.config.ts`, `vitest.setup.ts`, `.gitignore`
- Create: `src/content/hospital.ts`
- Test: `src/content/__tests__/hospital.test.ts`

**Interfaces:**
- Produces: `hospital` object with typed `name`, `phones`, `email`, `address`, `registration`, `services`, `facilities`, `journey`, and `navigation` fields.
- Produces: npm scripts `dev`, `build`, `start`, `lint`, `typecheck`, and `test`.

- [ ] **Step 1: Scaffold the Next.js TypeScript toolchain and install Vitest/Testing Library**

Run: `pnpm create next-app@latest . --ts --eslint --app --src-dir --no-tailwind --import-alias "@/*" --use-pnpm --yes`

Expected: Next.js application files and dependencies are created without interactive prompts.

- [ ] **Step 2: Write a failing verified-content test**

Create a test that imports `hospital` and asserts `hospital.registration.beds === 100`, `hospital.registration.level === "Level 3"`, `hospital.address.postalCode === "562123"`, and that every phone link begins with `tel:+91`.

Run: `pnpm vitest run src/content/__tests__/hospital.test.ts`

Expected: FAIL because `src/content/hospital.ts` does not exist.

- [ ] **Step 3: Implement the typed verified content module**

Define exported TypeScript types and a `hospital` constant containing the exact verified facts from the specification, documented specialties, five facility items, the five-step patient journey, and section navigation. Format the primary phone as `+91 79752 28208`, link it as `tel:+917975228208`, and use `https://www.google.com/maps/search/?api=1&query=JK+Hospital+Site+No+45+Lakshmipura+Main+Road+Bengaluru+562123` for directions.

- [ ] **Step 4: Run content tests and quality commands**

Run: `pnpm test && pnpm typecheck && pnpm lint`

Expected: all commands exit 0.

- [ ] **Step 5: Commit the foundation**

Run: `git add package.json pnpm-lock.yaml tsconfig.json next.config.ts eslint.config.mjs vitest.config.ts vitest.setup.ts .gitignore src/content && git commit -m "chore: scaffold hospital website"`

Expected: one commit containing the independently testable foundation.

### Task 2: Authentic facility assets and visual system

**Files:**
- Create: `public/images/facilities/exterior.jpg`, `reception.jpg`, `emergency.jpg`, `ward.jpg`, `laboratory.jpg`
- Modify: `src/app/globals.css`
- Create: `src/app/icon.svg`

**Interfaces:**
- Consumes: facility identifiers from `hospital.facilities`.
- Produces: stable public paths `/images/facilities/<name>.jpg` and global utility/component class names used by page sections.

- [ ] **Step 1: Extract and optimize authentic photographs**

Use the supplied `1 Hospital photographs.pdf` pages as sources. Crop only the photographed image areas, export five descriptive JPEGs at a maximum width of 1800 px, remove document captions/margins, and keep natural colours. Verify each output visually.

- [ ] **Step 2: Implement the global design tokens and responsive system**

Define CSS custom properties for ivory `#f7f4ed`, ink `#153330`, teal `#0f5f59`, deep teal `#093f3b`, sage `#b8c9bc`, gold `#b89452`, and white. Add typography, layout containers, sticky header, buttons, cards, editorial grids, gallery, contact panel, footer, mobile navigation, focus-visible, reduced-motion, and breakpoints at 760 px and 1040 px.

- [ ] **Step 3: Add a simple branded SVG favicon**

Create an accessible geometric `JK`/medical-cross mark using deep teal and muted gold; avoid copying third-party marks.

- [ ] **Step 4: Verify asset dimensions and CSS parsing**

Run: `pnpm build`

Expected: build exits 0 and all five facility image paths resolve during compilation.

- [ ] **Step 5: Commit the visual foundation**

Run: `git add public/images src/app/globals.css src/app/icon.svg && git commit -m "feat: add hospital visual system and facility imagery"`

Expected: one commit containing the complete visual foundation.

### Task 3: Accessible page composition

**Files:**
- Modify: `src/app/layout.tsx`, `src/app/page.tsx`
- Create: `src/components/site-header.tsx`, `src/components/hero.tsx`, `src/components/sections.tsx`, `src/components/site-footer.tsx`
- Test: `src/components/__tests__/page.test.tsx`

**Interfaces:**
- Consumes: `hospital` from `@/content/hospital` and global class names.
- Produces: a semantic home page with section IDs matching `hospital.navigation` and native contact links.

- [ ] **Step 1: Write failing page behavior tests**

Render `Home` and assert there is one `main` landmark; headings for “Care that feels personal. Medicine that moves forward.”, “Specialist care, thoughtfully connected”, and “Find us in Lakshmipura”; visible `100 beds` and `Level 3`; a primary `tel:+917975228208` link; a `mailto:jkhospital562123@gmail.com` link; and no text matching `2022 rate` or `Book online`.

Run: `pnpm vitest run src/components/__tests__/page.test.tsx`

Expected: FAIL because the page components do not exist.

- [ ] **Step 2: Implement metadata, font loading, and layout**

Use `next/font/google` for Cormorant Garamond and Manrope. Set title template, description, canonical-ready metadata base, Open Graph fields, robots, and theme colour. Keep the root layout server-rendered.

- [ ] **Step 3: Implement accessible header and hero**

Build a sticky branded header with desktop anchor navigation, an `aria-expanded` mobile menu button, Escape-to-close behavior, and close-on-navigation. Build the hero with eyebrow, editorial headline, verified summary, primary call button, directions button, 100-bed/Level-3 proof card, and an authentic exterior image.

- [ ] **Step 4: Implement all information sections and footer**

Compose trust strip, about, specialty grid, facility gallery with `next/image`, leadership, patient journey, and contact. Add a concise notice directing life-threatening emergencies to local emergency services. Footer must display KPME number, validity, and hospital contact details.

- [ ] **Step 5: Add verified Hospital JSON-LD**

Serialize a schema.org `Hospital` object with name, address, phones, email, image, medicalSpecialty labels, and 100-bed description. Escape `<` in the serialized string before `dangerouslySetInnerHTML`.

- [ ] **Step 6: Run the page tests and full quality suite**

Run: `pnpm test && pnpm typecheck && pnpm lint && pnpm build`

Expected: all tests pass and the optimized production build exits 0.

- [ ] **Step 7: Commit the complete page**

Run: `git add src/app src/components && git commit -m "feat: build JK Hospital public website"`

Expected: one commit containing the complete user-facing experience.

### Task 4: Repository documentation and automated quality

**Files:**
- Create: `.github/workflows/ci.yml`, `.github/dependabot.yml`
- Modify: `README.md`, `.gitignore`
- Test: GitHub Actions YAML and local command parity.

**Interfaces:**
- Consumes: the package scripts from Task 1.
- Produces: CI on pull requests and pushes to `main`, weekly pnpm dependency update pull requests, and operator documentation.

- [ ] **Step 1: Add GitHub Actions CI**

Configure `actions/checkout`, `pnpm/action-setup`, and `actions/setup-node` with Node 24 and pnpm caching. Run `pnpm install --frozen-lockfile`, `pnpm lint`, `pnpm typecheck`, `pnpm test`, and `pnpm build`. Grant read-only contents permission and use concurrency cancellation per ref.

- [ ] **Step 2: Add Dependabot automation**

Configure version 2 for the `npm` ecosystem at `/`, weekly on Monday, with a limit of five open pull requests and `dependencies` labels.

- [ ] **Step 3: Document development and deployment**

Update README with verified project purpose, prerequisites (Node 24 and pnpm), exact local commands, content/privacy rules, image provenance, CI behavior, and Vercel Git production/preview behavior.

- [ ] **Step 4: Validate workflow syntax and local parity**

Run: `pnpm lint && pnpm typecheck && pnpm test && pnpm build`

Expected: all CI-equivalent commands exit 0.

- [ ] **Step 5: Commit automation and docs**

Run: `git add .github README.md .gitignore && git commit -m "ci: add quality and dependency workflows"`

Expected: one commit containing repository automation and documentation.

### Task 5: GitHub publication and Vercel production deployment

**Files:**
- Modify only if generated by tooling: `.vercel/project.json`
- Verify: remote repository settings, GitHub Actions run, Vercel deployment.

**Interfaces:**
- Consumes: clean tested `main` branch.
- Produces: public `https://github.com/hssling/jk-hospital` repository and a verified Vercel production URL with Git-based CI/CD.

- [ ] **Step 1: Verify CLI authentication**

Run: `gh auth status` and `vercel whoami`.

Expected: GitHub is authenticated as `hssling`; Vercel returns the intended account. If `vercel` is missing, run `npm i -g vercel` and retry.

- [ ] **Step 2: Create and push the GitHub repository**

Run: `gh repo create hssling/jk-hospital --public --source . --remote origin --push --description "Modern public website for JK Hospital, Lakshmipura, Bengaluru"`

Expected: repository is created, `origin` points to GitHub, and `main` is pushed.

- [ ] **Step 3: Deploy and link the Vercel project**

Run: `vercel --yes` followed by `vercel --prod --yes`.

Expected: project is linked, preview deployment succeeds, and a production URL is returned. Confirm the Git repository is connected and production branch is `main` so future pushes deploy automatically.

- [ ] **Step 4: Verify remote automation and production behavior**

Run: `gh run list --limit 5`, `vercel inspect <production-url>`, and make HTTP requests to the production root and representative image path.

Expected: CI concludes successfully; deployment state is Ready; both requests return HTTP 200; HTML contains `JK Hospital`, `100 beds`, the primary phone, email, and KPME registration number.

- [ ] **Step 5: Verify responsive presentation in a real browser**

Inspect at approximately 390x844, 768x1024, and 1440x900. Confirm navigation, menu, anchors, calls, email, directions, typography, image crops, focus visibility, no horizontal overflow, and reduced-motion behavior.

- [ ] **Step 6: Commit the Vercel linkage metadata if appropriate**

Keep `.vercel` ignored because it contains local project linkage. Commit only intentional documentation changes, then ensure `git status --short` shows no generated site files or private source documents staged.

