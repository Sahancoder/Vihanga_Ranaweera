# Vihanga Portfolio Mobile Landing Page — AI Build Specification

**Reference image:** `Desktop - 6 (1).png`  
**Reference canvas size:** `534px × 2048px`  
**Main target:** Mobile-first Sinhala education/portfolio landing page  
**Design mood:** Premium, dark, bold, motivational, mathematics academy branding  
**Important instruction:** Many Sinhala text elements in the design are image/PNG assets. Do **not** try to rebuild every decorative Sinhala heading with normal HTML text unless the exact font and text are available. Use transparent PNG/SVG text assets for visual matching, and add hidden/alt text for accessibility.

---

## 1. Main Objective

Create a responsive landing page that visually matches the uploaded reference design.

The page should behave like a **mobile-first one-page portfolio/class landing page** for a mathematics teacher/academy brand. The main style is dark black background, bold Sinhala hero message, teacher cutout images, red callout ribbons, grade number graphics, biography card, and WhatsApp contact footer.

The AI/dev team must build it section by section, keeping each visual object aligned on mobile view and scaling safely on tablet/desktop.

---

## 2. Global Visual Language

### 2.1 Design Personality

| Area | Requirement |
|---|---|
| Brand feeling | Serious, premium, confident, educational |
| Audience | Sinhala-speaking students/parents, especially O/L Mathematics audience |
| Main emotion | “Math can be learned with interest/confidence” |
| Layout style | Poster-like landing page, vertically stacked, strong hero composition |
| Image style | Black/white teacher cutouts mixed with red CTA blocks |
| Typography style | Large decorative Sinhala PNG headings + clean readable body text |

### 2.2 Main Color Palette

Use these as CSS variables.

```css
:root {
  --color-bg: #080A0E;             /* main black background */
  --color-bg-soft: #111318;        /* slightly lighter dark sections */
  --color-card: #26272D;           /* biography card */
  --color-card-border: #3A3B42;

  --color-text: #F3F3F3;           /* primary white */
  --color-text-muted: #B8B8B8;     /* grey heading/body text */
  --color-text-soft: #A0A0A0;

  --color-red: #F3272D;            /* main bright ribbon red */
  --color-red-dark: #C90000;       /* footer red */
  --color-red-shadow: #8B0000;

  --color-pink: #F7E4E6;           /* grade 11 circle / image ellipse */
  --color-pink-muted: #E6CBCD;

  --color-white: #FFFFFF;
  --color-black: #000000;
}
```

### 2.3 Visual Contrast Rules

1. Background must remain almost pure black.
2. White Sinhala headings must be very bright.
3. Grey subtitle/secondary heading must appear behind or below white title.
4. Red areas must be strong and saturated.
5. Body text should be white or light grey only.
6. Do not add many colors. The design depends on black + white + red.

---

## 3. Recommended Tech Stack

### Option A — Simple Static Site

Use this if the site will be shared as a simple website.

```text
HTML
CSS
JavaScript
GSAP or AOS for scroll animations
```

### Option B — Modern Portfolio Site

Use this if deploying on Vercel.

```text
Next.js
React
Tailwind CSS
Framer Motion or GSAP
next/image
```

### Option C — Fully Offline Shareable Folder

Use this if sending as a local HTML folder.

```text
index.html
styles.css
script.js
/assets
```

---

## 4. Asset Strategy

The reference design uses many visual objects. Treat them as separate assets.

### 4.1 Required Assets

```text
/public/assets/
  brand/
    logo-main.png
    logo-white.png
    signature-white.png

  hero/
    hero-teacher-sitting.png
    hero-math-board-bg.png
    hero-title-white.png
    hero-title-grey.png

  classes/
    teacher-headphone-cutout.png
    grades-6-10.png
    grade-11-circle.png
    class-red-ribbon.png
    class-title-text.png
    class-description-text.png

  about/
    about-red-ribbon.png
    about-title-text.png
    about-card-bg.png

  footer/
    whatsapp-icon.png
```

### 4.2 PNG Text Handling

Because the Sinhala text appears decorative and likely exported as PNG:

```text
Visual text = image asset
Readable text = hidden semantic HTML / alt text
```

Example:

```html
<img
  src="/assets/hero/hero-title-white.png"
  alt="ආසාවෙන්"
  class="hero-title hero-title-white"
/>

<span class="sr-only">
  ආසාවෙන් ඉගෙනගන්න
</span>
```

### 4.3 Important PNG Rules

1. Export text PNGs with transparent backgrounds.
2. Use `object-fit: contain`.
3. Never stretch PNGs using both fixed width and fixed height incorrectly.
4. Always define width/height or aspect-ratio to avoid layout shift.
5. Use `srcset`/responsive images if possible.
6. Use lazy loading for below-fold PNGs.
7. Use eager loading for the top hero logo/title/person image.

---

## 5. Overall Page Structure

