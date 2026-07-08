import { ogSize, ogContentType, renderOgImage } from "@/lib/og";

export const size = ogSize;
export const contentType = ogContentType;
export const alt = "Contact Joyce Cleaning";

export default async function Image() {
  return renderOgImage("Get Your Free Estimate Today", "Most homeowners hear back within 24 hours.");
}
