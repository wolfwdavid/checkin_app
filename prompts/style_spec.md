---
title: "Visual Styling Specification Review Draft"
subtitle: "Prototype app styling guidance for author review and GSD implementation"
author: "Working draft"
date: "2026-03-24"
---

# Purpose of this document

This document describes the proposed visual styling for the prototype app.

It is meant to do two things at once:

1. Give the author a clear opportunity to comment on the look and feel.
2. Give GSD enough visual direction to generate attractive screens without over-constraining layout.

This document is intentionally specific about:

- mood
- typography
- colors
- imagery
- icon style
- spacing feel
- component styling
- what to avoid

This document is intentionally less specific about:

- exact page composition
- exact image cropping
- exact decorative placement
- exact animation timing
- exact visual hierarchy on every screen

That flexibility is deliberate. The goal is to avoid an ugly, over-specified result.

# How the author should comment

Please mark any line or section with one of these labels:

- KEEP
- CHANGE
- DELETE
- UNSURE

Please also feel free to replace any words, colors, image descriptions, or font choices.

# High-level visual goal

The app should feel like:

- calm
- private
- emotionally safe
- modern
- professional
- humane
- elegant
- clean
- inclusive

The app should _not_ feel like:

- a harsh productivity app
- a childish wellness app
- a mystical or flaky spiritual app
- a luxury boutique spa app
- a cold HR compliance tool
- a social media brand disguised as an app

# Core visual idea

The visual theme should be:

**Quiet sanctuary with professional credibility**

In plain English, this means:

- the app should feel gentle, but not delicate
- beautiful, but not ornamental
- calming, but not sleepy
- serious enough for workplace use
- warm enough that an individual user feels cared for

# Design philosophy

The styling system should follow these rules:

1. Beauty should come from restraint.
2. Use a small number of colors.
3. Use a small number of fonts.
4. Prefer whitespace over decoration.
5. Prefer calm confidence over visual drama.
6. Use imagery sparingly and intentionally.
7. Make buttons and actions obvious.
8. Never let the styling become more important than the user's sense of ease.

# Visual specificity level

This document should be treated with three levels of strictness.

## Locked

Items marked as effectively locked unless the author changes them:

- overall mood
- font families
- color palette family
- icon style
- spacing feel
- what to avoid

## Preferred

Items that are strong suggestions but can be adapted:

- exact photo subjects
- exact weight of headings
- exact border radius
- exact surface textures

## Open

Items intentionally left to GSD or designer judgment:

- exact layout of each page
- exact image crop
- exact card arrangement
- exact animation details
- exact illustration placement

# Visual mood words

Use these mood words as the primary guide:

- grounded
- calm
- warm
- clean
- private
- spacious
- trustworthy
- steady
- soft
- clear

Optional supporting mood words:

- restorative
- reflective
- luminous
- natural
- thoughtful
- elegant

Avoid these moods:

- flashy
- sugary
- bossy
- hyper-feminine
- corporate-cold
- mystical-hazy
- gamified
- overly luxurious
- preachy

# Typography

## Typography strategy

Use only two font families.

One font family should provide warmth and quiet distinction.
One font family should provide clarity and modern usability.

## Proposed font system

### Display / editorial font

**Cormorant Garamond**

Use for:

- major page titles
- section headings
- quotes
- selected marketing headlines
- book-related headline contexts

Why this choice:

- literary
- elegant
- calm
- distinctive without being loud

### UI / body font

**Inter**

Use for:

- body text
- labels
- buttons
- navigation
- form controls
- captions
- helper text

Why this choice:

- highly readable
- modern
- neutral
- excellent for app UI

## Font fallback stack

### Display font fallback

`"Cormorant Garamond", Georgia, serif`

### Body font fallback

`Inter, system-ui, -apple-system, "Segoe UI", sans-serif`

## Font weights

### Cormorant Garamond

Use:

- 500
- 600

Avoid:

- ultra-thin
- ultra-bold

### Inter

Use:

- 400
- 500
- 600

Avoid:

- 300 for normal UI body copy
- 700 or above unless there is a very strong reason

## Type scale

### Mobile app type scale