```text
PageShell
 ├── Header / Navigation
 ├── Hero Section
 ├── Class Range Section
 ├── Class Details Text Section
 ├── About Teacher Section
 └── Footer Contact Section
```

Recommended component names:

```text
components/
  PageShell.tsx
  Header.tsx
  HeroSection.tsx
  ClassRangeSection.tsx
  ClassDetails.tsx
  AboutTeacher.tsx
  FooterContact.tsx
  ImageText.tsx
  AnimatedRibbon.tsx
  GradeNumberCluster.tsx
  WhatsAppCTA.tsx
```

---

## 6. Global Layout Rules

### 6.1 Mobile Reference Width

The screenshot width is `534px`. Treat that as a high-end mobile/preview width. Actual mobile devices can be `320px`, `360px`, `390px`, `414px`, `430px`.

Use:

```css
.page {
  width: 100%;
  min-height: 100vh;
  background: var(--color-bg);
  color: var(--color-text);
  overflow-x: hidden;
}

.page-inner {
  width: min(100%, 534px);
  margin-inline: auto;
  position: relative;
}
```

### 6.2 Desktop Scaling

On desktop, do **not** stretch the poster layout too wide. Keep the content centered like a premium mobile poster.

```css
@media (min-width: 768px) {
  .page-inner {
    width: min(100%, 620px);
  }
}

@media (min-width: 1024px) {
  .page-inner {
    width: 620px;
  }
}
```

Alternative desktop style: Keep the mobile landing in the center with black margins on both sides.

### 6.3 Section Spacing

Use fluid spacing.

```css
.section {
  position: relative;
  padding-inline: clamp(20px, 6vw, 40px);
}

.section-gap-lg {
  margin-top: clamp(72px, 18vw, 120px);
}
```

---

## 7. Header Component

### 7.1 What It Should Show

Top area includes:

1. Main academy/brand logo on the left.
2. Navigation links: Home, About, Classes, Contact.
3. Dark background.
4. Minimal layout, no heavy border.

### 7.2 Visual Position

Approximate reference behavior:

```text
Top margin: 20px
Logo: left side, around 70px to 85px wide
Nav: horizontally placed near top center/right
Nav font: small, white/grey
```

### 7.3 Header CSS Parameters

```css
.header {
  position: relative;
  z-index: 20;
  height: clamp(82px, 18vw, 108px);
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  padding: clamp(16px, 4vw, 24px) clamp(18px, 5vw, 32px) 0;
}

.header-logo {
  width: clamp(70px, 18vw, 96px);
  height: auto;
}

.nav {
  display: flex;
  gap: clamp(22px, 7vw, 42px);
  align-items: center;
  padding-top: 8px;
}

.nav a {
  font-family: Inter, system-ui, sans-serif;
  font-size: clamp(11px, 2.4vw, 14px);
  color: var(--color-text);
  text-decoration: none;
  opacity: 0.9;
}
```

### 7.4 Mobile Responsiveness

For very small screens:

```css
@media (max-width: 360px) {
  .nav {
    gap: 14px;
  }

  .nav a {
    font-size: 10px;
  }

  .header-logo {
    width: 62px;
  }
}
```

If links overlap, use either:

```text
Option 1: Smaller nav gap
Option 2: Horizontal scroll nav
Option 3: Hamburger menu
```

For this design, **Option 1** is best because the reference already uses simple top links.

### 7.5 Interactions

| Interaction | Behavior |
|---|---|
| Nav click | Smooth scroll to section |
| Hover desktop | Slight opacity change + tiny underline |
| Active section | Red underline or white opacity 100% |
| Mobile tap | Close menu if hamburger used |

---

## 8. Hero Section

### 8.1 What It Should Show

The hero section contains:

1. Huge Sinhala heading in white.
2. Huge Sinhala secondary text in grey below/behind.
3. Teacher cutout sitting in the middle.
4. Mathematical chalkboard background behind teacher.
5. Signature/brand mark on the lower right.
6. Overall poster-like composition.

### 8.2 Layer Order

The hero is layered. Use absolute positioning.

```text
Layer 1: black background
Layer 2: math board background image
Layer 3: grey title PNG
Layer 4: white title PNG
Layer 5: teacher cutout
Layer 6: signature
```

### 8.3 Hero Layout Approximation

```text
Hero starts below header.
White title occupies upper hero, almost full width.
Grey title sits under white text and visually behind teacher.
Teacher image centered, overlaps grey text.
Math background starts behind teacher and continues horizontally.
Signature sits bottom-right of hero.
```

### 8.4 Hero CSS Parameters

