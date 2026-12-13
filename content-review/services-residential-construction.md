# Residential Construction (`/services/residential-construction`) — Content Audit & Copy Draft

> **Scope:** `/services/residential-construction` only. No code or design has been modified.

---

## 1. Current Copy

### Meta & Schema
- **Meta Title:** `Residential Construction in Bangalore | Turnkey Home Builders` (rendered with root template: 78 chars)
- **Meta Description:** `Trusted residential construction in Bangalore. Gowin Buildworks delivers custom turnkey homes with itemised estimates, stage-wise payments, and regular WhatsApp updates.` (176 chars)
- **Schema:** `Service`, `FAQPage`, `BreadcrumbList` (`Home` → `Services` → `Residential Construction`)

### Hero
- **Sheet Label:** `A-04 / Residential Construction`
- **H1:** `Residential Construction in Bangalore`
- **Hero Description:** `We build independent homes across Bangalore with itemised estimates, written material brand lists, stage-wise payments, and regular WhatsApp photo updates.`
- **CTAs:** `Request Estimate` | `View Related Projects`

### What's Included (`What's Included in Residential Construction`)
- **Tagline:** `Custom independent homes engineered for Bangalore's climate and urban plots.`
- **6 Items:**
  1. `Detailed scope walkthrough against your approved drawings before site work begins`
  2. `Foundation and RCC framed structure with material brands agreed in writing before work starts`
  3. `Complete masonry, plastering, waterproofing, and roof & terrace heat-proofing`
  4. `Concealed plumbing, electrical, rainwater harvesting, and sump/overhead tank works`
  5. `Flooring, door-window joinery, kitchen cabinetry, painting, and external compound works`
  6. `Regular photo and progress updates on WhatsApp at every construction stage`

### Key Advantages (`Why choose Gowin Buildworks`)
1. `One team taking responsibility from excavation to key handover`
2. `Itemised estimate and material brands agreed in writing before work starts`
3. `Stage-wise payments linked to completed site progress`
4. `Regular WhatsApp photo updates without having to chase for news`
- **Bottom Area Links:** `Whitefield` • `HSR Layout` • `JP Nagar` • `All Areas`

### Execution Methodology (`How we deliver Residential Construction`)
1. `01` **Site Visit & Brief:** `We visit your Bangalore plot, review site access, and understand what you want to build.`
2. `02` **Plan & Scope Lock:** `We go through your drawings with you and list every material and specification in writing.`
3. `03` **Estimate & Schedule:** `You get an itemised estimate and stage-by-stage schedule. Work begins once approved plans are in hand.`
4. `04` **Execution & Key Handover:** `Stage-wise construction with WhatsApp photo updates, room-by-room snag check, and key handover.`

### Related Portfolio & FAQs & Form
- **Related Projects:** `Indiranagar Courtyard Residence`, `JP Nagar Contemporary Home`
- **FAQs (3):**
  1. *What does turnkey residential construction include?*
  2. *How do I know material quality won't be compromised?*
  3. *Do you handle BBMP or BDA plan approvals?*
- **Enquiry Form Heading:** `Get a Free Residential Construction Quote`

---

## 2. Claims to Verify

| Text | Location | Suggested Neutral Replacement |
| :--- | :--- | :--- |
| `engineered for Bangalore's climate` | Tagline (`data/services.ts`) | `Built for Bangalore's monsoon, summer heat and site conditions.` |
| `rainwater harvesting, and sump/overhead tank works` / `kitchen cabinetry, painting, and external compound works` | `whatsIncluded` bullets #4–5 | `[PLACEHOLDER: Confirm whether kitchen cabinetry, rainwater harvesting and compound wall are standard or optional scope]` |
| `Get a Free Residential Construction Quote` | Enquiry Form heading (`app/services/[slug]/page.tsx`) | `Request a Residential Construction Estimate` (remove `"Free"`) |
| `View Related Projects` + `Related Bangalore Projects` (`Indiranagar`, `JP Nagar`) + Area links (`Whitefield`, `HSR Layout`, `JP Nagar`) | `app/services/[slug]/page.tsx` | Avoid implying past builds in specific localities until real projects are confirmed. |

