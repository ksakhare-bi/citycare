CityCare Hospital — UI Design System & Specification 

Confidential 

# **CITYCARE HOSPITAL** 

Website UI Design System & Specification 

Design Document v1.0 December 2026 

A complete design system and UI specification for a modern, accessible, patient-centric hospital website. Covers visual language, components, page layouts, responsive behavior, and accessibility requirements. 

### **Core Design Principles** 

1. **Trust First** — Every visual and interaction must build confidence in care quality. 

2. **Task-Oriented** — Navigation and hierarchy organized around patient goals, not hospital departments. 

3. **Accessible by Default** — WCAG 2.2 AA, high contrast, keyboard, screen-reader friendly. 

4. **Mobile-First Speed** — Designed for phones first; Core Web Vitals targets enforced. 

5. **Calm & Human** — Soft colors, authentic imagery, plain language, reduced anxiety. 

Design Document v1.0  |  December 2026 

Page 1 

CityCare Hospital — UI Design System & Specification 

Confidential 

## **1. Design System** 

### **1.1 Color Palette** 

Primary palette uses calming blues and teals associated with healthcare trust and healing. Neutrals provide hierarchy and readability. Semantic colors are reserved for status only. 



<!-- Start of picture text -->
Primary Blue Primary Teal Accent Teal Soft Blue BG<br>#0B6E99 #0D9488 #14B8A6 #E0F2FE<br>Dark Text Body Text Muted Text Border / Divider<br>#0F172A #334155 #64748B #E2E8F0<br>Success Warning Error / Emergency Page Background<br>#059669 #D97706 #DC2626 #F8FAFC<br><!-- End of picture text -->

