/**
* Fetches page data from its dedicated Next.js API route.
* Falls back cleanly to the SSR-hydrated payload if the client fetch fails
* (for example, during offline browsing or static export previews).
*/
export async function fetchPageApi<T>(endpoint: string, fallback: T): Promise<T> {
  try {
    const res = await fetch(endpoint, {
      method: "GET",
      headers: { Accept: "application/json" },
      cache: "no-store",
    });
    if (!res.ok) return fallback;
    const json = (await res.json()) as { data?: T } | T;
    if (json && typeof json === "object" && "data" in json && json.data !== undefined) {
      return json.data;
    }
    return json as T;
  } catch {
    return fallback;
  }
}
