import { describe, expect, it } from "vitest";
import { cleanFeedText } from "@/lib/agents/scraper-agent";

describe("cleanFeedText", () => {
  it("drops read-also teasers and the feed footer so other stories don't leak in", () => {
    const html =
      "<p>मुजफ्फरपुर में घने कोहरे से ठिठुरन बढ़ी.</p>" +
      '<p><strong>ये भी पढ़ें:  </strong><a href="/x"><strong>बस से 30 किलो गांजा जब्त, तीन तस्कर गिरफ्तार</strong></a></p>' +
      '<p>The post <a href="/y">कोहरा</a> appeared first on <a href="/">Prabhat Khabar</a>.</p>';
    const text = cleanFeedText(html);
    expect(text).toBe("मुजफ्फरपुर में घने कोहरे से ठिठुरन बढ़ी.");
  });

  it("keeps ordinary paragraphs and plain-text snippets", () => {
    expect(cleanFeedText("<p>Read moreover the plan.</p><p>Second.</p>")).toBe("Read moreover the plan. Second.");
    expect(cleanFeedText("Plain snippet &amp; more")).toBe("Plain snippet & more");
  });
});
