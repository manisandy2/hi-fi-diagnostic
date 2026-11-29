
/**
 * Hi-Fi Diagnostic — Business Configuration
 *
 * Values are loaded from the root .env file.
 * All VITE_ variables are publicly exposed in the browser.
 */

const env = import.meta.env;

const isDemo = env.VITE_SITE_DEMO === "true";

const siteUrl = (
  env.VITE_SITE_URL || "https://hi-fi-diagnostic.example"
).replace(/\/+$/, "");

export const BUSINESS_INFO = {
  companyName: env.VITE_SITE_NAME || "Hi-Fi Diagnostic",

  businessCategory:
    env.VITE_BUSINESS_CATEGORY ||
    "Blood Testing and Pathology Laboratory",

  isDemo,

  address: {
    label: "Laboratory Address",
    value:
      env.VITE_BUSINESS_ADDRESS ||
      "Address awaiting confirmation",
    verified: false,
    mapUrl: env.VITE_GOOGLE_MAPS_EMBED_URL || "",
  },

  phone: {
    label: "Phone Number",
    value: env.VITE_BUSINESS_PHONE || "Phone number awaiting confirmation",
    verified: false,
    dialValue: "",
  },

  email: {
    label: "Email Address",
    value: env.VITE_BUSINESS_EMAIL || "Email awaiting confirmation",
    verified: false,
    mailto: "",
  },

  hours: {
    label: "Working Hours",
    value: env.VITE_BUSINESS_HOURS || "Working hours awaiting confirmation",
    verified: false,
  },

  canonical: {
    label: "Canonical URL",
    value: `${siteUrl}/`,
  },

  contactNote: isDemo
    ? "DEMO WEBSITE: All contact details and laboratory information are fictional. Enquiry and appointment forms are frontend demonstrations and do not send or store submissions."
    : "Please contact the laboratory using its verified contact information.",

  isContactInformationVerified: false,
};

export default BUSINESS_INFO;