```css
.hero {
  position: relative;
  min-height: clamp(520px, 118vw, 650px);
  overflow: hidden;
}

.hero-math-bg {
  position: absolute;
  left: 0;
  right: 0;
  top: clamp(190px, 45vw, 260px);
  width: 100%;
  height: clamp(260px, 58vw, 340px);
  object-fit: cover;
  opacity: 0.45;
  z-index: 1;
}

.hero-title-white {
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
  top: clamp(20px, 5vw, 34px);
  width: min(92%, 500px);
  z-index: 4;
}

.hero-title-grey {
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
  top: clamp(110px, 24vw, 145px);
  width: min(88%, 470px);
  opacity: 0.85;
  z-index: 3;
}

.hero-person {
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
  top: clamp(180px, 40vw, 235px);
  width: min(58%, 310px);
  z-index: 5;
}

.hero-signature {
  position: absolute;
  right: clamp(26px, 7vw, 42px);
  bottom: clamp(52px, 12vw, 72px);
  width: clamp(130px, 32vw, 175px);
  z-index: 6;
}
```

### 8.5 Responsive Behavior

At small widths:

```text
- Reduce title width slightly.
- Move teacher down only if title overlaps face.
- Keep teacher centered.
- Math background can crop horizontally.
- Signature must not touch page edge.
```

At larger widths:

```text
- Keep same composition.
- Do not enlarge teacher more than 330px width.
- Do not stretch title beyond 520px.
```

### 8.6 Hero Animation

Use intro load animation.

```text
Logo: fade-down
Navigation: fade-down stagger
White title: scale from 0.96 to 1 + fade
Grey title: fade-in with slight y movement
Teacher image: fade-up + scale from 0.98
Math background: slow opacity reveal
Signature: draw/fade-in after teacher
```

Framer Motion style:

```js
{
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] }
}
```

### 8.7 Why This Approach

The hero looks like a poster, not a normal webpage. Absolute layers help match the reference exactly. PNG text assets protect the Sinhala decorative style.

---

## 9. Class Range Section

### 9.1 What It Should Show

This section contains:

1. Teacher image on the left, wearing suit, hand near ears/headphones.
2. Large pale circle/ellipse behind the teacher.
3. Grade numbers `6`, `7`, `8`, `9`, `10`, `11` on the right.
4. Grade `11` inside a pale pink circle.
5. Red wave/ribbon panel overlapping bottom-left/center.
6. Sinhala class title text inside red panel.
7. White Sinhala descriptions below.
8. Signature at right.

### 9.2 Layer Order

```text
Layer 1: black background
Layer 2: dark/pink ellipse shape
Layer 3: teacher cutout
Layer 4: grade numbers
Layer 5: red ribbon
Layer 6: ribbon text PNG
Layer 7: class description text
Layer 8: signature
```

### 9.3 CSS Structure

```html
<section id="classes" class="classes-section">
  <div class="class-visual">
    <div class="teacher-ellipse"></div>
    <img class="class-person" />
    <div class="grade-cluster">...</div>
    <img class="class-ribbon" />
    <img class="class-title-text" />
  </div>

  <div class="class-description">
    <p>...</p>
    <p>...</p>
    <p>...</p>
  </div>

  <img class="class-signature" />
</section>
```

### 9.4 Class Section CSS Parameters

```css
.classes-section {
  position: relative;
  min-height: clamp(760px, 160vw, 900px);
  padding-top: clamp(20px, 6vw, 40px);
  overflow: hidden;
}

.class-visual {
  position: relative;
  height: clamp(520px, 112vw, 640px);
}

.teacher-ellipse {
  position: absolute;
  left: clamp(-46px, -9vw, -20px);
  top: clamp(130px, 30vw, 175px);
  width: clamp(300px, 74vw, 400px);
  height: clamp(270px, 64vw, 350px);
  border-radius: 50%;
  background: radial-gradient(circle, var(--color-pink) 0%, var(--color-pink) 52%, #2C2527 53%, #2C2527 72%, transparent 73%);
  z-index: 1;
}

.class-person {
  position: absolute;
  left: clamp(-20px, -4vw, 0px);
  top: clamp(80px, 20vw, 115px);
  width: clamp(250px, 58vw, 330px);
  z-index: 4;
}

.grade-cluster {
  position: absolute;
  right: clamp(42px, 10vw, 70px);
  top: clamp(65px, 14vw, 95px);
  width: clamp(160px, 36vw, 220px);
  height: clamp(410px, 78vw, 500px);
  z-index: 5;
}

.class-ribbon {
  position: absolute;
  left: 0;
  bottom: clamp(20px, 5vw, 40px);
  width: clamp(330px, 78vw, 430px);
  z-index: 6;
}

.class-title-text {
  position: absolute;
  left: clamp(28px, 7vw, 45px);
  bottom: clamp(78px, 17vw, 110px);
  width: clamp(230px, 58vw, 330px);
  z-index: 7;
}

.class-description {
  position: relative;
  z-index: 8;
  padding-inline: clamp(42px, 15vw, 86px);
  margin-top: clamp(-24px, -5vw, -10px);
  font-family: "Noto Serif Sinhala", "Noto Sans Sinhala", serif;
  font-size: clamp(18px, 4.2vw, 24px);
  line-height: 1.75;
  color: var(--color-text);
}

.class-description p {
  margin-bottom: 18px;
}

.class-signature {
  display: block;
  margin-left: auto;
  margin-right: clamp(32px, 8vw, 48px);
  margin-top: 18px;
  width: clamp(130px, 33vw, 175px);
}
```

