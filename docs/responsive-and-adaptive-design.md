# Responsive and adaptive design

Responsive design preserves task clarity across available space. Adaptive design additionally accounts for platform capabilities, input modalities, windowing, posture, and environment.

## Layout strategy

Use content-driven breakpoints rather than device labels. Define minimum viable widths, maximum reading measures, fluid regions, and intentional reflow. Avoid horizontal scrolling for ordinary reading and task flows; reserve it for intrinsically two-dimensional data with clear controls.

Prefer resilient layout primitives: flexible tracks, min/max constraints, wrapping, intrinsic sizing, and container-aware composition. Do not encode a single fixed viewport as the design truth.

## Breakpoint contract

A component documents:
- Minimum supported inline size.
- Reflow and stacking behavior.
- Which controls collapse, move, or become scrollable.
- Priority order when space is constrained.
- Overflow and truncation behavior.
- Behavior under enlarged text and localization expansion.

Breakpoints are starting points for testing, not universal device classes.

## Input and environment adaptation

Support pointer, touch, keyboard, switch, voice, and other platform-supported input where relevant. Do not make hover the only way to discover or activate functionality. Account for coarse pointers, safe areas, orientation, split-screen, window resizing, high contrast, and reduced motion.

## Density

Offer compact density only when it improves information throughput without compromising target size, readability, or comprehension. Preserve user preference when appropriate. Density must not silently remove essential information.

## Content resilience

Test long labels, translated strings, right-to-left content, large numbers, missing imagery, variable data, and user-generated content. Avoid fixed heights around text unless overflow is handled intentionally.

## Validation matrix

At minimum, evaluate narrow, intermediate, and wide layouts; portrait and landscape where relevant; keyboard and touch; 200% zoom or equivalent text scaling; high contrast; and the platform's supported accessibility modes. Record tested viewport dimensions and environment rather than saying only “mobile” or “desktop”.
