"use client";

import { useEffect } from "react";
import { type AbEventParams, trackAbEvent } from "./events";

export function AbDemoClient(props: AbEventParams) {
  const { variant } = props;
  const isDev = process.env.NODE_ENV !== "production";

  useEffect(() => {
    trackAbEvent("ab_demo_view", props);
  }, [props]);

  return (
    <div className="mt-6 flex flex-col gap-4">
      <button
        className="h-11 rounded-lg bg-black text-white hover:bg-zinc-800"
        onClick={() => trackAbEvent("ab_demo_primary_click", props)}
        type="button"
      >
        Primary CTA (tracked)
      </button>

      {isDev ? (
        <div className="flex flex-wrap gap-2">
          <button
            className="h-9 rounded-full border border-zinc-200 px-4 font-semibold text-xs text-zinc-600"
            onClick={async () => {
              await fetch(
                `/api/ab-demo/force?variant=${variant === "A" ? "B" : "A"}`
              );
              window.location.reload();
            }}
            type="button"
          >
            Switch to {variant === "A" ? "B" : "A"}
          </button>
          <button
            className="h-9 rounded-full border border-zinc-200 px-4 font-semibold text-xs text-zinc-600"
            onClick={async () => {
              await fetch("/api/ab-demo/new");
              window.location.reload();
            }}
            type="button"
          >
            Refresh as new user
          </button>
        </div>
      ) : null}

      <p className="text-sm text-zinc-500">
        Tip: open GA4 Realtime / DebugView and filter by event params
        experiment_id & variant.
      </p>
    </div>
  );
}