### 9.5 Grade Number Cluster

If grades are separate text elements, position them manually.

```css
.grade {
  position: absolute;
  font-family: Georgia, "Times New Roman", serif;
  font-size: clamp(52px, 13vw, 76px);
  color: var(--color-white);
  line-height: 1;
}

.grade-6 { left: 0; top: 0; }
.grade-7 { left: 74px; top: 36px; }
.grade-8 { left: 128px; top: 124px; color: #CFCFCF; }
.grade-9 { left: 168px; top: 230px; }
.grade-10 { left: 118px; top: 330px; }

.grade-11 {
  left: 80px;
  top: 420px;
  width: clamp(72px, 17vw, 92px);
  height: clamp(72px, 17vw, 92px);
  border-radius: 999px;
  background: var(--color-pink);
  color: var(--color-red);
  display: grid;
  place-items: center;
}
```

If the exact number layout is a PNG, use one asset:

```html
<img src="/assets/classes/grades-cluster.png" alt="Grades 6 to 11" />
```

### 9.6 Class Section Animation

```text
Teacher image: fade from left + slight scale
Ellipse: scale-up from 0.85
Grade numbers: stagger fade/float from top
Grade 11 circle: pop animation with spring
Red ribbon: reveal from left using clip-path
Class title: fade-up after ribbon
Description lines: fade-up one by one
Signature: fade-in
```

Recommended scroll trigger:

```text
Trigger: when 20% of section enters viewport
Duration: 0.7s to 1.1s
Easing: cubic-bezier(0.22, 1, 0.36, 1)
```

---

## 10. Class Description Text Section

### 10.1 What It Should Communicate

The white Sinhala text below the class ribbon explains the teaching approach. It appears as multiple short paragraphs. The design uses wide line spacing and centered/left-aligned text depending on the visual rhythm.

The text area should look like:

```text
- Premium Sinhala serif/decorative body style
- White text
- Large enough for mobile readability
- Comfortable vertical line height
- Not squeezed too close to edges
```

### 10.2 Implementation Rules

If the body text is provided as editable text:

```css
.class-description {
  text-align: left;
  max-width: 420px;
  margin-inline: auto;
}
```

If the body text is PNG:

```html
<img
  src="/assets/classes/class-description-text.png"
  alt="Class description Sinhala text"
  class="class-description-image"
/>
```

```css
.class-description-image {
  display: block;
  width: min(78%, 420px);
  margin: -10px auto 0;
  height: auto;
}
```

### 10.3 Responsive Rules

```text
320px width:
- Body width 82% to 86%
- Font-size 16px to 18px
- Line-height 1.65

390px width:
- Body width 78% to 82%
- Font-size 18px to 22px

534px reference:
- Body width around 75%
- Font-size around 23px to 26px
```

---

## 11. About Teacher Section

### 11.1 What It Should Show

The section contains:

1. Red ribbon heading block.
2. Sinhala title text on the ribbon.
3. Dark grey rounded biography card.
4. Long Sinhala biography paragraph text.
5. The biography card sits centered with safe margins.
6. Section background remains black.

### 11.2 Visual Position

In the reference:

```text
Red ribbon title starts from left side.
Ribbon is bright red with a curved/wave lower edge.
Text inside ribbon is white.
Biography card starts below ribbon.
Card width is around 82% of mobile width.
Card has dark grey background and rounded corners.
```

### 11.3 About Section CSS Parameters

```css
.about-section {
  position: relative;
  padding-top: clamp(42px, 11vw, 70px);
  padding-bottom: clamp(70px, 16vw, 100px);
}

.about-ribbon-wrap {
  position: relative;
  width: clamp(280px, 72vw, 380px);
  margin-left: clamp(28px, 7vw, 40px);
  margin-bottom: clamp(34px, 8vw, 48px);
}

.about-ribbon {
  width: 100%;
  height: auto;
  display: block;
}

.about-title-text {
  position: absolute;
  left: clamp(28px, 7vw, 42px);
  top: clamp(18px, 4vw, 26px);
  width: clamp(190px, 48vw, 270px);
}

.about-card {
  width: min(82%, 460px);
  margin-inline: auto;
  background: var(--color-card);
  border: 1px solid rgba(255, 255, 255, 0.06);
  border-radius: 8px;
  padding: clamp(18px, 5vw, 28px);
  color: #E7E7E7;
  font-family: "Noto Sans Sinhala", system-ui, sans-serif;
  font-size: clamp(11px, 2.55vw, 14px);
  line-height: 1.65;
}
```

### 11.4 About Text Handling

The about paragraph in the screenshot is long and compact. Use editable text if exact copy is available. If the text is already designed as a PNG, use an image but keep accessibility text.

Best practice:

