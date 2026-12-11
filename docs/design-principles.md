# Design Principles

## Vectolith interface character

Vectolith interfaces should feel precise, technically mature, deliberate, and forward-looking. The visual language may explore unfamiliar forms and spatial metaphors, but it must remain legible, navigable, and operationally clear.

## Core principles

### Clarity before ornament

Every visual element must communicate hierarchy, status, affordance, or identity. Decorative effects must not obscure content or controls.

### Consistency without uniformity

Shared foundations create coherence. Platform conventions and product context determine the appropriate composition and interaction details.

### Information hierarchy

Use typography, spacing, grouping, alignment, and contrast to make the next action and current system state apparent.

### Predictable interaction

Controls must communicate affordance, respond consistently, preserve user input where possible, and provide actionable feedback.

### Complete states

Design loading, empty, error, success, disabled, permission-denied, offline, and recovery states—not only the ideal state.

### Accessible by construction

Accessibility requirements belong in component contracts, design reviews, and automated tests from the beginning.

### Responsive and adaptive

Layouts must adapt to viewport, input modality, orientation, content length, text scaling, and platform constraints.

### Motion with purpose

Motion may communicate causality, hierarchy, continuity, and state. It must be interruptible where appropriate, respect reduced-motion preferences, and remain within documented performance budgets.

### Spatial design with restraint

3D and spatial elements should improve orientation, manipulation, understanding, or immersion. Essential tasks must not depend on unnecessary visual effects.

### Evidence-led UX

Research claims, usability findings, and design decisions should record evidence, context, limitations, and confidence. Assumptions must be labeled as assumptions.

## Visual system constraints

- Use semantic tokens instead of scattered hard-coded values.
- Maintain sufficient contrast and visible focus indicators.
- Do not encode meaning through color alone.
- Avoid gratuitous gradients, glass effects, glow, noise, and animation.
- Preserve readable density for professional and technical workflows.
- Keep the Vectolith identity consistent across products; product-specific content may vary without fragmenting the core design language.


## Native material language

Materials may communicate grouping, elevation, focus, and spatial context. They are optional treatments, not component semantics.

- Prefer opaque surfaces by default. Use translucency only when it improves hierarchy or context.
- Keep text, controls, focus indicators, and status content readable over every permitted background.
- Provide an opaque fallback for unsupported browsers, reduced-transparency preferences, and constrained devices.
- Respect system accessibility settings, including forced colors, increased contrast, and reduced motion.
- Use platform-native material APIs in native adapters rather than attempting to reproduce browser blur pixel-for-pixel.
- Treat blur, tint, vibrancy, and depth as implementation details behind semantic surface roles.
- Never make glass, blur, parallax, or animation a prerequisite for understanding or completing a task.

The system may learn from the clarity, hierarchy, and material restraint found in Apple platform design, while retaining its own visual identity, component contracts, and platform-neutral semantics.
