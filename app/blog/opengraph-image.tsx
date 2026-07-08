import { ogSize, ogContentType, renderOgImage } from "@/lib/og";

export const size = ogSize;
export const contentType = ogContentType;
export const alt = "The Joyce Cleaning Blog";

export default async function Image() {
  return renderOgImage("The Joyce Cleaning Blog", "Cleaning guides & local tips for Snohomish County.");
}
