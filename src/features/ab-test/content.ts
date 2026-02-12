export function getVariantCopy(variant: "A" | "B") {
  if (variant === "B") {
    return {
      heroTitle: "Launch faster. Learn faster.",
      heroSubtitle:
        "A tight AB loop for founders who ship daily. Toggle experiments, watch GA4 light up, decide in minutes.",
      ctaText: "Start the experiment",
      badge: "Variant B · Bold CTA",
      bullets: [
        "Sticky bucketing with deterministic cookies",
        "Rollout control by percentage",
        "GA4 events with variant tags",
      ],
      panelTitle: "Why B wins",
      panelBody:
        "Stronger promise + direct CTA. This version is built to test higher intent without extra copy length.",
    };
  }

  return {
    heroTitle: "AB tests without the overhead.",
    heroSubtitle:
      "A minimal, production-shaped demo that shows sticky buckets, rollout control, and GA4 events in one place.",
    ctaText: "See how it works",
    badge: "Variant A · Calm CTA",
    bullets: [
      "Sticky bucketing with deterministic cookies",
      "Rollout control by percentage",
      "GA4 events with variant tags",
    ],
    panelTitle: "Why A works",
    panelBody:
      "Cleaner copy, calmer pacing. Ideal for conversion from curious visitors who want proof before clicking.",
  };
}
