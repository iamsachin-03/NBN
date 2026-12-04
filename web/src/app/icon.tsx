import { ImageResponse } from "next/og";
import { BrandMark } from "@/components/og/BrandMark";

const SIZES = [32, 192, 512] as const;

export function generateImageMetadata() {
  return SIZES.map((size) => ({ id: String(size), size: { width: size, height: size }, contentType: "image/png" }));
}

export default async function Icon({ id }: { id: Promise<string> | string }) {
  const size = Number(await id);
  return new ImageResponse(<BrandMark size={size} />, { width: size, height: size });
}
