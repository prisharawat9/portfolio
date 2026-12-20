# Architecture & Design

## Product
A single-page, responsive React portfolio for Prisha Rawat. The static Vite app presents her background, experience, selected projects, skills and contact invitation; it needs no server or database.

## Design direction
The current visual direction is a midnight-navy developer portfolio with glacier-blue light, an interactive blue dot field, and a lanyard ID card showing the entire supplied portrait without cropping.

- **Design movement:** Editorial digital portfolio with a restrained arctic / neo-noir atmosphere.
- **Core principles:** Make the work legible; use motion as a response, not decoration; keep the page personal; let the cool-blue atmosphere unify project stories.
- **Color philosophy:** Midnight navy provides depth and contrast; glacier blue signals clarity, curiosity and momentum. Frosted blue card surfaces carry legible personal details without introducing unrelated accent colors.
- **Layout paradigm:** Asymmetric split hero; generous editorial text blocks; a 3D circular Experience carousel above a full-width detail panel; staggered project cards; compact layered information on the ID card.
- **Signature elements:** A canvas-rendered interactive navy-to-glacier dot grid; a draggable, flippable lanyard badge; a numbered, cylindrical career carousel; fine ice-blue rules and small index labels.
- **Interaction philosophy:** Direct manipulation should feel playful but predictable. The badge flips on click/tap and responds to pointer tilt/drag; experience entries rotate in a cylinder and expose full descriptions in a separate panel, with arrows, drag/keyboard input, and a compact direct-role strip for reliably selecting edge-on cards; navigation remains conventional and keyboard-accessible.
- **Animation:** Short entrance reveals, soft background glow, low-amplitude card tilt, a spring-like flip and brief non-blocking pointer ripples. On desktop the Experience carousel drifts every three seconds and pauses on hover, focus or explicit pause; disable autoplay for touch and reduced-motion preferences. Respect `prefers-reduced-motion`.
- **Typography system:** Fraunces for expressive display headings; DM Sans for clear UI and body copy; mono labels for technical metadata.
- **Brand essence:** A thoughtful builder turning practical ideas into purposeful software. Personality: curious, grounded, inventive.
- **Brand voice:** Clear, specific and optimistic. Example lines: “Build to understand.” / “Good ideas deserve to work in the real world.”
- **Wordmark & logo:** A compact `PR` monogram set beside the name in the top navigation; custom dot accent echoes the background grid.
- **Signature brand color:** Glacier blue `#A9DDED` against midnight navy `#071522`.

## Implementation
- React 19 + Vite, with Tailwind CSS v4 via `@tailwindcss/vite` and small bespoke CSS for the canvas and 3D ID-card interaction.
- `src/components/DotField.jsx`: responsive fixed canvas, configurable grid/gradient and pointer bulge/glow.
- `src/components/SplashCursor.jsx`: lightweight pointer-follow and click-ripple treatment.
- `src/components/FlipCard.jsx`: accessible, configurable 3D flip card with tilt, glare, drag and tap support.
- `src/App.jsx`: semantic one-page sections and all supplied portfolio content, including the experience data and full-details panel.
- `src/components/CircularCarousel.jsx`: reusable accessible 3D cylinder carousel with keyboard navigation, drag/swipe, pause controls, responsive autoplay policy and no required image assets.
- `src/components/FolderFloat.jsx`: accessible hover/focus/tap floating folder listing the four project names, with project selection that scrolls to the matching existing card.
- `src/index.css`: theme tokens, layout, responsive behavior, circular Experience carousel styling, uncropped portrait badge with a translucent glacier-blue details panel, and reduced-motion styles.
- `public/prisha.webp`: the full-resolution portrait supplied by the user for the ID badge; used without image modification.
- No external API, persistence, backend or database is used.
