---
name: procedural-level-director
description: Reachability math, pacing rules, and multi-stage theme progression for age-5 3D platformers.
---

# Procedural Level Director Skill

## Jump Reachability Validation
- Calculate the player's theoretical maximum jump height $H_{\max} = \frac{v_{\text{jump}}^2}{2|g|}$ and horizontal jump span $D_{\max} = v_{\text{max}} \cdot t_{\text{air}}$ before placing any platform.
- Enforce an age-5 safety margin: every standard gap and vertical step between consecutive platforms must stay at or below **70% of $H_{\max}$ and $D_{\max}$** so no jump ever requires pixel-perfect timing.

## Stage Pacing & Variety
- Structure every 30–60 second stage into three clear beats:
  1. **Safe Warm-up:** Wide starter island + easy first star.
  2. **Playful Toy Mechanic:** Spring pad, moving cloud, or color-activated bridge.
  3. **Triumphant Finale:** Clear sightline to the goal ring with celebratory audio and particles.
- Ensure every stage can be completed even if the child misses optional high stars, avoiding soft-locks.
