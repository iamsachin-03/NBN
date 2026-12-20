import { routeSlug } from "@/lib/services/content";
import { describe, expect, it } from "vitest";
import { buildBrief, excerptOf } from "@/lib/newsroom/brief";
import { mergeCitations, verificationFor } from "@/lib/newsroom/citations";
import { distinctPublishers, lookupPublisher } from "@/lib/newsroom/publishers";
import { detectSensitive } from "@/lib/newsroom/sensitivity";
import {
  canonicalUrl,
  hasSubstantiveBody,
  isSameStory,
  splitSentences,
  stripPublisherSuffix,
  titleKeyOf,
} from "@/lib/newsroom/text";

describe("titleKeyOf / isSameStory", () => {
  it("ignores punctuation, quotes and case so repeated releases dedupe", () => {
    expect(titleKeyOf("‘Kosi Flood’, Relief: Update")).toBe(titleKeyOf("kosi flood relief update"));
    expect(titleKeyOf("दरभंगा — बाढ़ राहत")).toBe(titleKeyOf("दरभंगा बाढ़ राहत"));
    expect(titleKeyOf("Release 412")).not.toBe(titleKeyOf("Release 413"));
  });

  it("matches the same official release published with two spellings", () => {
    const a = titleKeyOf(
      "केन्द्रीय गृह एवं सहकारिता मंत्री तथा मुख्यमंत्री ने 852 करोड़ रूपये की लागत की रैयाम (दरभंगा) एवं सकरी (मधुबनी) सहकारी चीनी मिलों का किया भूमि पूजन एवं षिलान्यास"
    );
    const b = titleKeyOf(
      "केन्द्रीय गृह एवं सहकारिता मंत्री तथा मुख्यमंत्री ने 852 करोड़ रूपये की लागत की रैयाम (दरभंगा) एवं सकरी (मधुबनी) सहकारी चीनी मिलों का किया भूमि पूजन एवं शिलान्यास"
    );
    expect(a).toBe(b);
  });

  it("links differently worded headlines that share the key facts", () => {
    expect(
      isSameStory(
        titleKeyOf("दरभंगा एम्स के निर्माण कार्य की समीक्षा, डीएम ने दिए निर्देश"),
        titleKeyOf("डीएम ने दरभंगा एम्स निर्माण कार्य की समीक्षा की")
      )
    ).toBe(true);
  });

  it("keeps different events apart", () => {
    expect(
      isSameStory(titleKeyOf("मधुबनी में ठंड से स्कूल बंद"), titleKeyOf("मधुबनी में मखाना किसानों को अनुदान"))
    ).toBe(false);
  });
});

describe("text helpers", () => {
  it("strips the Google News publisher suffix only when it names the publisher", () => {
    expect(stripPublisherSuffix("Kosi bridge opens - Jagran", "Jagran")).toBe("Kosi bridge opens");
    expect(stripPublisherSuffix("Kosi - a river of sorrow", null)).toBe("Kosi - a river of sorrow");
  });

  it("canonicalises tracking parameters and www", () => {
    expect(canonicalUrl("https://www.example.in/a/?utm_source=x&id=2#top")).toBe("https://example.in/a/?id=2");
  });

  it("drops a leading dateline and keeps abbreviations attached", () => {
    const sentences = splitSentences(
      "दरभंगा. जिले में आज ठंड का असर दिखा और लोग घरों में रहे। डॉ. राजेंद्र प्रसाद की जयंती पर कार्यक्रम आयोजित हुआ।"
    );
    expect(sentences[0]).toMatch(/^जिले में/);
    expect(sentences[1]).toMatch(/^डॉ\. राजेंद्र/);
  });

  it("treats a headline repeated as the body as headline-only", () => {
    const title = "Island villages between Kosi embankments neglected after Bihar floods";
    expect(hasSubstantiveBody(title, `${title} Mongabay India`)).toBe(false);
  });
});

