# Sri Vidya Chetana Degree College
# Master Website Design System

**Version:** 2.0  
**Design Direction:** Modern Premium Academic  
**Purpose:** Complete visual identity and UI/UX specification for the website modernization.

---

## 1. Design Vision

Transform Sri Vidya Chetana Degree College's website into a sophisticated, contemporary educational institution platform.

The website should communicate:

- Academic credibility
- Modern education
- Professional excellence
- Career opportunities
- Institutional trust
- Student-focused learning

The design must feel like a premium contemporary university website rather than a traditional college template.

### Design principles

1. Clarity over decoration.
2. Typography over unnecessary graphics.
3. Structured layouts over repetitive cards.
4. Meaningful animations over decorative motion.
5. Consistency across every page.
6. Accessibility and performance by default.

---

## 2. Brand Color System

Replace the previous Navy Blue and Gold visual system with the following new palette.

### Primary colors

| Token | Hex | Usage |
|---|---|---|
| Midnight Ink | #14213D | Primary dark backgrounds, headings |
| Cobalt Blue | #3157D5 | Primary brand color, buttons, links |
| Deep Cobalt | #2546B8 | Hover and active states |
| Teal | #13B8A6 | Secondary accent and highlights |
| Soft Cloud | #F7F9FC | Main page background |
| Pure White | #FFFFFF | Cards and content surfaces |

### Neutral colors

| Token | Hex | Usage |
|---|---|---|
| Slate 900 | #202B3C | Primary text |
| Slate 700 | #475569 | Secondary text |
| Slate 500 | #68758A | Muted text |
| Slate 300 | #CBD5E1 | Dividers |
| Slate 200 | #E5EAF1 | Borders |
| Slate 100 | #F1F5F9 | Subtle backgrounds |

### Color usage rules

- Use Cobalt Blue as the primary interactive color.
- Use Midnight Ink for strong headings and dark sections.
- Use Teal sparingly for secondary emphasis.
- Use white and Soft Cloud as the dominant surfaces.
- Avoid using every brand color in every component.
- Do not introduce random gradients.
- Ensure all text/background combinations meet WCAG AA contrast wherever possible.

---

## 3. Typography System

### Font families

**Display and headings:** Manrope

**Body and interface:** Inter

**Technical labels:** IBM Plex Mono

Use appropriate fallback fonts.

### Typography scale

| Element | Desktop | Mobile | Weight |
|---|---|---|---|
| Hero heading | 64px | 40px | 750 |
| H1 | 52px | 36px | 700 |
| H2 | 40px | 30px | 700 |
| H3 | 28px | 23px | 650 |
| H4 | 21px | 19px | 600 |
| Body large | 18px | 17px | 400 |
| Body | 16px | 15px | 400 |
| Small | 14px | 13px | 400 |
| Caption | 12px | 12px | 500 |

### Typography rules

- Use Manrope for all major headings.
- Use Inter for paragraphs, forms, buttons and navigation.
- Use comfortable line heights.
- Avoid excessive uppercase text.
- Avoid excessively bold paragraphs.
- Maintain consistent heading hierarchy.
- Use fluid typography where appropriate with CSS `clamp()`.

---

## 4. Layout and Spacing System

Use a consistent 8px-based spacing scale.

| Token | Value |
|---|---|
| XS | 4px |
| SM | 8px |
| MD | 16px |
| LG | 24px |
| XL | 32px |
| 2XL | 48px |
| 3XL | 64px |
| 4XL | 88px |
| 5XL | 112px |

### Container system

- Maximum content width: 1280px.
- Standard content width: 1160px.
- Narrow reading width: 760px.
- Desktop horizontal padding: 40px.
- Tablet horizontal padding: 28px.
- Mobile horizontal padding: 20px.

### Section spacing

- Desktop: 88–112px vertical padding.
- Tablet: 64–80px.
- Mobile: 48–64px.

Maintain generous whitespace without making pages unnecessarily long.

---

## 5. Component Design Language

### Buttons

Primary:
- Cobalt Blue background.
- White text.
- 10–12px radius.
- Medium-to-semibold typography.
- Subtle hover transition.