```text
Use real HTML text for biography if possible.
Use PNG only for decorative title.
```

Why: Long paragraph PNG may become blurry on smaller screens and is bad for accessibility/SEO.

### 11.5 About Section Animation

```text
Ribbon: slide from left and reveal with clip-path
Ribbon text: fade-up
Card: fade-up + slight scale 0.98 to 1
Paragraph: optional line fade, but keep subtle
```

Keep the biography readable. Do not over-animate long text.

---

## 12. Footer Contact Section

### 12.1 What It Should Show

The footer has a strong red background and contains:

1. Left side mini navigation links: Home, About, Classes, Contact.
2. Center Sinhala contact heading.
3. WhatsApp icon and phone number: `071 5144634`.
4. Brand logo on right side.
5. White text.

### 12.2 Footer Layout

On the reference mobile:

```text
Footer height around 170px to 210px.
Left nav column is small.
Main contact text is center.
Logo sits on right.
Phone row has WhatsApp icon then number.
```

### 12.3 Footer CSS Parameters

```css
.footer {
  background: var(--color-red-dark);
  color: var(--color-white);
  min-height: clamp(150px, 38vw, 210px);
  display: grid;
  grid-template-columns: 1fr 2fr 1fr;
  align-items: center;
  gap: 12px;
  padding: clamp(22px, 6vw, 32px) clamp(10px, 3vw, 18px);
}

.footer-nav {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.footer-nav a {
  color: var(--color-white);
  font-family: Inter, system-ui, sans-serif;
  font-size: clamp(11px, 2.5vw, 14px);
  text-decoration: none;
}

.footer-contact {
  text-align: center;
}

.footer-contact-title {
  width: min(100%, 260px);
  margin-inline: auto;
}

.whatsapp-row {
  margin-top: 16px;
  display: inline-flex;
  align-items: center;
  gap: 12px;
  color: var(--color-white);
  text-decoration: none;
  font-family: Georgia, "Times New Roman", serif;
  font-size: clamp(22px, 5.8vw, 34px);
}

.whatsapp-icon {
  width: clamp(28px, 7vw, 42px);
  height: auto;
}

.footer-logo {
  justify-self: center;
  width: clamp(62px, 16vw, 90px);
}
```

### 12.4 Small Mobile Footer Fix

For very small screens:

```css
@media (max-width: 360px) {
  .footer {
    grid-template-columns: 0.8fr 2fr 0.8fr;
    padding-inline: 8px;
  }

  .whatsapp-row {
    gap: 8px;
    font-size: 22px;
  }

  .footer-logo {
    width: 58px;
  }
}
```

### 12.5 Footer Interaction

The WhatsApp row should be clickable.

```html
<a
  href="https://wa.me/94715144634"
  class="whatsapp-row"
  aria-label="Contact on WhatsApp 071 5144634"
>
  <img src="/assets/footer/whatsapp-icon.png" alt="" />
  <span>071 5144634</span>
</a>
```

---

## 13. Responsiveness Plan

### 13.1 Breakpoints

```css
/* Small phones */
@media (max-width: 360px) {}

/* Normal phones */
@media (min-width: 361px) and (max-width: 430px) {}

/* Reference screenshot / large phones */
@media (min-width: 431px) and (max-width: 600px) {}

/* Tablet */
@media (min-width: 768px) {}

/* Desktop */
@media (min-width: 1024px) {}
```

### 13.2 Mobile-First Rules

1. Build the `534px × 2048px` reference first.
2. Convert fixed pixel values to `clamp()` values.
3. Use `width: min(percent, maxpx)` for every PNG.
4. Use absolute positioning only inside controlled relative section containers.
5. Do not allow horizontal overflow.
6. Check `320px`, `375px`, `390px`, `414px`, `430px`, `534px`.
7. Use `min-height`, not fixed height, for sections that contain text.

### 13.3 Avoid These Mistakes

| Mistake | Result |
|---|---|
| Using fixed `left: 200px` everywhere | Layout breaks on small phones |
| Stretching Sinhala PNG text | Blurry or distorted text |
| No width/height on images | Layout jumps while loading |
| Large hero image without compression | Slow mobile load |
| Body text as tiny PNG | Unreadable on small phones |
| Overusing animations | Page feels laggy |

---

## 14. Loading Performance Plan

### 14.1 Critical Assets

Load immediately:

```text
logo-main.png
hero-title-white.png
hero-title-grey.png
hero-teacher-sitting.png
hero-math-board-bg.png
```

Use:

```html
<link rel="preload" as="image" href="/assets/hero/hero-teacher-sitting.png">
<link rel="preload" as="image" href="/assets/hero/hero-title-white.png">
```

### 14.2 Lazy Assets

Lazy load below-the-fold assets:

```text
teacher-headphone-cutout.png
class-ribbon.png
about-ribbon.png
footer logo if needed
```

```html
<img loading="lazy" decoding="async" />
```

### 14.3 Image Optimization

