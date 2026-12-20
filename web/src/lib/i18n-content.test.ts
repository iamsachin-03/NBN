import { describe, expect, it } from "vitest";
import { isUsefulExcerpt, localizedByline, localizedDistrict, stripFeedSlug } from "./i18n-content";
import { NEWS_DESK, NEWS_DESK_HINDI } from "./brand";

describe("stripFeedSlug", () => {
  it("drops an English slug before Hindi text", () => {
    expect(stripFeedSlug("Mahananda River Bridge Katihar: कटिहार जिले में पुल")).toBe("कटिहार जिले में पुल");
  });

  it("keeps English text with a colon", () => {
    expect(stripFeedSlug("Update: the bridge opens on Monday")).toBe("Update: the bridge opens on Monday");
  });
});

describe("isUsefulExcerpt", () => {
  it("rejects a slug plus dateline", () => {
    expect(isUsefulExcerpt("Katihar Social Audit: कटिहार.", "41 स्कूलों में सामाजिक अंकेक्षण")).toBe(false);
  });

  it("rejects an excerpt that repeats the headline", () => {
    const title = "महानंदा नदी पर बनेगा 200 मीटर लंबा हाई लेवल पुल";
    expect(isUsefulExcerpt(`${title}, विधायक ने किया निरीक्षण`, title)).toBe(false);
  });

  it("accepts a real summary", () => {
    expect(
      isUsefulExcerpt("दिव्यांगजनों के अधिकार और रोजगार के अवसर पर आंदोलन की तैयारी", "दिव्यांगों का आंदोलन"),
    ).toBe(true);
  });
});

describe("localized metadata", () => {
  it("translates the desk byline and district in Hindi only", () => {
    expect(localizedByline(NEWS_DESK, "hi")).toBe(NEWS_DESK_HINDI);
    expect(localizedByline(NEWS_DESK, "en")).toBe(NEWS_DESK);
    expect(localizedByline("Ravi Kumar", "hi")).toBe("Ravi Kumar");
    expect(localizedDistrict("Katihar", "hi")).toBe("कटिहार");
    expect(localizedDistrict("Katihar", "en")).toBe("Katihar");
  });
});
