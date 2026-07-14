# JK Hospital Website Design

## Objective

Create a modern, classy, informative public website for JK Hospital in Lakshmipura, Bengaluru. The site should build trust quickly, make urgent contact and directions easy on mobile devices, and accurately represent the hospital's current registered capabilities.

## Verified public facts

- Name: JK Hospital
- Address: Site No. 45, Lakshmipura Main Road, Near Anjaneya Temple, Lakshmipura, Bengaluru 562123
- Phone: 79752 28208, 89410 87719, 080 2957 7111
- Email: jkhospital562123@gmail.com
- KPME registration: BLU12273ALHL3
- Classification: Hospital Level 3, non-teaching, with super-specialty services, allopathy
- Capacity: 100 beds
- Registration validity: 22 September 2030
- Medical Director and proprietor: Dr Siddalingaiah H S, MBBS, MD (Community Medicine)

The 2025 KPME certificate is authoritative where it differs from the older 2022 Level 1B submission archive.

## Visual direction

Use a calm premium healthcare system: deep teal, warm ivory, soft stone neutrals, and restrained muted-gold accents. Typography combines a refined editorial serif for major headings with a highly legible sans serif for navigation and body copy. Generous spacing, quiet motion, rounded-but-not-playful geometry, and authentic hospital photography should make the experience feel trustworthy and human rather than corporate or template-like.

## Information architecture

The primary experience is a polished single-page site with anchor navigation and dedicated legal metadata where needed. Sections:

1. Header with hospital identity, navigation, call action, and mobile menu.
2. Hero with a clear care promise, 100-bed Level 3 credential, emergency contact, and directions action.
3. Trust strip presenting registration, capacity, service availability, and Lakshmipura location.
4. About section focused on community care and clinical standards.
5. Specialities grid covering general medicine, obstetrics and gynaecology, paediatrics, general surgery, anaesthesia and critical care, diagnostics, and emergency care. Copy must avoid promising unavailable procedures.
6. Facilities section using authentic photographs for reception, emergency/casualty, wards, treatment areas, and laboratory.
7. Medical leadership section featuring only details supported by current public documents. Older consultant names will not be presented as current staff without fresh confirmation.
8. Patient journey section explaining arrival, consultation, diagnostics, treatment, and follow-up.
9. Contact section with tap-to-call, email, address, map directions, and a concise emergency notice.
10. Footer with registration details, contact information, and a medical-emergency disclaimer.

## Content and privacy rules

- Do not publish private certificates, signatures, personal registration documents, payment records, affidavits, or staff contact details from the submission archive.
- Do not publish the 2022 rate list because its own notice says rates may change and it predates the hospital's current 100-bed Level 3 registration.
- Use original facility photographs extracted from the provided hospital photograph document; crop and optimize them for the web without materially altering what they depict.
- Do not claim continuous availability, accreditation, insurance support, or specific treatments unless verified.
- Contact calls-to-action may use the documented hospital phone numbers and email address.

## Architecture

Build with Next.js App Router and TypeScript. Keep content in typed local data so facts and service descriptions can be updated without restructuring components. Use reusable components for navigation, section headers, service cards, facility gallery, calls-to-action, and footer. Prefer server-rendered static output and avoid a database or custom backend because no dynamic patient data is required.

Use optimized local images, semantic HTML, responsive CSS, accessible keyboard interactions, visible focus states, reduced-motion support, and metadata suitable for local search and social sharing. Add JSON-LD for the hospital using verified facts only.

## Interaction and error handling

- The mobile navigation must open and close accessibly and return focus predictably.
- Anchor navigation must account for the sticky header.
- Phone, email, and directions actions use native links and remain usable if JavaScript fails.
- Images include meaningful alternative text and graceful sizing to prevent layout shifts.
- No patient-data collection form is included in the initial release, avoiding privacy and delivery failure risks. Appointments are initiated by phone.

## Testing and acceptance criteria

- Type checking, linting, and production build pass locally and in GitHub Actions.
- Core content and contact links are covered by automated tests.
- Layout is verified at representative mobile, tablet, and desktop widths.
- There is no horizontal overflow, clipped content, broken imagery, or inaccessible low-contrast text.
- Lighthouse-oriented fundamentals are present: semantic landmarks, descriptive metadata, optimized images, and minimal client-side JavaScript.
- The production Vercel URL loads successfully, primary navigation works, and call, email, and directions links resolve correctly.

## Delivery and automation

Create the public GitHub repository `hssling/jk-hospital`, push the main branch, and connect it to Vercel. Vercel will provide preview deployments for pull requests and production deployments from `main`. Add GitHub Actions for install, lint, type checking, tests, and production build, plus Dependabot for weekly dependency updates. Repository secrets will not contain patient or clinical data.

