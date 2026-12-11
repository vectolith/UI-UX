# Interaction and Motion

## Interaction contract

Every interactive pattern must define its trigger, preconditions, state transition, resulting feedback, cancellation behavior, error path, and recovery path.

Controls should provide immediate acknowledgement for accepted input. Long-running actions should expose progress or a clear busy state and should prevent accidental duplicate submissions where appropriate.

Destructive or irreversible actions require proportionate safeguards and clear consequence descriptions. Confirmation dialogs should not be used for routine reversible actions.

## State model

At minimum, consider: idle, hover, focus-visible, active or pressed, selected, disabled, loading, success, error, and unavailable. Include only states that are meaningful for the component, and document the omission of others.

## Motion principles

- Motion must explain a state change, spatial relationship, or action consequence.
- Use consistent timing and easing tokens.
- Prefer short, restrained transitions for routine control feedback.
- Avoid motion that delays task completion or blocks input unnecessarily.
- Ensure state changes remain understandable when motion is disabled.
- Provide interruption and cancellation for long-running or continuous motion where appropriate.

## Reduced motion

When reduced motion is requested, remove nonessential movement, parallax, looping ambient animation, and large spatial transitions. Preserve essential state communication through static visual changes and accessible status text.

## Performance

Motion must remain responsive under expected device constraints. Expensive effects must degrade gracefully and must not prevent access to essential content or controls.
