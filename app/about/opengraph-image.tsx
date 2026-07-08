import { ogSize, ogContentType, renderOgImage } from "@/lib/og";

export const size = ogSize;
export const contentType = ogContentType;
export const alt = "About Joyce Cleaning";

export default async function Image() {
  return renderOgImage("Clean Spaces, Happy Clients", "Family-owned cleaning in Marysville, WA.");
}
