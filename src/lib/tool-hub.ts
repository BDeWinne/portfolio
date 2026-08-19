const HUB_URL =
  import.meta.env.VITE_TOOL_HUB_URL ?? "https://tool.briandewinne.com";
const SITE_DOMAIN = import.meta.env.VITE_SITE_DOMAIN ?? "briandewinne.com";

export async function submitHubForm(
  slug: string,
  values: Record<string, string>,
) {
  const response = await fetch(`${HUB_URL}/api/v1/forms/submit`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      slug,
      site: SITE_DOMAIN,
      values,
    }),
  });
  if (!response.ok) {
    throw new Error("submit_failed");
  }
}
