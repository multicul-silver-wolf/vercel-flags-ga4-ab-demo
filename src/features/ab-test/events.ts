import { gaEvent } from "./ga4-client";

export interface AbEventParams {
  experimentId: string;
  variant: "A" | "B";
  enabled: boolean;
  inRollout: boolean;
  rolloutPercent: number;
}

/**
 * Stateless metric builder: pass inputs, get normalized params.
 */
export function buildMetricParams(input: AbEventParams) {
  return {
    experiment_id: input.experimentId,
    variant: input.variant,
    experiment_enabled: input.enabled,
    in_rollout: input.inRollout,
    rollout_percent: input.rolloutPercent,
  };
}

export function trackAbEvent(eventName: string, input: AbEventParams) {
  gaEvent(eventName, buildMetricParams(input));
}