---

## 3. Generic & Duplicated Phrases to Rewrite

1. `"Trusted residential construction in Bangalore."` — Generic filler in meta description.
2. `"without having to chase for news"` — Slightly casual; rewrite in composed tone.
3. `"Get a Free ... Quote"` — Repeated template heading across all 6 service pages (`app/services/[slug]/page.tsx:346`).

---

## 4. Contradictions With Confirmed Facts

1. **Hero/Form `"Free Quote"`:** Page template still outputs `"Get a Free Residential Construction Quote"`.
2. **Meta Title & Description Length:** Meta title with template is 78 chars; meta description is 176 chars.
3. **Hidden Photo Updates Detail:** Doesn't yet highlight the confirmed practice of sending photos of **steel before concrete, plumbing and conduits before plastering and tiling, and waterproofing before screed or flooring** before they are covered.

---

## 5. Proposed Page Structure

| Section | One-Line Purpose |
| :--- | :--- |
| **1. Hero** | Position Gowin Buildworks as a contractor-led turnkey home builder in Bangalore once approved plans are in hand. |
| **2. What's Included** | List the confirmed civil, behind-the-wall, and finishing scope clearly. |
| **3. How We Keep You Informed** | Highlight regular contractor site supervision, stage-wise payments, and WhatsApp photos of hidden work before it is covered. |
| **4. 4-Step Delivery Process** | Walk through Site Visit, Scope Lock, Estimate & Schedule, and Execution to Key Handover. |
| **5. Service FAQs (5)** | Answer practical homeowner concerns about approvals, material brands, payments, and progress updates. |
| **6. Estimate Request Form & CTA** | Capture plot details cleanly for an itemised estimate. |

---

## 6. Drafted New Copy

- **Meta Title (56 chars with `title.absolute`):** `Turnkey Home Construction in Bangalore | Gowin Buildworks`
- **Meta Description (152 chars):** `Turnkey and new home construction in Bangalore once approved plans are in hand. Itemised estimates, written material brands, and regular WhatsApp updates.`
- **H1:** `Turnkey & New Home Construction in Bangalore`
- **Hero Subtext:** `Plot in. Keys out. Led by a contractor with 25 years of hands-on experience, we handle the full build once your approved plans are ready—with written material brands, stage-wise payments and regular WhatsApp updates.`
- **What's Included:**
  - `Detailed walkthrough of your approved drawings and site conditions before work starts`
  - `Written list of material brands and specifications agreed before excavation`
  - `Foundation and RCC structure, with WhatsApp photos of steel reinforcement before concrete is poured`
  - `Masonry, plastering, waterproofing and roof and terrace heat-proofing`
  - `Concealed plumbing and electrical conduits, photographed before plastering and tiling`
  - `[PLACEHOLDER: Confirm finishing scope—flooring, doors/windows, painting, sump/overhead tank, compound wall]`
- **FAQs (5):**
  1. **What does turnkey home construction include?** `Once your approved plans are in hand, we handle civil structure, waterproofing, plumbing, electrical, painting and finishing under one point of contact.`
  2. **Do you arrange BBMP or BDA plan approvals?** `No. Plan sanction is arranged by the owner. Construction begins once approved plans are ready.`
  3. **How do I verify the work hidden behind walls and slabs?** `We send WhatsApp photos of steel before concrete, plumbing and conduits before plastering and tiling, and waterproofing before screed or flooring.`
  4. **How are material brands and costs handled?** `You receive an itemised estimate and a written list of material brands before work starts. Payments follow completed stages of work.`
  5. **Who supervises the construction site?** `The contractor supervises sites regularly and is responsible for each project, supported by a team member.`

---

## 7. Questions for the Owner

1. Which items are standard in your turnkey residential scope versus optional add-ons (e.g. compound wall, sump/overhead tank, rainwater harvesting, kitchen carpentry, wardrobes)?
2. At what stage of drawings do homeowners typically approach you (before hiring an architect/draftsman, or after BBMP/BDA approval is complete)?
3. What is a typical timeline range for a standard residential home build once work starts, or do you prefer not to state any timeline on the page?
