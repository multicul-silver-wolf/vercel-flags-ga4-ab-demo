type GtagCommand = "js" | "config" | "event";

declare global {
  interface Window {
    gtag?: (
      command: GtagCommand,
      targetIdOrName: string | Date,
      params?: Record<string, unknown>
    ) => void;
  }
}

export function gaEvent(name: string, params?: Record<string, unknown>) {
  if (typeof window === "undefined") {
    return;
  }
  if (!window.gtag) {
    return;
  }
  window.gtag("event", name, params);
}
