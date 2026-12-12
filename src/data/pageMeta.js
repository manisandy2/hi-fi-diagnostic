
/**
 * Hi-Fi Diagnostic — SEO Metadata
 *
 * Centralized SEO metadata for all website pages.
 * Update VITE_SITE_URL before production deployment.
 */

import { BUSINESS_INFO } from "./businessInfo";

const baseUrl = BUSINESS_INFO.canonical.value.replace(/\/+$/, "");

const canonical = (path) => `${baseUrl}${path}`;

const absoluteImage = (image) => `${baseUrl}${image}`;

const createMeta = ({
  title,
  description,
  path,
  image,
}) => ({
  title,
  description,
  canonical: canonical(path),
  ogImage: absoluteImage(image),
  ogTitle: title,
  ogDescription: description,
  ogType: "website",
});

export const PAGE_META = {
  home: createMeta({
    title: "Hi-Fi Diagnostic | Diagnostic Laboratory Website",
    description:
      "Explore the Hi-Fi Diagnostic website, including information about the laboratory, diagnostic service categories, facilities and contact options.",
    path: "/",
    image: "/images/og/home.svg",
  }),

  
  about: createMeta({
    title: "About Hi-Fi Diagnostic Centre | Ambattur, Chennai",
    description:
      "Learn about Hi-Fi Diagnostic Centre in Ambattur, Chennai, including our mission, vision, values and approach to diagnostic laboratory services.",
    path: "/about",
    image: "/images/og/about.svg",
  }),


  services: createMeta({
    title: "Diagnostic Services | Hi-Fi Diagnostic",
    description:
      "Explore the diagnostic service categories presented on the Hi-Fi Diagnostic website and find information about service enquiries.",
    path: "/services",
    image: "/images/og/services.svg",
  }),

  facilities: createMeta({
    title: "Laboratory Facilities | Hi-Fi Diagnostic",
    description:
      "Explore the illustrative laboratory environment and facilities displayed on the Hi-Fi Diagnostic website.",
    path: "/facilities",
    image: "/images/og/facilities.svg",
  }),

  contact: createMeta({
    title: "Contact Hi-Fi Diagnostic | Enquiries",
    description:
      "View Hi-Fi Diagnostic demo contact information, location details and frontend enquiry form.",
    path: "/contact",
    image: "/images/og/contact.svg",
  }),
};
