
import { BUSINESS_INFO } from "../data/businessInfo";

/**
 * Hi-Fi Diagnostic — SEO Component
 *
 * React 19 metadata hoisting.
 * Includes canonical, Open Graph, Twitter and JSON-LD.
 */

export default function SEO({
  title,
  description,
  canonical,
  ogImage,
  ogTitle,
  ogDescription,
}) {
  const siteName = BUSINESS_INFO.companyName;

  const socialTitle = ogTitle || title;
  const socialDescription = ogDescription || description;

  const getAbsoluteUrl = (url) => {
    if (!url || !canonical) return undefined;

    try {
      return new URL(url, canonical).href;
    } catch {
      return undefined;
    }
  };

  const absoluteImage = getAbsoluteUrl(ogImage);

  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteName,
    url: BUSINESS_INFO.canonical.value,
    description: description,
  };

  // Add verified business information only.
  if (BUSINESS_INFO.isContactInformationVerified) {
    organizationSchema.address = {
      "@type": "PostalAddress",
      streetAddress: BUSINESS_INFO.address.value,
      addressCountry: "IN",
    };

    organizationSchema.telephone =
      BUSINESS_INFO.phone.dialValue;

    organizationSchema.email =
      BUSINESS_INFO.email.mailto;
  }

  const safeJsonLd = JSON.stringify(organizationSchema)
    .replace(/</g, "\\u003c")
    .replace(/>/g, "\\u003e")
    .replace(/&/g, "\\u0026");

  return (
    <>
      {/* Basic SEO */}
      <title>{title}</title>

      <meta name="description" content={description} />
      <meta name="author" content={siteName} />

      <meta
        name="robots"
        content={BUSINESS_INFO.isDemo ? "noindex,nofollow" : "index,follow"}
      />

      {canonical && (
        <link rel="canonical" href={canonical} />
      )}

      {/* Open Graph */}
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={siteName} />
      <meta property="og:title" content={socialTitle} />
      <meta
        property="og:description"
        content={socialDescription}
      />

      {canonical && (
        <meta property="og:url" content={canonical} />
      )}

      {absoluteImage && (
        <meta property="og:image" content={absoluteImage} />
      )}

      {/* Twitter */}
      <meta
        name="twitter:card"
        content={absoluteImage ? "summary_large_image" : "summary"}
      />

      <meta name="twitter:title" content={socialTitle} />

      <meta
        name="twitter:description"
        content={socialDescription}
      />

      {absoluteImage && (
        <meta name="twitter:image" content={absoluteImage} />
      )}

      {/* Structured data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: safeJsonLd,
        }}
      />
    </>
  );
}
