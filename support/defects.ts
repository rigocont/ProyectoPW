// Seeded defects (Demo Plan DM5c). Each one rewrites ONE response of the hosted app's API,
// inside the browser, so the real app code runs against a faulty backend. Nothing is
// deployed or changed in the hosted app. Add a defect = add an entry here (extend, don't edit).

export interface SeededDefect {
  id: string;
  /** What a person would see and which acceptance criterion it breaks. */
  summary: string;
  /**
   * Source of `(url, forward) => Promise<Response | null>`, run in the page. `forward(url)`
   * repeats the app's own call against another URL; returning null leaves the call alone.
   */
  rewrite: string;
}

export const DEFECTS: readonly SeededDefect[] = [
  {
    id: "published-filter-leaks-in-review",
    summary:
      "Content review, filter Published: items that are still In review are listed too, " +
      "so unreviewed content looks published.",
    rewrite: `async (url, forward) => {
      if (url.pathname !== "/api/admin/content" || url.searchParams.get("status") !== "published") {
        return null;
      }
      url.searchParams.delete("status");
      const response = await forward(url.toString());
      const body = await response.json();
      body.items = body.items.filter((item) => item.status !== "draft");
      return new Response(JSON.stringify(body), {
        status: response.status,
        headers: { "content-type": "application/json" },
      });
    }`,
  },
];