describe("buildBrief", () => {
  const body =
    "मधुबनी. जिले के बेनीपट्टी प्रखंड में मखाना किसानों के लिए नया प्रसंस्करण केंद्र शुरू हुआ। केंद्र में रोज 20 क्विंटल मखाना की प्रोसेसिंग हो सकेगी। जिलाधिकारी ने कहा कि इससे 500 किसानों को फायदा होगा। अगले साल दो और केंद्र खोले जाएंगे। कार्यक्रम में कई अधिकारी मौजूद रहे।";

  it("uses only the source's own sentences, at most three", () => {
    const brief = buildBrief("बेनीपट्टी में मखाना प्रसंस्करण केंद्र शुरू", body);
    const sentences = splitSentences(brief);
    expect(sentences.length).toBeLessThanOrEqual(3);
    for (const s of sentences) expect(body).toContain(s);
    expect(brief.length).toBeLessThanOrEqual(450);
  });

  it("returns an empty brief for headline-only items", () => {
    expect(buildBrief("Kosi flood update", "Kosi flood update")).toBe("");
    expect(excerptOf("", "Kosi flood update")).toBe("Kosi flood update");
  });
});

describe("publishers", () => {
  it("knows established mastheads and blocks non-news pages", () => {
    expect(lookupPublisher("Jagran").known).toBe(true);
    expect(lookupPublisher("Hindustan Times").name).toBe("Hindustan Times");
    expect(lookupPublisher("Instagram").blocked).toBe(true);
    expect(lookupPublisher("Tractor Junction").blocked).toBe(true);
    expect(lookupPublisher("Some Local Blog").known).toBe(false);
  });

  it("counts editions of one outlet once", () => {
    expect(distinctPublishers(["Prabhat Khabar — Darbhanga", "prabhatkhabar.com", "Jagran"])).toEqual([
      "Prabhat Khabar",
      "Dainik Jagran",
    ]);
  });
});

describe("sensitivity", () => {
  it("flags crime, deaths and allegations in Hindi and English", () => {
    expect(detectSensitive("पुलिस ने दो बदमाशों को गिरफ्तार किया")).toContain("crime");
    expect(detectSensitive("Boat capsized, three dead in Kosi")).toContain("death");
    expect(detectSensitive("मुखिया पर घोटाले का आरोप")).toContain("allegation");
    expect(detectSensitive("मखाना किसानों को अनुदान")).toEqual([]);
  });
});

describe("citations and verification", () => {
  const pk = { publisher: "Prabhat Khabar — Darbhanga", url: "https://prabhatkhabar.com/a" };
  const jagran = { publisher: "Jagran", url: "https://news.google.com/x" };

  it("upgrades single-source to corroborated only with a second outlet", () => {
    expect(verificationFor("SINGLE_SOURCE", [pk])).toBe("SINGLE_SOURCE");
    expect(verificationFor("SINGLE_SOURCE", [pk, { ...pk, url: "https://prabhatkhabar.com/b" }])).toBe("SINGLE_SOURCE");
    expect(verificationFor("SINGLE_SOURCE", [pk, jagran])).toBe("CORROBORATED");
  });

  it("never changes official or editor-checked labels", () => {
    expect(verificationFor("OFFICIAL_SOURCE", [pk, jagran])).toBe("OFFICIAL_SOURCE");
    expect(verificationFor("EDITOR_VERIFIED", [pk])).toBe("EDITOR_VERIFIED");
  });

  it("merges without repeating an outlet", () => {
    expect(mergeCitations([pk], [{ ...pk, url: "https://prabhatkhabar.com/c" }, jagran])).toHaveLength(2);
  });
});

describe("clustering guards", () => {
  it("does not merge different stories that share an outlet name", () => {
    const a = titleKeyOf("ASI begins excavation in Cuttack’s Barabati fort - The Times of India");
    const b = titleKeyOf("Excavation of virgin fort site at Devangarh soon - The Times of India");
    expect(isSameStory(a, b)).toBe(false);
    expect(isSameStory(a, b, true)).toBe(false);
  });

  it("strict mode still merges spelling variants of one release", () => {
    expect(isSameStory(titleKeyOf("भूमि पूजन एवं षिलान्यास, 852 करोड़ की योजना"), titleKeyOf("भूमि पूजन एवं शिलान्यास 852 करोड़ की योजना"), true)).toBe(true);
  });
});

describe("routeSlug", () => {
  it("decodes percent-encoded Devanagari slugs and tolerates bad input", () => {
    expect(routeSlug(encodeURIComponent("बिरौल-में-ठंड-mxvn8cek"))).toBe("बिरौल-में-ठंड-mxvn8cek");
    expect(routeSlug("plain-slug")).toBe("plain-slug");
    expect(routeSlug("%E0%A4")).toBe("%E0%A4");
  });
});
