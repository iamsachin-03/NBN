import { describe, expect, it } from "vitest";
import { buildFormats, draftFormats, parseFormats, type FormatInput } from "@/lib/newsroom/formats";
import { buildBrief } from "@/lib/newsroom/brief";
import { checkGrounding } from "@/lib/newsroom/grounding";
import type { Rewriter } from "@/lib/newsroom/llm";

const SOURCE =
  "मधुबनी. जिले के बेनीपट्टी प्रखंड में मखाना किसानों के लिए नया प्रसंस्करण केंद्र शुरू हुआ। केंद्र में रोज 20 क्विंटल मखाना की प्रोसेसिंग हो सकेगी। जिलाधिकारी ने कहा कि इससे 500 किसानों को फायदा होगा। अगले साल दो और केंद्र खोले जाएंगे।";

const input: FormatInput = {
  title: "बेनीपट्टी में मखाना प्रसंस्करण केंद्र शुरू",
  sourceText: SOURCE,
  brief: "जिले के बेनीपट्टी प्रखंड में मखाना किसानों के लिए नया प्रसंस्करण केंद्र शुरू हुआ। केंद्र में रोज 20 क्विंटल मखाना की प्रोसेसिंग हो सकेगी।",
  district: "Madhubani",
  category: "Agriculture",
  publisher: "Prabhat Khabar",
};

describe("buildFormats", () => {
  const formats = buildFormats(input);

  it("detects Hindi and pulls numeric key facts from the source", () => {
    expect(formats.language).toBe("hi");
    expect(formats.keyFacts.length).toBeGreaterThan(0);
    for (const fact of formats.keyFacts) expect(SOURCE).toContain(fact);
  });

  it("builds a kids read from short source sentences with glossary words", () => {
    expect(formats.kids).not.toBeNull();
    expect(formats.kids!.words.map((w) => w.term)).toEqual(expect.arrayContaining(["प्रखंड", "मखाना"]));
  });

  it("credits the outlet in audio and video scripts", () => {
    expect(formats.audio.script).toContain("मधुबनी से ख़बर");
    expect(formats.audio.script).toContain("Prabhat Khabar की रिपोर्ट");
    expect(formats.video.scenes.at(-2)?.text).toBe("स्रोत: Prabhat Khabar");
    const total = formats.video.scenes.reduce((s, x) => s + x.seconds, 0);
    expect(total).toBeLessThanOrEqual(60);
  });

  it("offers no kids version for sensitive or adult-only stories", () => {
    expect(buildFormats({ ...input, sourceText: `पुलिस ने दो बदमाशों को गिरफ्तार किया। ${SOURCE}` }).kids).toBeNull();
    expect(buildFormats({ ...input, category: "Politics" }).kids).toBeNull();
  });

  it("round-trips through JSON", () => {
    expect(parseFormats(JSON.parse(JSON.stringify(formats)))).toEqual(formats);
    expect(parseFormats({ version: 2 })).toBeNull();
  });
});

describe("grounding", () => {
  it("accepts rephrasing that stays inside the source", () => {
    expect(checkGrounding("बेनीपट्टी में मखाना केंद्र शुरू हुआ। इससे 500 किसानों को फायदा होगा।", SOURCE).grounded).toBe(true);
  });

  it("rejects added numbers and names", () => {
    const result = checkGrounding("बेनीपट्टी में 900 किसानों को फायदा होगा, Nitish Kumar ने कहा।", SOURCE);
    expect(result.grounded).toBe(false);
    expect(result.problems.join(" ")).toMatch(/900/);
    expect(result.problems.join(" ")).toMatch(/Nitish/);
  });
});

describe("draftFormats with an LLM", () => {
  const fake = (reply: string): Rewriter => ({ model: "test-model", rewrite: async () => reply });

  it("uses a grounded rewrite", async () => {
    const formats = await draftFormats(input, fake("बेनीपट्टी में मखाना केंद्र शुरू हुआ। इससे 500 किसानों को फायदा होगा।"));
    expect(formats.generatedBy).toBe("llm:test-model");
  });

  it("falls back to extractive when the rewrite adds facts", async () => {
    const formats = await draftFormats(input, fake("बेनीपट्टी में 900 करोड़ का केंद्र बना।"));
    expect(formats.generatedBy).toBe("extractive");
  });

  it("stays extractive with no key", async () => {
    expect((await draftFormats(input, null)).generatedBy).toBe("extractive");
  });
});

describe("keyword prefixes", () => {
  it("drops an English SEO keyword list before a Hindi body", () => {
    const brief = buildBrief(input.title, `NEET JEE preparation government school : ${SOURCE}`);
    expect(brief).not.toContain("NEET");
    expect(brief).toContain("बेनीपट्टी");
    expect(buildBrief("Patna : a quick update", "Patna : the council met on Monday to review the flood plans.")).toContain("Patna :");
  });
});
