// Google tag + Google Ads conversion tracking IDs.
export const GOOGLE_TAG_ID = "GTM-5C3W7KDX";
export const GOOGLE_ADS_ID = "AW-16842728950";
// "Submit lead form" conversion action.
export const LEAD_CONVERSION_SEND_TO = "AW-16842728950/3AUnCIaWsbUdEPbLnt8-";

declare global {
  interface Window {
    dataLayer: unknown[];
    gtag: (...args: unknown[]) => void;
  }
}
