type Gtag = (command: "event", name: string, params?: Record<string, unknown>) => void;

/** Sends one event to Google Analytics. Never pass names, phone numbers or emails. */
export function track(name: string, params?: Record<string, unknown>) {
  (window as Window & { gtag?: Gtag }).gtag?.("event", name, params);
}
