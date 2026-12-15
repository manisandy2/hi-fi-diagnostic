/**
 * Hi-Fi Diagnostic Centre
 * Centralized Environment-Driven Business Configuration
 */

const env = import.meta.env;

const getBoolean = (value) => value === "true";

const normalizePhone = (value = "") => value.trim().replace(/[^\d+]/g, "");

const isDemo = getBoolean(env.VITE_SITE_DEMO);

const siteUrl = (
  env.VITE_SITE_URL || "https://hi-fi-diagnostic.example"
).replace(/\/+$/, "");

const primaryPhone = env.VITE_BUSINESS_PHONE || "";
const secondaryPhone = env.VITE_BUSINESS_PHONE_SECOND || "";
const businessEmail = env.VITE_BUSINESS_EMAIL || "";

const addressVerified = getBoolean(env.VITE_BUSINESS_ADDRESS_VERIFIED);

const phoneVerified = getBoolean(env.VITE_BUSINESS_PHONE_VERIFIED);

const secondaryPhoneVerified = getBoolean(
  env.VITE_BUSINESS_PHONE_SECOND_VERIFIED,
);

const createWhatsAppUrl = (phone) => {
  const number = normalizePhone(phone).replace(/\D/g, "");
  return number ? `https://wa.me/${number}` : "";
};

const emailVerified = getBoolean(env.VITE_BUSINESS_EMAIL_VERIFIED);

const hoursVerified = getBoolean(env.VITE_BUSINESS_HOURS_VERIFIED);

const contactVerified =
  getBoolean(env.VITE_BUSINESS_CONTACT_VERIFIED) &&
  addressVerified &&
  phoneVerified &&
  emailVerified;

const EMAILJS_CONFIG = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID,
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
};

export const BUSINESS_INFO = {
  companyName: env.VITE_SITE_NAME || "",

  businessCategory: env.VITE_BUSINESS_CATEGORY || "",

  isDemo,

  address: {
    label: "Laboratory Address",
    value: env.VITE_BUSINESS_ADDRESS || "",
    verified: addressVerified,
    mapUrl: env.VITE_GOOGLE_MAPS_EMBED_URL || "",
  },

  phone: {
    label: "Phone Number",
    value: primaryPhone,
    verified: phoneVerified,
    dialValue: normalizePhone(primaryPhone),
    whatsappUrl: createWhatsAppUrl(primaryPhone),
  },

  secondaryPhone: {
    label: "Alternative Phone Number",
    value: secondaryPhone,
    verified: secondaryPhoneVerified,
    dialValue: normalizePhone(secondaryPhone),
    whatsappUrl: createWhatsAppUrl(secondaryPhone),
  },

  email: {
    label: "Email Address",
    value: businessEmail,
    verified: emailVerified,
    mailto: businessEmail.trim(),
  },

  hours: {
    label: "Working Hours",
    value: env.VITE_BUSINESS_HOURS || "",
    verified: hoursVerified,
  },

  canonical: {
    label: "Canonical URL",
    value: `${siteUrl}/`,
  },

  // contactNote: isDemo
  //   ? "DEMO WEBSITE: Enquiry and appointment forms are frontend demonstrations and do not send or store submissions."
  //   : "Please contact the laboratory using the available contact information.",

  isContactInformationVerified: contactVerified,
};

export default BUSINESS_INFO;