**Usage rules:** Primary Blue for headers, primary CTAs, and key links. Teal for secondary actions and accents. Soft Blue/Teal only for backgrounds and subtle highlights. Emergency red reserved exclusively for emergency contact and critical alerts. Never use pure black (#000) for body text — use Dark Text or Body Text. 

### **1.2 Typography** 

System font stack for performance and native feel. Fallback: Inter / system-ui / -apple-system / BlinkMacSystemFont / Segoe UI / Roboto / Helvetica Neue / Arial / sans-serif. 

|**Style**|**Size / Weight**|**Line Height**|**Usage**|
|---|---|---|---|
|Display / Hero H1|32–40 px / Bold (700)|1.15–1.2|Homepage hero only|
|Page Title H1|28 px / Bold|1.25|Main page headings|
|Section H2|22 px / SemiBold (600)|1.3|Major sections|
|Subsection H3|18 px / SemiBold|1.35|Cards, sub-sections|
|Body|16 px / Regular (400)|1.6|Paragraphs, descriptions|
|Small / Meta|14 px / Regular|1.5|Captions, helper text, labels|
|Button / CTA|15–16 px / SemiBold|1.2|All interactive buttons|



Minimum body text size on mobile: 16 px. Never go below 14 px for any readable content. Line length ideally 60–75 characters for long-form content. 

### **1.3 Spacing & Layout Grid** 

Base unit: 4 px. Spacing scale: 4, 8, 12, 16, 24, 32, 48, 64, 96 px. Desktop content max-width: 1200–1280 px centered. Side padding: 24–32 px. Mobile side padding: 16 px. Section vertical rhythm: 48–64 px between major sections. Card internal padding: 20–24 px. Gap between cards in grids: 16–24 px. 

### **1.4 Elevation & Shadows** 

Use subtle elevation only. Cards: 0 1px 3px rgba(15,23,42,0.08), 0 1px 2px rgba(15,23,42,0.04). Hover / elevated: 0 4px 12px rgba(15,23,42,0.1). Modals: 0 20px 40px rgba(15,23,42,0.15). Avoid heavy drop shadows that feel dated or non-medical. 

Design Document v1.0  |  December 2026 

Page 2 

CityCare Hospital — UI Design System & Specification 

Confidential 

### **1.5 Border Radius** 

Buttons & inputs: 8 px. Cards: 12 px. Large containers / modals: 16 px. Pills / badges: 999 px (fully rounded). Keep consistent — do not mix sharp and rounded arbitrarily. 

Design Document v1.0  |  December 2026 

Page 3 

CityCare Hospital — UI Design System & Specification 

Confidential 

## **2. Component Library** 

### **2.1 Buttons** 

All buttons must have minimum height 44 px (mobile) / 40 px (desktop) and horizontal padding ≥ 20 px. Focus ring: 2 px solid Primary Teal with 2 px offset. 

|**Variant**|**Appearance**|**Use Case**|
|---|---|---|
|Primary|Solid Primary Blue bg, white text, bold|Main conversion: Book Appointment, Find<br>Doctor|
|Secondary|Outline Primary Blue border, blue text|Secondary actions: View all, Learn more|
|Tertiary / Ghost|Text only or subtle underline, blue|Low emphasis links inside content|
|Emergency|Solid #DC2626, white text|Emergency / Call now only|
|Success|Solid #059669, white text|Confirm, Submit successful state|
|Disabled|Gray bg #94A3B8, reduced opacity|Unavailable actions|



### **2.2 Form Inputs** 

Height 44–48 px. Border 1.5 px #E2E8F0, radius 8 px. Focus: border Primary Teal + subtle glow. Label above input (never placeholder-only). Helper / error text below in 14 px. Required fields marked with asterisk. Group related fields. Max 5 fields on first step of booking. 

### **2.3 Cards** 

White background, 12 px radius, subtle shadow, 20–24 px padding. Doctor cards: photo (square or circle), name, specialty, credentials line, optional rating, primary CTA. Service cards: icon + title + short description + link. Hover: slight lift + stronger shadow. Entire card clickable where appropriate (with nested button handling). 

### **2.4 Navigation** 

**Desktop Header (sticky):** Logo left → main nav (Services, Doctors, Locations, Patients, About) → Search icon/bar → Patient Portal link → primary “Book Appointment” button → Emergency phone (always visible). Max 6–7 top-level items. Use mega-menu for Services if many specialties. 

**Mobile Header:** Logo + hamburger + sticky “Book” or phone. Bottom tab bar optional for key actions (Home, Doctors, Book, Portal, More). Large touch targets. Emergency number in top bar or sticky footer strip. 

### **2.5 Search** 

Prominent search on homepage and Find a Doctor. Predictive suggestions (doctors, specialties, conditions). Filters: Specialty, Location, Language, Gender, Insurance, Availability. Results update without full page reload when possible. 

### **2.6 Trust & Status Elements** 

Accreditation badges (NABH / equivalent) near CTAs and in footer. Doctor credentials always visible on profiles. Star ratings + review count when available. Success/error toasts: non-blocking, auto-dismiss after 4–5 s, accessible announcements. 

Design Document v1.0  |  December 2026 

Page 4 

CityCare Hospital — UI Design System & Specification 

Confidential 

## **3. Page-by-Page UI Specifications** 

### **3.1 Homepage** 

**Goal:** Instantly orient the visitor, surface the three most common tasks (Find Doctor, Book, Emergency), and build trust within the first screen. 

**Structure (top** → **bottom):** 

- Sticky global header with emergency number always visible. 

- Hero: full-width or contained. Soft background image or solid Soft Blue. Headline (e.g. “Compassionate Care, Close to Home”), 1–2 line supporting text, two primary CTAs side-by-side: “Find a Doctor” + “Book Appointment”. Optional third: “Emergency / Call Now”. 

- Quick Action strip / cards (4 items): Find a Doctor, Book Online, Locations & Directions, Insurance Accepted. 

- Featured Specialties (horizontal scroll or grid of 6–8 with icons). 

- Why Choose Us / Trust bar: years of service, accreditations, patient count or rating, short patient story. 

- Featured doctors or latest health tips (2–3 cards). 

- Footer: multi-column — Contact & map, Quick links, Departments, Legal (Privacy, Accessibility, Terms). 

**Key interactions:** Hero CTAs scroll or navigate. Search in header opens predictive results. All cards link to corresponding pages. Emergency number is click-to-call on mobile. 

### **3.2 Find a Doctor / Provider Directory** 

**Goal:** Help patients quickly locate the right specialist and book. 

#### **Layout:** 

- Top: page title + search bar + filter chips or sidebar (Specialty, Location, Language, Gender, Insurance). 

- Results: responsive grid (3–4 columns desktop, 1–2 mobile) of doctor cards. 

- Each card: professional photo, full name + credentials (MD, etc.), specialty, languages, optional rating, “View Profile” + “Book” buttons. 

- Empty state: helpful message + link to contact or all specialties. 

- Pagination or infinite scroll with clear “Showing X of Y” indicator. 

### **3.3 Doctor Profile** 

Large professional photo, name, credentials, specialty. Short bio. Education & experience. Clinical interests. Languages spoken. OPD / clinic timings. Accepted insurance. Patient reviews (if available). Primary sticky CTA: “Book Appointment with [Name]”. Secondary: Call clinic, Share profile. Related doctors or same specialty links. 

### **3.4 Services & Departments** 

Overview page with searchable or categorized list of specialties. Individual specialty pages: plain-language description of conditions treated, key procedures, facilities, linked doctors, “Book in this department” CTA, FAQs. Keep language patient-friendly; avoid pure medical jargon without explanation. 

### **3.5 Appointment Booking Flow** 

Multi-step but minimal friction. Preferred: 1) Choose service/doctor 2) Select date/time (or request preferred time) 3) Patient details (name, phone, email, insurance) 4) Confirm. Show progress indicator. Allow booking without login for new patients. Confirmation screen with reference number, what to bring, and calendar add option. SMS/email confirmation. Error states must be clear and recoverable. 

### **3.6 Locations & Directions** 

Map embed (Google Maps or equivalent), address, phone (click-to-call), hours, parking instructions, public transport tips, entrance information, visiting hours. Multi-location: list + map markers + individual detail pages. 

### **3.7 Patient Portal, Insurance, Resources** 

Design Document v1.0  |  December 2026 

Page 5 