Recommended export settings:

| Asset type | Format | Notes |
|---|---|---|
| Teacher cutouts | WebP + PNG fallback | transparent cutout needed |
| Sinhala text headings | SVG preferred / PNG 2x | keep crisp |
| Background chalkboard | WebP/JPG | can be compressed |
| Logo | PNG/SVG | transparent |
| WhatsApp icon | SVG/PNG | small |

### 14.4 Prevent Layout Shift

Every image must have one of these:

```css
aspect-ratio: 3 / 2;
```

or real `width` and `height` attributes.

Example:

```html
<img
  src="/assets/hero/hero-teacher-sitting.png"
  width="620"
  height="700"
  class="hero-person"
  alt="Teacher portrait"
/>
```

---

## 15. Scroll Animation System

### 15.1 Recommended Animation Library

Use one of these:

```text
Framer Motion — best for React/Next.js
GSAP + ScrollTrigger — best for precise poster-like animation
AOS — easiest for simple HTML
```

For this design, **GSAP + ScrollTrigger** is best because many objects are absolutely positioned and poster-like.

### 15.2 Global Animation Rules

```text
Duration: 0.6s to 1.2s
Ease: power3.out or cubic-bezier(0.22, 1, 0.36, 1)
Scroll start: top 80%
Repeat: no, animate once
Mobile performance: use transform and opacity only
```

### 15.3 Animation Map

| Component | Animation |
|---|---|
| Header logo | fade-down |
| Nav links | fade-down stagger |
| Hero white title | scale/fade |
| Hero grey title | fade-in behind |
| Teacher hero | fade-up |
| Math background | opacity reveal + slow parallax |
| Signature | fade-right |
| Class teacher image | fade-left |
| Grade numbers | stagger fade + slight y movement |
| Grade 11 circle | spring pop |
| Red ribbons | reveal from left |
| Body text | fade-up line by line |
| About card | fade-up + subtle scale |
| Footer | fade-up |

### 15.4 Reduced Motion Support

Respect user accessibility settings.

```css
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.001ms !important;
    animation-iteration-count: 1 !important;
    scroll-behavior: auto !important;
  }
}
```

---

## 16. Component Breakdown With What / Why / How

## 16.1 `PageShell`

### What

The outer wrapper controlling background, max width, and section stacking.

### Why

The design should look like a centered mobile poster on all screens.

### How

```tsx
export function PageShell({ children }) {
  return (
    <main className="page">
      <div className="page-inner">
        {children}
      </div>
    </main>
  );
}
```

---

## 16.2 `Header`

### What

Logo and navigation.

### Why

Establishes academy identity and quick scroll links.

### How

Use fixed-height relative header with flex layout. Links scroll to `#home`, `#about`, `#classes`, `#contact`.

---

## 16.3 `ImageText`

### What

Reusable component for PNG/SVG text.

### Why

Sinhala decorative text is easier to preserve as image assets.

### How

```tsx
type ImageTextProps = {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
};

export function ImageText({ src, alt, className, priority }: ImageTextProps) {
  return (
    <>
      <img
        src={src}
        alt={alt}
        className={className}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
      />
      <span className="sr-only">{alt}</span>
    </>
  );
}
```

---

## 16.4 `HeroSection`

### What

Main poster intro with bold Sinhala title, teacher, and math background.

### Why

This is the emotional hook of the page.

### How

Use layered absolute positioning inside a relative hero container. Hero title images should be positioned before the person image.

---

## 16.5 `GradeNumberCluster`

### What

Grade numbers 6, 7, 8, 9, 10, and 11.

### Why

Communicates target class range quickly.

### How

Use separate text elements if normal font is acceptable, or use one PNG if exact visual matching is required.

---

## 16.6 `AnimatedRibbon`

### What

Reusable red wavy title block.

### Why

The reference uses red ribbon shapes in classes and about sections.

### How

Use PNG/SVG ribbon asset. Overlay text PNG or real text on top.

---

## 16.7 `ClassRangeSection`

### What

Teacher cutout, grade numbers, O/L Mathematics red callout, and class features.

### Why

This section explains what classes are available.

### How

Use a fixed visual area with teacher/ellipse/grades/ribbon as absolute children, followed by normal flow description text.

---

## 16.8 `AboutTeacher`

### What

About/bio section.

### Why

Builds trust and credibility.

### How

Use red ribbon heading + dark rounded card. Use real text for biography when available.

---

## 16.9 `FooterContact`

### What

Footer navigation + WhatsApp phone CTA + logo.

### Why

Converts visitors into direct WhatsApp contacts.

### How

Use CSS grid with 3 columns on mobile reference size. Keep center column visually dominant.

---

## 17. Suggested File Structure

