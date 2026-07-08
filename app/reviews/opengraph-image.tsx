import { ogSize, ogContentType, renderOgImage } from "@/lib/og";

export const size = ogSize;
export const contentType = ogContentType;
export const alt = "Joyce Cleaning Reviews";

export default async function Image() {
  return renderOgImage("What Our Clients Say", "5.0 star-rated cleaning across Snohomish County.");
}