- App hero: 32px
- Screen title: 26px
- Section heading: 20px
- Card title: 18px
- Body: 16px
- Secondary body: 15px
- Button label: 16px
- Caption / helper text: 13px

### Desktop / landing page type scale

- Hero display: 52px
- H1: 40px
- H2: 32px
- H3: 24px
- Body large: 20px
- Body: 18px
- Small: 14px

## Typography rules

- Use sentence case, not all caps, for UI labels.
- Keep line length modest.
- Use generous line spacing.
- Use display font sparingly inside the app.
- Most app UI should rely on Inter.
- Cormorant Garamond should appear mainly in titles and selected moments, not everywhere.
- The main app should still feel like a real tool, not a decorative editorial spread.

# Color palette

## Color strategy

Use a restrained palette with:

- one main neutral background
- one alternate background
- one main dark text color
- one primary accent
- one secondary accent
- one optional warm highlight

The palette should feel:

- professional
- human
- calm
- slightly natural

## Proposed palette

### Main background

**Soft Paper**  
Hex: `#F7F6F2`

Use for:

- app background
- large page backgrounds
- printable materials
- landing page sections

### Surface / card background

**White**  
Hex: `#FFFFFF`

Use for:

- cards
- modal surfaces
- floating panels
- form surfaces

### Secondary soft surface

**Mist Sage**  
Hex: `#E8EEE9`

Use for:

- alternate cards
- muted containers
- soft section backgrounds
- supportive UI areas

### Main text

**Ink Slate**  
Hex: `#27313A`

Use for:

- body text
- main headings
- important labels

### Secondary text

**Muted Slate**  
Hex: `#5E6A73`

Use for:

- helper text
- captions
- secondary labels
- inactive controls

### Primary accent

**Harbor Blue**  
Hex: `#3E6178`

Use for:

- primary buttons
- selected nav states
- links
- charts
- icons needing emphasis

### Secondary accent

**Sage Stone**  
Hex: `#7B9485`

Use for:

- secondary buttons
- subtle emphasis
- tags
- status accents
- charts

### Warm highlight

**Quiet Sand Gold**  
Hex: `#D9C9A3`

Use for:

- subtle highlighting
- step indicators
- contentment accents
- selected illustration touches

## Palette rules

- Do not use more than these core colors unless the author explicitly approves.
- Do not use bright red as a dominant color.
- Do not use pure black for regular body text.
- Do not use loud gradients everywhere.
- Do not use many saturated colors on the same screen.
- Any warm gold tone should be soft and understated.
- Blue should feel trustworthy and calm, not corporate-bright.

## Suggested usage ratio

A good approximate usage ratio is:

- 60% Soft Paper
- 20% White
- 10% Mist Sage
- 7% Harbor Blue
- 3% Sage Stone / Quiet Sand Gold

# Imagery

## Imagery strategy

Imagery should be used sparingly.

The app should not depend on large photos everywhere.  
When imagery is used, it should strengthen mood, not clutter the interface.

## Overall image feeling

Images should feel:

- natural
- calm
- softly luminous
- private
- reflective
- grounded
- emotionally safe

Images should not feel:

- glossy
- corporate
- hyper-polished
- staged
- aggressively inspirational
- over-sexualized
- mystical in a vague way

## Preferred image families

### Image family 1: Quiet natural textures

Examples:

- water surface
- gentle ripples
- soft stone
- paper texture
- leaves in soft light
- sky near dawn
- clean natural surfaces

Use for:

- background accents
- landing page sections
- subtle cards
- book-adjacent materials

### Image family 2: Threshold and pause

Examples:

- doorway
- window light
- soft shadow crossing a wall
- a partially open door
- a transition space

Use for:

- splash screen
- onboarding
- welcome moments

### Image family 3: Reflection and self-presence

Examples:

- abstract reflection
- mirror-like texture
- water reflection
- soft blurred reflective surfaces

Use for:

- learn pages
- kindness / insight related screens
- marketing materials

### Image family 4: Author comfort presence

Examples:

- warm natural-light portraits
- calm direct gaze
- neutral clothing
- uncluttered setting
- trustworthy, grounded presence

Use for:

