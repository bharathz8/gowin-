# Services Overview (`/services`) — Content Audit & Copy Draft

> **Scope:** `/services` overview page only. No code or design has been modified.

---

## 1. Current Copy (`/services`)

### Meta & Schema (`app/services/page.tsx` + `app/layout.tsx`)
- **Meta Title:** `Construction & Contracting Services in Bangalore` (rendered with root template: `Construction & Contracting Services in Bangalore | Gowin Buildworks`)
- **Meta Description:** `Explore turnkey residential construction, commercial construction, home renovation, plumbing, electrical, and interior finishing services in Bangalore by Gowin Buildworks.`
- **Canonical:** `/services`
- **Schema:** `BreadcrumbList` (`Home` → `Services`), site-wide `WebSite` + `GeneralContractor`.

### Hero Section
- **Breadcrumbs:** `Home` / `Services`
- **Sheet Label:** `A-04 / DISCIPLINES` | `REV 01`
- **H1:** `Construction & Contracting Services in Bangalore`
- **Intro:** `Whether you are building a new home once your plans are approved, developing a commercial property, or renovating an existing space, Gowin Buildworks delivers coordinated construction and finishing across Bangalore.`

### Service Cards Grid (6 Cards Currently Rendered from `data/services.ts`)
1. **Residential Construction:** `Turnkey home construction in Bangalore once your approved plans are in hand—civil structure, plumbing, electrical, waterproofing, painting, and finishing.` (Bullets: first 3 `whatsIncluded` items; CTA: `Explore Residential Construction`)
2. **Commercial Construction:** `Turnkey execution for retail showrooms, boutique offices, clinics, and mixed-use commercial buildings across Bangalore.` (CTA: `Explore Commercial Construction`)
3. **Renovation & Remodeling:** `Structural strengthening, layout reconfiguration, waterproofing, and complete aesthetic upgrades for existing Bangalore homes.` (CTA: `Explore Renovation & Remodeling`)
4. **Plumbing Services:** `Engineered residential and commercial plumbing installations, hydro-pneumatic systems, solar/heat-pump piping, and rainwater harvesting.` (CTA: `Explore Plumbing Services`)
5. **Electrical Services:** `Complete residential and commercial electrical contracting: load calculation, concealed conduiting, earthing, DB dressing, and smart lighting.` (CTA: `Explore Electrical Services`)
6. **Interior & Finishing:** `Interior and exterior painting, modular kitchens, wardrobes, false ceilings, stone cladding, custom joinery, and lighting.` (CTA: `Explore Interior & Finishing`)

### Closing CTA (`CtaBanner`)
- **H2:** `Planning to build or renovate in Bangalore?`
- **Subtitle:** `Share your plot details and requirements for an itemised turnkey estimate and written material list.`
- **Buttons:** `Get a Project Estimate` | `+91 99458 90021`

---

## 2. Claims to Verify

| Text | Location | Suggested Neutral Replacement |
| :--- | :--- | :--- |
| `Engineered residential and commercial plumbing installations` | Plumbing card summary (`data/services.ts` → `/services`) | `Residential and commercial plumbing installations, concealed water lines, drainage and fixture fitting.` |
| `retail showrooms, boutique offices, clinics, and mixed-use commercial buildings` | Commercial card summary | `Construction work for commercial spaces across Bangalore.` |
| `hydro-pneumatic systems, solar/heat-pump piping, and rainwater harvesting` | Plumbing card summary | `[PLACEHOLDER: Confirmed plumbing scope]` |
| `load calculation, concealed conduiting, earthing, DB dressing, and smart lighting` | Electrical card summary | `[PLACEHOLDER: Confirmed electrical scope]` |
| `modular kitchens, wardrobes, false ceilings, stone cladding, custom joinery` | Interior & Finishing card summary | `[PLACEHOLDER: Confirmed painting and interior finishing scope]` |
| Only 6 service cards on `/services` vs 8–9 confirmed services on `/` (missing standalone Waterproofing, Roof & Terrace Heat-Proofing, Painting) | `/services` grid vs Home page | Either list all confirmed services on `/services` or clearly group them under the active service routes. |

---

## 3. Generic & Duplicated Phrases to Rewrite

1. `"deliver coordinated construction and finishing"` — Repeats generic "coordinated" phrasing used across multiple service intros.
2. `"Explore [Service Short Title]"` — Identical CTA pattern across all 6 cards.
3. `"Custom independent homes engineered for..."` / `"Engineered residential..."` — Overuses "engineered" across multiple cards.

---

## 4. Contradictions With Confirmed Facts

1. **Service List Mismatch:** Home lists **Waterproofing**, **Roof & Terrace Heat-Proofing**, and **Painting**, whereas `/services` currently shows 6 older cards (`Residential`, `Commercial`, `Renovation & Remodeling`, `Plumbing`, `Electrical`, `Interior & Finishing`).
2. **Email / Working Days:** Footer and schema use `contact@gowinbuildworkers.com` and `9:00 AM – 7:00 PM` without days, whereas confirmed details are `contact@gowinbuildworks.com` and `Mon – Sat, 9:00 AM – 7:00 PM`.
3. **Named Commercial Types:** `/services` Commercial card still lists `"retail showrooms, boutique offices, clinics, and mixed-use commercial buildings"` instead of generic `"commercial spaces"`.

---

## 5. Proposed Page Structure (`/services`)

| Section | One-Line Purpose |
| :--- | :--- |
| **1. Hero** | Introduce Gowin Buildworks' full scope of construction and property improvement services across Bangalore. |
| **2. Service Cards Grid** | Present all confirmed services clearly (Turnkey & New Home Construction, Renovation, Commercial Construction, Waterproofing, Roof & Terrace Heat-Proofing, Painting, Plumbing, Electrical) with direct links. |
| **3. How Every Service Is Delivered** | State the shared contractor discipline: itemised estimate, written material brands, stage-wise payments, regular WhatsApp photo updates, and direct site supervision. |
| **4. Brand Principle Strip** | Reinforce the `"Cheap work may save you ₹10 today..."` quality standard across every trade. |
| **5. CTA Banner** | Invite the visitor to request an itemised estimate via `/contact` or `+91 99458 90021`. |

---

## 6. Drafted New Copy (`/services`)

- **Meta Title:** `Construction & Renovation Services in Bangalore`
- **Meta Description:** `Turnkey home construction, renovations, commercial spaces, waterproofing, roof heat-proofing, painting, plumbing and electrical across Bangalore.`
- **Hero Sheet Label:** `A-04 / SERVICES`
- **H1:** `Construction and Property Improvement Services in Bangalore`
- **Hero Subtext:** `Led by a contractor with 25 years of hands-on experience, Gowin Buildworks takes full responsibility for your build or renovation once approved plans are in hand. Plot in. Keys out.`
- **Shared Standards Strip (`How Every Job Is Run`):**
  - `Itemised estimate and written material list before work starts.`
  - `Material brands agreed in writing.`
  - `Stage-wise payments linked to visible site progress.`
  - `Regular WhatsApp updates, including photos of steel, plumbing, conduits and waterproofing before they are covered.`
  - `Regular site supervision by the contractor, supported by a team member.`

---

## 7. Questions for the Owner

1. Should **Waterproofing**, **Roof & Terrace Heat-Proofing**, and **Painting** each get their own dedicated `/services/[slug]` pages, or stay grouped with Renovation / Finishing for now?
2. Which specific finishing/interior items (e.g. tiling, doors/windows, kitchen work, carpentry) do you want listed under `/services`?
