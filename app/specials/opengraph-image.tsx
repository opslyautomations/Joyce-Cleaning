import { ogSize, ogContentType, renderOgImage } from "@/lib/og";

export const size = ogSize;
export const contentType = ogContentType;
export const alt = "Joyce Cleaning Specials";

export default async function Image() {
  return renderOgImage("Current Specials", "More value, not more discounts.");
}
