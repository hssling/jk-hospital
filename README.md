# JK Hospital

Modern public website for JK Hospital, a 100-bed KPME Level 3 hospital in Lakshmipura, Bengaluru.

Production: [jk-hospital-pearl.vercel.app](https://jk-hospital-pearl.vercel.app)

## Development

Requirements:

- Node.js 24
- pnpm 11.7 or newer

```bash
pnpm install
pnpm dev
```

Open `http://localhost:3000`.

Quality checks:

```bash
pnpm lint
pnpm typecheck
pnpm test
pnpm build
```

## Content maintenance

Verified hospital information, contact details, services, facilities, and navigation live in `src/content/hospital.ts`. Update that module instead of duplicating facts in components.

Content rules:

- The 2025 KPME certificate is the current authority for registration, classification, capacity, and validity.
- Do not publish private credentials, signatures, payment documents, affidavits, staff contact details, or the obsolete 2022 price list.
- Do not add claims about availability, accreditation, insurance, or procedures without current written confirmation.
- This site does not collect patient data. Appointments and enquiries begin by phone or email.

Facility images in `public/images/facilities` were extracted from the hospital photograph PDF supplied by JK Hospital. They are authentic photographs and should not be replaced with stock imagery without approval.

## CI/CD

GitHub Actions runs linting, TypeScript checks, Vitest, and the production build for pull requests and pushes to `main`. Dependabot checks pnpm dependencies weekly.

Vercel Git integration provides:

- Preview deployments for pull requests and non-production branches.
- Production deployment from `main` after each push.
- Deployment status checks on the related GitHub commit or pull request.

The `.vercel` directory and environment files are intentionally ignored. No Vercel token is required in this repository because production deployment uses Vercel's Git integration rather than a duplicate GitHub Actions deployment job.

## Verified public contact

- Primary phone: +91 89410 87719
- Email: jkhospital562123@gmail.com
- Address: Site No. 45, Lakshmipura Main Road, Near Anjaneya Temple, Lakshmipura, Bengaluru 562123
- KPME registration: BLU12273ALHL3, valid through 22 September 2030