- video thumbnail
- learn section
- welcome / comfort screen
- public-facing material if desired

## Named image slots

These image slots are here so the author can comment specifically.

### IMG-01: Quiet Threshold

Description:

A soft doorway, arch, or light-filled threshold. This image should symbolize entering a calmer internal space.

Possible uses:

- splash screen
- onboarding
- cover-adjacent material

### IMG-02: Water Reset

Description:

A calm water texture or soft ripple. This should suggest release, cleansing, or renewed clarity.

Possible uses:

- backgrounds
- transition states
- learn pages

### IMG-03: Breath and Air

Description:

Gentle movement such as leaves, curtains, or light on a breeze. This should suggest breathing and settling.

Possible uses:

- Home / breathing-related screens
- subtle motion backgrounds
- supporting illustrations

### IMG-04: Reflection

Description:

A mirror-like or reflective visual that feels thoughtful rather than vain.

Possible uses:

- Kindness
- Insight
- learning materials

### IMG-05: Simone Portrait

Description:

A calm, reassuring portrait in natural light. Warm but serious. Present, not glamorous.

Possible uses:

- video thumbnail
- learn page
- welcome page
- certain public-facing pages

## Photo treatment

When photos are used:

- prefer natural light
- avoid harsh contrast
- allow mild warmth
- avoid aggressive blur
- avoid fake HDR
- avoid excessive retouching
- avoid high-saturation filters

## Illustration treatment

If illustrations are used, they should be:

- minimal
- softly organic
- line-based or lightly washed
- abstract rather than cartoonish

Avoid:

- flat startup cartoon people
- childish doodles
- overly mystical symbols
- cluttered decorative illustrations

# Iconography

## Icon style

Icons should be:

- rounded
- simple
- line-based
- consistent
- readable at small sizes
- calm rather than playful

## Allowed icon metaphors

- circle
- ripple
- breath
- drop
- door
- path
- leaf
- hand
- heart
- check mark
- calendar
- video play button

Avoid:

- ornate symbolic icons
- stars everywhere
- sparkles everywhere
- religious imagery unless explicitly approved
- overly cute icons

# Shape language

## Overall shape feel

The interface should use:

- rounded corners
- soft containers
- gentle edges
- calm curves

## Proposed values

### Border radius

- large cards: 18px
- buttons: 14px to full pill
- chips / tags: 9999px or 12px
- modals: 20px

### Border style

- very subtle, low-contrast borders when needed
- many surfaces can rely on contrast and shadow instead of strong borders

### Shadow style

Use very soft shadows only.

Suggested shadow feel:

- subtle elevation
- diffuse
- low opacity
- no hard box shadows

# Spacing and density

## Spacing philosophy

The interface should breathe.

The app should never feel crowded or busy.

## Spacing rules

- Prefer fewer elements per screen.
- Use generous vertical spacing.
- Give headings room above and below.
- Avoid dense blocks of body text.
- Use clear separation between cards.
- One primary action per screen whenever possible.

## Suggested spacing scale

- 4px
- 8px
- 12px
- 16px
- 24px
- 32px
- 48px

Prefer building layouts from that scale.

# Component styling

## Buttons

### Primary button

Style:

- Harbor Blue background
- white or Soft Paper text
- medium weight
- rounded
- full-width on mobile when appropriate
- large tap target

Button text should feel calm and direct.

Examples:

- Start check-in
- Save today’s check-in
- Watch Simone explain it

### Secondary button

Style:

- white or Soft Paper background
- Harbor Blue text
- soft border
- same radius as primary
- not visually noisy

### Tertiary action / text link

Style:

- text only
- Harbor Blue text
- subtle underline on hover or focus
- reserved for lower-priority actions

## Cards

Card style should be:

- white or Mist Sage
- rounded
- soft shadow or very subtle border
- spacious padding
- clearly grouped

Cards should never feel like tiny dashboard widgets.

## Form controls

Controls should be:

- simple
- generous in size
- clearly labeled
- readable
- touch-friendly

Use:

- segmented controls
- radio groups
- toggles
- date picker
- time picker
- short input fields
- text area only when necessary

Avoid:

