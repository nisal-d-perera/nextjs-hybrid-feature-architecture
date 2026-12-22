export function sendMetric(endpoint: string, name: string, value: number) {
  const body = new Blob([JSON.stringify({ name, value })], { type: "application/json" });
  return navigator.sendBeacon(endpoint, body);
}