```text
vihanga-portfolio/
  public/
    assets/
      brand/
      hero/
      classes/
      about/
      footer/
  src/
    components/
      Header.tsx
      HeroSection.tsx
      ClassRangeSection.tsx
      AboutTeacher.tsx
      FooterContact.tsx
      ImageText.tsx
      AnimatedRibbon.tsx
      GradeNumberCluster.tsx
    styles/
      globals.css
      animations.css
    app/
      page.tsx
  package.json
  README.md
```

For plain HTML:

```text
vihanga-portfolio/
  index.html
  styles.css
  script.js
  assets/
    brand/
    hero/
    classes/
    about/
    footer/
```

---

## 18. Development Task Breakdown

## Phase 01 — Asset Preparation

### Task 1.1 — Export assets

**What:** Cut the design into reusable transparent images.  
**Why:** The page contains poster-like text and cutout compositions.  
**How:** Export logo, person images, headings, ribbons, signature, footer icon separately.

Checklist:

```text
[ ] Logo transparent PNG/SVG
[ ] Hero title white transparent PNG/SVG
[ ] Hero title grey transparent PNG/SVG
[ ] Hero teacher cutout transparent PNG/WebP
[ ] Math board background WebP/JPG
[ ] Class teacher cutout transparent PNG/WebP
[ ] Red ribbons as PNG/SVG
[ ] Signature transparent PNG
[ ] Footer title PNG/SVG
[ ] WhatsApp icon SVG/PNG
```

### Task 1.2 — Optimize images

```text
[ ] Convert large photos to WebP
[ ] Keep text PNGs at 2x resolution
[ ] Compress without visible blur
[ ] Add correct width/height metadata
```

---

## Phase 02 — Base Layout

### Task 2.1 — Create page shell

```text
[ ] Dark background
[ ] Centered max width
[ ] Prevent horizontal overflow
[ ] Add section IDs
```

### Task 2.2 — Build header

```text
[ ] Logo left
[ ] Nav links top
[ ] Smooth scroll
[ ] Small-screen spacing fix
```

---

## Phase 03 — Hero Section

```text
[ ] Add math background layer
[ ] Add grey title layer
[ ] Add white title layer
[ ] Add teacher cutout layer
[ ] Add signature layer
[ ] Test at 320, 375, 390, 430, 534px
```

Acceptance:

```text
- Title does not crop.
- Teacher face is not covered by text.
- Signature remains inside right boundary.
- Math background feels behind the subject, not too bright.
```

---

## Phase 04 — Classes Section

```text
[ ] Add ellipse background
[ ] Add teacher cutout
[ ] Add grade numbers
[ ] Add grade 11 circle
[ ] Add red ribbon
[ ] Add class title text
[ ] Add description text
[ ] Add signature
```

Acceptance:

```text
- Teacher sits left like the reference.
- Grade numbers cascade vertically on right.
- Red ribbon overlaps teacher bottom area.
- Description text has comfortable Sinhala readability.
```

---

## Phase 05 — About Section

```text
[ ] Add red ribbon heading
[ ] Add about title
[ ] Add biography card
[ ] Add readable paragraph text
```

Acceptance:

```text
- Card width is around 82% on mobile.
- Text is not too tiny.
- Ribbon aligns left and does not overflow.
```

---

## Phase 06 — Footer

```text
[ ] Red background
[ ] Left nav links
[ ] Center contact heading
[ ] WhatsApp row
[ ] Right logo
[ ] Clickable WhatsApp link
```

Acceptance:

```text
- Phone number clearly visible.
- Footer does not wrap badly on 320px.
- Logo remains visible.
```

---

## Phase 07 — Animation

```text
[ ] Header load animation
[ ] Hero load animation
[ ] Scroll reveal for classes
[ ] Ribbon reveal animation
[ ] Grade stagger animation
[ ] About card reveal
[ ] Footer fade-up
[ ] Reduced motion support
```

---

## Phase 08 — QA

### Visual QA

```text
[ ] Compare against reference at 534px width
[ ] Check 320px mobile
[ ] Check 375px iPhone width
[ ] Check 390px modern iPhone width
[ ] Check 414px / 430px Android width
[ ] Check tablet centered layout
[ ] Check desktop centered layout
```

### Performance QA

```text
[ ] Lighthouse Performance above 85
[ ] No horizontal scroll
[ ] No layout shift
[ ] Hero image loads fast
[ ] Below-fold images lazy load
```

### Accessibility QA

```text
[ ] Every image has meaningful alt text or empty alt if decorative
[ ] PNG text has hidden readable text
[ ] WhatsApp link has aria-label
[ ] Nav is keyboard accessible
[ ] Reduced motion works
```

---

## 19. AI Developer Master Prompt

Use this prompt with an AI coding agent.

