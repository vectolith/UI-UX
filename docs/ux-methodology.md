# UX methodology

Vectolith UI/UX treats user experience as an evidence-led product discipline. Research and validation are continuous activities, not a phase that ends when visual design begins.

## Discovery

Start with a decision or problem, not a preferred interface. Record the product context, target users, jobs to be done, constraints, assumptions, risks, and what evidence would change the direction.

Use methods appropriate to the uncertainty: interviews for motivations and mental models; contextual inquiry for real workflows; surveys for bounded prevalence questions; analytics for observed behavior; support and operational data for recurring friction; competitive review for market conventions. Do not treat a small convenience sample as representative.

## Research operations

Every study records its question, method, recruitment criteria, sample limitations, consent and privacy approach, protocol, raw observations, synthesis, decisions, and unresolved questions. Separate direct observation, participant interpretation, researcher interpretation, and recommendation. Minimize personal data and define retention before collection.

## Information architecture

Model content, objects, permissions, and relationships before choosing navigation. Define a taxonomy, naming rules, global and local navigation, search behavior, breadcrumbs where useful, and deep-link semantics. Test findability with representative tasks.

## Journey and task-flow contracts

For each critical journey document:
- User goal, entry points, prerequisites, and permissions.
- Happy path and meaningful alternate paths.
- Loading, empty, partial, offline, stale, error, and recovery states.
- Confirmation, undo, cancellation, and destructive-action safeguards.
- Completion evidence, analytics events, and success criteria.

Flows must account for interrupted sessions and returning users. Never make an irreversible action depend on an ambiguous control.

## Interaction design

Specify trigger, response, feedback, timing, state persistence, focus behavior, validation, and recovery. Prefer visible system status, consistent terminology, user control, error prevention, and recognition over recall. Avoid relying on color, hover, gesture, or animation as the sole carrier of meaning.

## Visual design

Apply semantic tokens, hierarchy, typography, density, alignment, and contrast to clarify the task. Visual distinction should communicate structure or priority. Decorative effects must not reduce legibility, performance, or user control.

## Prototyping and evaluation

Choose fidelity based on the question. Test structure with low-fidelity prototypes, interaction with functional prototypes, and visual quality with representative content and devices. Include keyboard-only, screen-reader, zoom/text-scaling, touch, and reduced-motion checks where applicable.

Usability studies should define tasks, success measures, observed errors, time or effort measures where useful, participant feedback, and limitations. Report severity and frequency separately; do not disguise a severe blocker with an average score.

## Handoff and design engineering

A handoff includes source of truth, tokens, component contracts, content, responsive rules, states, interaction behavior, accessibility expectations, assets, and acceptance criteria. Engineering review is collaborative and should occur before the design is considered complete.

## Outcome measures

Choose measures tied to the product goal: task completion, error rate, time-on-task, abandonment, findability, comprehension, support burden, accessibility defects, and user confidence. Instrument only what is necessary and explain metric limitations.