CityCare Hospital — UI Design System & Specification 

Confidential 

Patient Portal: clear login button + short explanation of features (results, messaging, billing, refills). Insurance page: list of accepted plans, cashless process steps, estimate request form. Resources: downloadable forms, pre-visit checklist, health library / blog index, FAQs. All forms must include privacy consent and be mobile-friendly. 

### **3.8 About, Contact & Legal** 

About: mission, history, leadership, facilities highlights, accreditations with logos. Contact: form + multiple channels (phone, WhatsApp, email), map, hours. Legal: Privacy Policy, Terms of Use, Accessibility Statement, Notice of Privacy Practices, Nondiscrimination. These pages use the same clean layout with clear headings and readable body text. 

Design Document v1.0  |  December 2026 

Page 6 

CityCare Hospital — UI Design System & Specification 

Confidential 

## **4. Responsive Behavior & Mobile UX** 

Design mobile-first. Breakpoints suggested: Mobile < 640 px, Tablet 640–1023 px, Desktop ≥ 1024 px. Critical mobile rules: 

- Touch targets ≥ 44 × 44 px. 

- Click-to-call on every phone number. 

- Sticky or floating primary CTA (Book / Call) within thumb reach. 

- Hamburger menu with clear labels; consider bottom navigation for primary tasks. 

- Forms single-column, large inputs, minimal typing. 

- Images optimized and lazy-loaded; avoid large hero videos on mobile. 

- Test on mid-range Android devices for performance. 

## **5. Accessibility Requirements (WCAG 2.2 AA)** 

Non-negotiable. The site must be usable by people with visual, motor, cognitive, and hearing impairments. 

- Color contrast ratio ≥ 4.5:1 for normal text, ≥ 3:1 for large text and UI components. 

- All interactive elements keyboard-accessible with visible focus indicators. 

- Semantic HTML (landmarks, headings hierarchy, lists, buttons vs links). 

- Alt text for all meaningful images; decorative images empty alt. 

- Form labels properly associated; error messages announced and linked. 

- Skip-to-content link as first focusable element. 

- No reliance on color alone for meaning (pair with icons or text). 

- Motion: respect prefers-reduced-motion; keep animations subtle and optional. 

- Provide an Accessibility Statement page with contact for issues. 

- Test with screen readers (VoiceOver, NVDA) and keyboard-only navigation. 

## **6. Content & Tone Guidelines** 

Write in plain language (aim for grade 6–8 reading level where possible). Use second person (“you”, “your”) for patient-facing copy. Avoid unnecessary medical jargon; when used, briefly explain. Headlines should answer patient questions (“How do I book?”, “Which doctor treats…?”). CTAs must be action-oriented: “Book Appointment”, “Find a Doctor”, “Get Directions”, “Call Emergency” — never vague “Learn More” as the only action. Keep paragraphs short. Use bullet lists for steps and requirements. 

## **7. Performance & Technical Notes for Implementation** 

- Target Core Web Vitals: LCP < 2.5 s, INP < 200 ms, CLS < 0.1 on mobile 4G. 

- Optimize images (WebP/AVIF, correct sizes, lazy loading). 

- Minimize third-party scripts; load non-critical JS deferred. 

- Prefer system fonts or a single well-subsetted webfont family. 

- Forms that collect health-related data must follow applicable privacy regulations (HIPAA / local equivalent). 

- Structured data: MedicalOrganization, Physician, LocalBusiness, FAQPage, BreadcrumbList. 

- Analytics: respect privacy; avoid tracking that conflicts with healthcare regulations. 

Design Document v1.0  |  December 2026 

Page 7 

CityCare Hospital — UI Design System & Specification 

Confidential 

## **8. Design Handoff Checklist** 

Before development begins, ensure the following are delivered or defined: 

I Final color tokens and typography scale in design tool (Figma / equivalent). 

- I Component library with all states (default, hover, focus, active, disabled, error). 

- I Desktop and mobile layouts for every key page listed in Section 3. 

- I Responsive behavior notes and breakpoint rules. 

- I Icon set (consistent style, accessible labels). 

- I Placeholder / real photography guidelines and image sizes. 

- I Accessibility annotation (focus order, ARIA where needed). 

- I Content inventory and tone guidelines given to writers. 

- I Error, empty, loading, and success states for forms and search. 

- I Emergency number and contact details confirmed for every page. 

## **9. Recommended Next Steps** 

1. Create high-fidelity mockups in Figma (or similar) following this system — start with Homepage, Find a Doctor, Doctor Profile, and Booking flow. 

2. Prototype key user flows (book appointment, find + filter doctor) for usability testing with 5–8 representative users. 

3. Conduct accessibility audit (automated + manual) before launch. 

4. Gather real hospital assets: logo, doctor photos, facility images, accreditation badges, exact contact details, insurance list. 

5. Define content ownership and update process for doctors, services, and news. 

> _This document is the single source of truth for visual and interaction design of the CityCare Hospital website. All design and development work should reference and adhere to these specifications._ 

_— End of Design Document —_ 

Design Document v1.0  |  December 2026 

Page 8 

