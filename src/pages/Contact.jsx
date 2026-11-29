import { Clock, Mail, MapPin, Phone,Stethoscope } from "lucide-react";

import ContactForm from "../forms/ContactForm";
import SEO from "../components/SEO";
import { BUSINESS_INFO } from "../data/businessInfo";
import { PAGE_META } from "../data/pageMeta";

const meta = PAGE_META.contact;

export default function Contact() {
  return (
    <main>
      <SEO
        title={meta.title}
        description={meta.description}
        canonical={meta.canonical}
        ogImage={meta.ogImage}
        ogTitle={meta.ogTitle}
        ogDescription={meta.ogDescription}
      />

      {/* 1. Contact hero */}
      <section className="contact-hero">
        <div className="container contact-hero-content">
          <span className="section-eyebrow">CONTACT</span>

          <div className="contact-hero-layout">
            <div className="contact-hero-text">
              <h1>We're here to help you.</h1>
              <p>
                Get in touch with our laboratory team for general enquiries and
                appointment requests.
              </p>
            </div>

            <div className="contact-hero-icon" aria-hidden="true">
              <Stethoscope size={56} strokeWidth={1.5} />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Contact information (placeholders) */}
      <section className="section" id="contact-information">
        <div className="container">
          <div className="section-head">
            <span className="section-eyebrow">Contact Information</span>
            <h2>Contact Information</h2>
            <p className="section-subtitle">
              Placeholders — contact details to be confirmed with the
              laboratory.
            </p>
          </div>

          <div className="contact-info-grid">
            {[
              {
                key: "email",
                icon: Mail,
                info: BUSINESS_INFO.email,
                href: BUSINESS_INFO.email.verified
                  ? `mailto:${BUSINESS_INFO.email.mailto}`
                  : null,
              },
              {
                key: "phone",
                icon: Phone,
                info: BUSINESS_INFO.phone,
                href: BUSINESS_INFO.phone.verified
                  ? `tel:${BUSINESS_INFO.phone.dialValue}`
                  : null,
              },
              {
                key: "address",
                icon: MapPin,
                info: BUSINESS_INFO.address,
                href: BUSINESS_INFO.address.verified
                  ? BUSINESS_INFO.address.mapUrl
                  : null,
              },
              {
                key: "hours",
                icon: Clock,
                info: BUSINESS_INFO.hours,
                href: null,
              },
            ].map(({ key, icon: Icon, info, href }) => (
              <article className="contact-info-card" key={key}>
                <Icon size={22} color="#0756a4" aria-hidden />

                <div>
                  <h3>{info.label}</h3>

                  {href ? (
                    <a
                      href={href}
                      target={key === "address" ? "_blank" : undefined}
                      rel={
                        key === "address" ? "noopener noreferrer" : undefined
                      }
                    >
                      {info.value}
                    </a>
                  ) : (
                    <p>{info.value}</p>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Enquiry form (validated) */}
      <section className="section" id="enquiry-form">
        <div className="container">
          <div className="section-head">
            <span className="section-eyebrow">Enquiry</span>
            <h2>Enquiry Form</h2>
            <p className="section-subtitle">
              Submit your enquiry — validated form.
            </p>
          </div>
          <ContactForm variant="general" />
        </div>
      </section>

      {/* 4. Appointment enquiry */}
      <section className="section" id="appointment-enquiry">
        <div className="container">
          <div className="section-head">
            <span className="section-eyebrow">Appointment enquiry</span>
            <h2>Request an Appointment</h2>
            <p className="section-subtitle">
              Use the appointment enquiry form to request an appointment.
            </p>
          </div>
          <ContactForm variant="appointment" />
        </div>
      </section>

      {/* 5. Laboratory Location */}
      <section className="section" id="laboratory-location">
        <div className="container">
          <div className="section-head">
            <span className="section-eyebrow">Our Location</span>
            <h2>Find Our Laboratory</h2>
            <p className="section-subtitle">
              Find directions and location information for Hi-Fi Diagnostic.
            </p>
          </div>

          <div className="map-placeholder">
            {(BUSINESS_INFO.address.verified || BUSINESS_INFO.isDemo) &&
            BUSINESS_INFO.address.mapUrl ? (
              <iframe
                title="Hi-Fi Diagnostic laboratory location"
                src={BUSINESS_INFO.address.mapUrl}
                width="100%"
                height="400"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                style={{ border: 0 }}
                allowFullScreen
              />
            ) : (
              <div className="map-placeholder-content">
                <MapPin size={36} color="#0756a4" aria-hidden />

                <h3>Laboratory Location</h3>

                <p>
                  Our laboratory address and location map will be available
                  soon.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