Secondary:
- White or transparent background.
- Cobalt border or text.
- Same dimensions as primary buttons.

Avoid:
- Oversized pill buttons everywhere.
- Excessive gradients.
- Unnecessary glow.
- Decorative emoji icons.

### Cards

- White surface.
- 1px subtle border.
- 14–18px radius.
- Very subtle shadow.
- 24–28px internal padding.
- Consistent hover elevation.
- No excessive glassmorphism.

### Inputs

- Clear labels.
- White background.
- Slate border.
- 10px radius.
- Visible focus ring in Cobalt Blue.
- Proper validation and error states.

### Icons

Use Lucide React consistently.

- Prefer outline icons.
- Standard sizes: 18px, 20px and 24px.
- Keep stroke widths consistent.
- Avoid random emojis and decorative Unicode symbols.
- Use icons only when they improve understanding.

---

## 6. Navigation and Header

Create a refined institutional navigation experience.

- White or soft-cloud header surface.
- Clear logo placement.
- Midnight Ink navigation text.
- Cobalt active state.
- Clean dropdown menus.
- Subtle bottom border.
- Responsive mobile navigation.
- Prominent admissions CTA.

Preserve every existing route, navigation item, Register and Login destination.

Do not remove institutional contact information.

---

## 7. Hero Section Design

Use a modern editorial layout.

Recommended composition:

- Small institutional eyebrow label.
- Large Manrope headline.
- Supporting paragraph.
- Primary and secondary CTA.
- Large, high-quality visual on the opposite side.
- Subtle geometric background treatment where appropriate.

Avoid:
- Generic stock-photo hero templates.
- Excessive floating decorations.
- Large decorative emoji or symbols.
- Unnecessary gradients and glowing circles.

Use existing college photographs and verified institutional assets wherever possible.

---

## 8. TRISHUL Learning Model

The TRISHUL must remain a distinctive institutional identity.

### Visual requirements

- A recognizable traditional three-pronged Trishul.
- A taller central prong.
- Two symmetrical outward-curving side prongs.
- One continuous central shaft.
- Refined custom SVG artwork.

### Three pillars

1. Academic Excellence.
2. Competitive Exam Preparation.
3. Career & Skill Development.

### Presentation

- Use a premium SVG Trishul as the central visual.
- Associate each learning pillar with its corresponding prong.
- Use clean information panels.
- Use subtle line-drawing animations.
- Avoid horseshoe-like geometry.
- Avoid excessive 3D effects.

On mobile, show the Trishul first followed by three vertically stacked information panels.

---

## 9. Page-Specific Design Direction

### Homepage

- Strong editorial hero.
- Institutional introduction.
- TRISHUL Learning Model.
- Undergraduate programmes.
- Competitive exam preparation.
- Institutional strengths.
- News and announcements.
- Gallery and campus highlights.
- Admissions CTA.

### About

- Clean institutional introduction.
- Vision and mission.
- Core values.
- Leadership information.
- College highlights.

### Courses

- Premium academic programme catalog.
- Consistent course cards.
- Readable individual programme details.
- Clear enquiry CTAs.

### Competitive Exams

- Structured exam categories.
- Distinctive programme presentations.
- Clear explanation of existing offerings.

### Departments

- Organized academic department layouts.
- Readable academic information.

### Why Choose Us

- Strong visual hierarchy.
- Existing institutional strengths.
- Clean feature presentation.

### News and Job Updates

- Editorial card layouts.
- Clear dates and categories where available.
- Readable announcement details.

### Downloads

- Structured document list.
- Clear download actions.
- Professional empty state.

### Gallery

- Clean image grid.
- Consistent aspect ratios.
- Accessible lightbox.

### Admissions

- Focused enquiry experience.
- Clear form hierarchy.
- Accessible validation.
- Strong admissions CTA.

### Contact

- Professional contact layout.
- Clearly presented verified contact details.
- Usable contact links.

### Policy pages

- Narrow reading width.
- Strong typography.
- Clear section headings.
- Comfortable paragraph spacing.

---

## 10. Motion and Interaction

