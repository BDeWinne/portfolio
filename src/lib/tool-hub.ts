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

export function installErrorBeacon() {
  let sent = 0;
  const report = (message: string, stack?: string) => {
    if (sent > 20) return;
    sent += 1;
    const body: Record<string, string> = {
      message: message.slice(0, 500),
      pageUrl: window.location.href.slice(0, 500),
      site: SITE_DOMAIN,
    };
    if (stack) body.stack = stack.slice(0, 4000);
    void fetch(`${HUB_URL}/api/v1/hosting/errors/report`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      keepalive: true,
    }).catch(() => undefined);
  };
  window.addEventListener("error", (event) => {
    report(
      event.message || "error",
      event.error instanceof Error ? event.error.stack : undefined,
    );
  });
  window.addEventListener("unhandledrejection", (event) => {
    const reason = event.reason;
    if (reason instanceof Error) {
      report(reason.message, reason.stack);
      return;
    }
    report(String(reason || "unhandledrejection"));
  });
}
