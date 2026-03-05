---
title: "Designing for the Next Billion Users"
date: "2026-02-06"
readTime: "5 min read"
image: "/explorations/cubes.jpg"
excerpt: "The next wave of internet users won't look like the last one. What that means for how we think about design defaults, performance, and access."
---

# Designing for the Next Billion Users

The next wave of internet users won't look like the last one. They're younger, predominantly mobile-first, often on lower-bandwidth connections, and arriving from regions where digital literacy conventions are entirely different from what Silicon Valley normalised.

If you're designing with San Francisco and London as your mental models, you're designing for yesterday's internet.

## The Assumption Problem

Most design systems are built on a stack of invisible assumptions:

- **Network**: Fast, reliable, metered or unlimited
- **Device**: Recent hardware, large screen, precise pointing input
- **Context**: Indoor, stationary, full attention
- **Literacy**: Familiarity with established patterns (hamburger menus, pull-to-refresh, etc.)

Strip those assumptions away and many "modern" interfaces fall apart immediately. A design that loads 4MB of JavaScript before showing anything meaningful is hostile to a user on a 3G connection who pays per megabyte.

## Performance Is Accessibility

This point gets made often but rarely acted on: performance is not a technical concern separate from design — it *is* a design decision.

Every dependency you add, every image you serve at full resolution, every animation you run on the main thread — these are choices with real costs paid by real people. The designer who specifies a 6MB hero video isn't making a premium choice. They're making a discriminatory one.

Progressive enhancement, long dismissed as quaint, looks prescient now. Building from a functional baseline and layering on capabilities for more capable contexts means your product works everywhere rather than gracefully degrading for "edge cases" that are actually hundreds of millions of people.

## Different Literacy, Different Patterns

Convention isn't universal. The mental models users arrive with depend entirely on what they've been exposed to.

In some markets, WhatsApp is the operating system — nearly all digital activity happens through it. Users expect sharing, payment, and discovery to occur inside a messaging interface. Navigation patterns that assume a standalone app with a persistent bottom tab bar may feel foreign or confusing.

In other markets, voice interfaces have become primary because text input is slow or difficult on the dominant keyboards. Designing a voice-first flow from the ground up is a different problem than bolting voice onto a screen-first product.

The implication: user research in familiar markets doesn't transfer. You have to go to the context.

## Practical Shifts

A few concrete things I've started doing differently:

**Test on real devices, not simulators.** A $80 Android phone running Chrome with CPU throttling enabled will show you things a Macbook Pro never will. The texture of the experience changes entirely.

**Design with intermittent connectivity in mind.** What does the UI show when a request is in-flight for 8 seconds? What happens when it fails silently? These states deserve as much design attention as the happy path.

**Question every affordance.** That dropdown that made sense in a desktop context may be genuinely confusing on mobile. Question whether the pattern is serving the user or serving your familiarity with a convention.

**Reduce friction in input.** Forms are where mobile web experiences most commonly fail. Phone number inputs that don't trigger the right keyboard. Date pickers that don't work with touch. Address fields that don't autocomplete. Each one is a conversion problem and a respect problem.

## The Opportunity

Designing well for constrained contexts produces better products for everyone. Interfaces that work on low-end devices tend to be faster, clearer, and more focused on the actual job to be done.

The next billion users aren't an edge case to accommodate. They're the market.
