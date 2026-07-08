import { ogSize, ogContentType, renderOgImage } from "@/lib/og";

export const size = ogSize;
export const contentType = ogContentType;
export const alt = "Joyce Cleaning — House Cleaning in Marysville, WA";

export default async function Image() {
  return renderOgImage(
    "House Cleaning in Marysville, WA",
    "Trusted, licensed & insured cleaning across Snohomish County."
  );
}
