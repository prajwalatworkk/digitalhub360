import { track } from "@/lib/track";

export async function sendLead(payload: Record<string, unknown>) {
  const response = await fetch("/api/contact", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });

  if (!response.ok) {
    throw new Error("Request failed");
  }

  track("generate_lead", { service: payload.goal });

  return response;
}
