import { ImageResponse } from "next/og";
import { BrandMark, BRAND_COLORS } from "@/components/og/BrandMark";
import { SITE_DOMAIN, SITE_NAME } from "@/lib/brand";

export const alt = `${SITE_NAME} — verified news, jobs and culture from North Bihar`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const DISTRICTS = "Muzaffarpur · Darbhanga · Madhubani · Purnia · Saharsa";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: BRAND_COLORS.cream,
          border: `18px solid ${BRAND_COLORS.sindoor}`,
          padding: 24,
        }}
      >
        <div
          style={{
            flex: 1,
            display: "flex",
            alignItems: "center",
            gap: 56,
            padding: "0 56px",
            border: `4px solid ${BRAND_COLORS.amber}`,
          }}
        >
          <BrandMark size={260} />
          <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            <div style={{ fontSize: 76, fontWeight: 800, color: BRAND_COLORS.sindoor, lineHeight: 1 }}>{SITE_NAME}</div>
            <div style={{ fontSize: 36, color: "#3f2a14", lineHeight: 1.25, maxWidth: 680 }}>
              Verified news, jobs, services and culture from Mithila, Tirhut, Kosi and Seemanchal
            </div>
            <div style={{ fontSize: 24, color: BRAND_COLORS.amber, fontWeight: 600, maxWidth: 680 }}>{DISTRICTS}</div>
            <div style={{ fontSize: 26, color: "#6b4a26", marginTop: 8 }}>{SITE_DOMAIN}</div>
          </div>
        </div>
      </div>
    ),
    size,
  );
}