- tiny inputs
- overly technical control styling
- dense enterprise-form aesthetics

## Navigation

Bottom nav should be:

- simple
- clearly labeled
- text plus minimal icon if needed
- active state shown with Harbor Blue
- inactive state shown with Muted Slate

Avoid:

- animated nav tricks
- highly decorative nav elements

## Calendar

Calendar should be:

- neutral and clean
- easy to scan
- minimally decorated

Use:

- small dot for check-in
- small heart or soft mark for contentment
- gentle highlight for selected date

Do not:

- punish empty days visually
- color missed days red
- create streak-pressure visuals

## Charts

Charts should be:

- simple
- readable
- low-clutter
- lightly styled

Use:

- Harbor Blue for primary series
- Sage Stone for secondary series
- minimal grid lines
- no 3D effects
- no bright multi-color dashboards

# Motion and animation

## Motion philosophy

Motion should support calmness and clarity.

Motion should never feel game-like.

## Allowed motion

- fade in
- soft slide
- subtle scale on tap
- gentle card entrance
- smooth modal presentation
- soft progress transitions

## Avoided motion

- bounce
- confetti
- spinning reward graphics
- flashy loading sequences
- dramatic parallax
- jittery or high-energy microinteractions

# Writing style as part of styling

Visual styling and copy should work together.

The UI should use:

- sentence case
- calm verbs
- simple language
- room to breathe

The UI should avoid:

- exclamation-point overload
- jargon
- hype language
- startup-brand language
- corporate wellness clichés

# Accessibility styling notes

The interface should remain attractive while staying usable.

## Accessibility requirements

- text should remain readable at larger sizes
- contrast should be strong enough for easy reading
- interactive controls should be comfortably tappable
- color should not be the only signal
- icons should support labels, not replace them
- motion should be subtle and ignorable

# What to avoid

Please treat this as an important design protection list.

Do not use:

- bright startup gradients everywhere
- many competing accent colors
- more than two font families
- tiny pale text
- heavy decorative flourishes
- overly feminine beauty-brand styling
- spa clichés
- corporate-blue monotony
- cheesy stock wellness photography
- cartoon illustration systems
- decorative icons on every card
- overly dense dashboards
- reward or streak gamification aesthetics

# Summary styling prompt for GSD

Use this styling direction:

Create a mobile-first app interface that feels calm, private, elegant, and professionally trustworthy. Use a restrained palette built around warm off-white, white, muted sage, slate text, and a calm blue accent. Use Cormorant Garamond sparingly for major titles and Inter for all body text, labels, buttons, and UI. Prefer rounded cards, soft shadows, generous whitespace, large tap targets, and minimal visual clutter. Use imagery sparingly and only from approved families: threshold/light, water/ripple, breath/air, reflection, and warm natural author portraiture. Keep the interface beautiful through restraint. Avoid harsh productivity cues, spa clichés, startup cartoon aesthetics, loud gradients, and over-decoration.

# Questions for the author

Please edit your answers directly below.

## 1. Overall mood

Which 3 to 5 words feel most right?

- calm
- private
- elegant
- grounded
- warm
- professional
- restorative
- luminous
- natural
- inclusive

Author notes:

## 2. Font choices

Do you want to keep this typography system?

- Cormorant Garamond for titles
- Inter for UI and body

Author notes:

## 3. Color palette

Do these colors feel right?

- Soft Paper `#F7F6F2`
- White `#FFFFFF`
- Mist Sage `#E8EEE9`
- Ink Slate `#27313A`
- Muted Slate `#5E6A73`
- Harbor Blue `#3E6178`
- Sage Stone `#7B9485`
- Quiet Sand Gold `#D9C9A3`

Author notes:

## 4. Image families

Which image families feel right?

- threshold / doorway
- water / ripple
- breath / leaves / movement
- reflection
- Simone portrait
- minimal textures only
- no photos at all

Author notes:

## 5. Professional vs emotional balance

Where should the app land?

- much more emotional
- slightly more emotional
- balanced
- slightly more professional
- much more professional

Author notes:

## 6. What should definitely be avoided?

Author notes:

## 7. Any examples of apps, books, websites, or visuals you love?

Author notes:

