// Netlify detects the hidden registrations in index.html at deploy time.
export async function postNetlifyForm(formData, fetchImpl = globalThis.fetch) {
  const response = await fetchImpl("/", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams(formData).toString(),
  });
  if (!response.ok) {
    throw new Error(`Form submission failed (HTTP ${response.status})`);
  }
}
