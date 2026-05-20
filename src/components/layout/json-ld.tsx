/**
 * Server component that injects a JSON-LD script tag.
 * Accepts either a single schema object or an array of schemas (rendered as
 * a Graph or as multiple <script> tags depending on `mode`).
 *
 * Usage:
 *   <JsonLd data={restaurantSchema('chicago')} />
 *   <JsonLd data={[orgSchema(), websiteSchema()]} mode="separate" />
 */

interface JsonLdProps {
  // unknown[] is fine — we serialize whatever shape the schema builder returns.
  data: object | object[];
  /**
   * - "graph": collapse multiple objects into a single @graph script (preferred
   *   when objects are tied together — e.g. Organization + WebSite).
   * - "separate": emit one <script> per object. Default when an array is passed.
   */
  mode?: "graph" | "separate";
  /** Optional id for the script tag. Useful for debugging in DevTools. */
  id?: string;
}

export function JsonLd({ data, mode = "separate", id }: JsonLdProps) {
  if (Array.isArray(data)) {
    if (mode === "graph") {
      const graph = {
        "@context": "https://schema.org",
        "@graph": data.map(stripContext),
      };
      return (
        <script
          type="application/ld+json"
          id={id}
          // Next.js requires dangerouslySetInnerHTML for inline scripts so
          // the JSON content survives the React render without being escaped.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }}
        />
      );
    }
    return (
      <>
        {data.map((item, i) => (
          <script
            key={i}
            type="application/ld+json"
            id={id ? `${id}-${i}` : undefined}
            dangerouslySetInnerHTML={{ __html: JSON.stringify(item) }}
          />
        ))}
      </>
    );
  }

  return (
    <script
      type="application/ld+json"
      id={id}
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

/** Drop @context so graph items don't repeat it; the parent graph carries it. */
function stripContext(obj: object): object {
  if (obj && typeof obj === "object" && "@context" in obj) {
    // Destructure to drop @context; we know the property exists from the check above.
    const rest = { ...(obj as Record<string, unknown>) };
    delete rest["@context"];
    return rest;
  }
  return obj;
}