Use Motion / Framer Motion if already installed.

Recommended:
- Fade and translate entrance.
- Staggered card reveal.
- Subtle image parallax only where appropriate.
- Smooth navigation transitions.
- Button hover transitions.
- SVG Trishul drawing animation.

Animation durations:
- Micro interactions: 150–200ms.
- Component transitions: 250–350ms.
- Section entrances: 400–650ms.

Requirements:
- Avoid continuous distracting animations.
- Respect `prefers-reduced-motion`.
- Avoid unnecessary animation libraries.
- Keep interactions performant.

---

## 11. Responsive Design

### Desktop
- Wide editorial layouts.
- Strong visual hierarchy.
- Multi-column content.

### Tablet
- Balanced two-column layouts.
- Comfortable card widths.
- Appropriate heading scaling.

### Mobile
- Single-column layouts where appropriate.
- Readable typography.
- Full-width CTAs when useful.
- No horizontal overflow.
- Accessible navigation.
- Comfortable touch targets.
- Simplified diagrams.

Test at:
- 1440px
- 1280px
- 1024px
- 768px
- 390px
- 360px

---

## 12. Accessibility

Target WCAG 2.2 AA where practical.

- Semantic HTML.
- Correct heading hierarchy.
- Accessible form labels.
- Keyboard navigation.
- Visible focus indicators.
- Descriptive image alt text.
- Sufficient color contrast.
- Accessible dropdowns and modals.
- Reduced-motion support.

---

## 13. Performance

- Optimize images.
- Prefer WebP or AVIF where supported.
- Lazy-load below-the-fold images.
- Prioritize the main hero image.
- Avoid unnecessary dependencies.
- Avoid excessive animation.
- Maintain efficient component rendering.
- Prevent layout shifts.

---

## 14. Technical Design Tokens

Create centralized CSS variables and reuse them across the application.

Suggested structure:

```css
:root {
  --color-primary: #3157D5;
  --color-primary-dark: #2546B8;
  --color-secondary: #13B8A6;
  --color-ink: #14213D;

  --color-background: #F7F9FC;
  --color-surface: #FFFFFF;

  --color-text: #202B3C;
  --color-muted: #68758A;
  --color-border: #E5EAF1;

  --font-display: "Manrope", sans-serif;
  --font-body: "Inter", sans-serif;
  --font-mono: "IBM Plex Mono", monospace;

  --radius-sm: 8px;
  --radius-md: 12px;
  --radius-lg: 16px;
  --radius-xl: 22px;

  --shadow-card: 0 4px 20px rgba(20, 33, 61, 0.05);
  --shadow-hover: 0 12px 32px rgba(20, 33, 61, 0.09);

  --container-width: 1280px;
}
```

Use these tokens as the single source of truth. Do not duplicate color values throughout components unnecessarily.

---

## 15. Implementation Rules

1. This document is the master visual reference for the entire website.
2. Inspect the existing project before implementing the new theme.
3. Update global design tokens centrally.
4. Migrate shared components consistently.
5. Apply the design system to every existing route.
6. Preserve existing institutional content and factual information.
7. Preserve every route, link, form and working interaction.
8. Do not replace real college photographs with unrelated stock images.
9. Do not invent achievements, statistics or institutional claims.
10. Avoid unnecessary dependencies and unrelated architectural changes.

### Important migration strategy

Implement in controlled stages:

- First: Global tokens, typography and shared components.
- Second: Header, Footer and navigation.
- Third: Homepage and TRISHUL.
- Fourth: About and academic pages.
- Fifth: Competitive exams, departments and informational pages.
- Sixth: Admissions, Contact, Policies and Chatbot.
- Final: Full responsive, accessibility, SEO and performance audit.

Do not attempt an uncontrolled rewrite of the entire application in one pass.

---

## Final Design Standard

The finished website should look:

- Contemporary.
- Premium.
- Academic.
- Trustworthy.
- Clean.
- Consistent.
- Responsive.
- Distinctive.

**The goal is a complete visual evolution of Sri Vidya Chetana Degree College, not a change to its institutional identity or content.**