```text
You are a senior frontend engineer and UI animation specialist.

Build a mobile-first one-page Sinhala mathematics teacher portfolio landing page based on the provided reference image.

Main requirements:
1. Use a dark black background (#080A0E).
2. Keep the layout centered with max-width around 534px to match the reference poster.
3. Build these sections:
   - Header with logo and nav links
   - Hero section with layered Sinhala PNG headings, math background, teacher cutout, and signature
   - Classes section with teacher cutout, ellipse background, grade numbers 6-11, red wavy ribbon, and class description
   - About teacher section with red ribbon heading and dark grey biography card
   - Footer with red background, nav links, WhatsApp contact number, and logo
4. Many Sinhala decorative headings must be handled as PNG/SVG image text assets. Do not recreate them as plain text unless exact fonts are supplied.
5. Add hidden accessible text for every PNG text element.
6. Use responsive CSS with clamp(), min(), max-width, and aspect-ratio.
7. Prevent horizontal overflow.
8. Add smooth scroll navigation.
9. Add premium scroll animations using GSAP/Framer Motion:
   - hero fade/scale on load
   - teacher fade-up
   - math background parallax
   - grade numbers stagger
   - red ribbons reveal from left
   - about card fade-up
10. Respect prefers-reduced-motion.
11. Optimize images:
   - hero assets eager/preloaded
   - below-fold assets lazy loaded
   - transparent PNG/WebP for cutouts
   - SVG/2x PNG for Sinhala text
12. Test at 320, 375, 390, 414, 430, 534, 768, and 1024px widths.

Deliver clean reusable components:
PageShell, Header, HeroSection, ClassRangeSection, GradeNumberCluster, AnimatedRibbon, AboutTeacher, FooterContact, ImageText.

The final output must match the reference composition, not a generic landing page.
```

---

## 20. Section-by-Section AI Prompts

### Prompt 01 — Asset Extraction

```text
Analyze the reference image and split it into reusable frontend assets:
logo, hero title white, hero title grey, hero teacher cutout, math background, class teacher cutout, grade numbers, grade 11 circle, red ribbons, signature, about card text/title, footer contact title, WhatsApp icon.

Return an asset manifest with recommended file names, folder paths, dimensions, format, loading priority, and alt text.
```

### Prompt 02 — Header

```text
Create a mobile-first header matching the reference:
black background, logo on left, nav links Home/About/Classes/Contact aligned at top.
Use responsive spacing and keep nav visible on 320px screens.
Add smooth scrolling to each section.
```

### Prompt 03 — Hero

```text
Create the hero section as layered absolute elements:
math board background behind, grey Sinhala title behind, white Sinhala title on top, teacher cutout centered, signature lower right.
Use CSS clamp() values so it scales from 320px to 534px and stays centered on desktop.
```

### Prompt 04 — Classes

```text
Build the class range section:
left teacher cutout, pale pink/dark circular ellipse behind him, grade numbers 6-11 on right with 11 inside a pale circle, red wavy ribbon overlapping lower area, Sinhala title text on ribbon, class description below, signature on right.
Use absolute positioning only inside a relative visual wrapper.
```

### Prompt 05 — About

```text
Build the about teacher section:
left-aligned red wavy ribbon heading, white Sinhala title on ribbon, centered dark grey rounded biography card with Sinhala text.
Use real HTML text for biography if exact text is provided; use PNG only for decorative heading.
```

### Prompt 06 — Footer

```text
Build the footer:
red background, left navigation column, center Sinhala contact title, WhatsApp icon + phone number 071 5144634, logo on right.
Make WhatsApp row clickable and responsive.
```

### Prompt 07 — Animations

```text
Add premium scroll animations:
hero load reveal, math background parallax, class teacher fade-left, grade numbers stagger, grade 11 pop, red ribbon clip-path reveal, about card fade-up, footer fade-up.
Use transform and opacity only for performance.
Respect prefers-reduced-motion.
```

---

## 21. Final Acceptance Criteria

The build is correct only if:

```text
[ ] At 534px width, the page visually matches the reference layout.
[ ] At 390px width, all text/images stay inside screen.
[ ] At 320px width, the nav and footer do not break.
[ ] Hero title remains large and dominant.
[ ] Teacher images are not distorted.
[ ] Red ribbons keep their wave shape.
[ ] Grade numbers remain in the same visual order.
[ ] PNG Sinhala text is sharp.
[ ] Body Sinhala text is readable.
[ ] WhatsApp CTA works.
[ ] Animations feel premium but not distracting.
[ ] Page has no horizontal scroll.
[ ] Loading does not jump or flash.
```

---

## 22. Notes for the AI/Developer

1. This is not a normal corporate website. It is a **vertical poster-style landing page**.
2. Visual matching matters more than generic component symmetry.
3. The black negative space is part of the design. Do not fill every gap.
4. Do not replace the red wavy ribbons with plain rectangles unless the SVG/PNG is unavailable.
5. Do not make all text plain HTML if the original uses custom Sinhala lettering as images.
6. Keep the page mobile-first. Desktop should simply center and polish the same composition.
7. Use real text for long paragraphs whenever possible.
8. Optimize image loading because this design depends heavily on PNG/WebP assets.
9. Test on real mobile viewport, not only desktop responsive preview.
10. Keep every visual layer named clearly in code so future edits are easy.
