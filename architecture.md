# Architecture & Design

## Product
A single-page, responsive React portfolio for Prisha Rawat. The static Vite app presents her background, selected projects, skills and contact invitation; it needs no server or database.

## Design direction
The approved visual direction is a dark violet portfolio with a floating lanyard ID card, a purple-to-pink interactive dot field and a subtle liquid-ripple cursor treatment.

- **Design movement:** Editorial digital portfolio with a restrained neo-noir / soft-tech feel.
- **Core principles:** Make the work legible; use motion as a response, not decoration; keep the page warm and personal; let the violet atmosphere unify distinct project stories.
- **Color philosophy:** Ink-plum surfaces provide contrast and calm, with electric violet and blush-pink light for curiosity and momentum. Lavender, icy blue and rose on the ID badge make it feel tactile and friendly.
- **Layout paradigm:** Asymmetric split hero; generous editorial text blocks; staggered project cards; compact layered information on the ID card.
- **Signature elements:** A canvas-rendered interactive dot grid; a draggable, flippable lanyard badge; fine violet rules and small index labels.
- **Interaction philosophy:** Direct manipulation should feel playful but predictable. The badge flips on click/tap and responds to pointer tilt/drag; navigation remains conventional and keyboard-accessible.
- **Animation:** Short entrance reveals, soft background glow, low-amplitude card tilt, a spring-like flip and brief non-blocking pointer ripples. Respect `prefers-reduced-motion`.
- **Typography system:** Fraunces for expressive display headings; DM Sans for clear UI and body copy; mono labels for technical metadata.
- **Brand essence:** A thoughtful builder turning practical ideas into purposeful software. Personality: curious, grounded, inventive.
- **Brand voice:** Clear, specific and optimistic. Example lines: “Build to understand.” / “Good ideas deserve to work in the real world.”
- **Wordmark & logo:** A compact `PR` monogram set beside the name in the top navigation; custom dot accent echoes the background grid.
- **Signature brand color:** Electric violet `#8C70FF`.

## Implementation
- React 19 + Vite, with Tailwind CSS v4 via `@tailwindcss/vite` and small bespoke CSS for the canvas and 3D ID-card interaction.
- `src/components/DotField.jsx`: responsive fixed canvas, configurable grid/gradient and pointer bulge/glow.
- `src/components/SplashCursor.jsx`: lightweight pointer-follow and click-ripple treatment.
- `src/components/FlipCard.jsx`: accessible, configurable 3D flip card with tilt, glare, drag and tap support.
- `src/App.jsx`: semantic one-page sections and all supplied portfolio content.
- `src/index.css`: theme tokens, layout, responsive behavior and reduced-motion styles.
- `public/prisha.jpg`: portrait cropped from the user-supplied reference screenshot for the ID badge, not a generated likeness.
- No external API, persistence, backend or database is used.
