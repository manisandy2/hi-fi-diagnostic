import { Clock, Mail, MapPin, Phone, MessageCircle } from "lucide-react";

import ContactForm from "../forms/ContactForm";
import SEO from "../components/SEO";
import { BUSINESS_INFO } from "../data/businessInfo";
import { PAGE_META } from "../data/pageMeta";
import emailjs from "@emailjs/browser";


const meta = PAGE_META.contact;

export default function Contact() {
  const contactItems = [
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
      info: {
        label: "Phone Numbers",
        numbers: [
          {
            label: "Phone Number",
            value: BUSINESS_INFO.phone.value,
            href: BUSINESS_INFO.phone.verified
              ? `tel:${BUSINESS_INFO.phone.dialValue}`
              : null,
          },
          {
            label: "Phone Number",
            value: BUSINESS_INFO.secondaryPhone.value,
            href: BUSINESS_INFO.secondaryPhone.verified
              ? `tel:${BUSINESS_INFO.secondaryPhone.dialValue}`
              : null,
          },
        ].filter((item) => item.value),
      },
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
  ].filter(({ key, info }) =>
    key === "phone" ? info.numbers.length > 0 : Boolean(info.value),
  );

  const whatsappItems = [
    BUSINESS_INFO.phone,
    BUSINESS_INFO.secondaryPhone,
  ].filter((phone) => phone.verified && phone.whatsappUrl);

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

      <section className="contact-hero contact-hero--image">
        <img
          className="contact-hero-image"
          src="/images/contact/Hi‑Fi Diagnostic Contact Us Banner.png"
          alt="Contact Hi-Fi Diagnostic for enquiries, test information and support."
        />
      </section>

      <section className="section" id="contact-information">
        <div className="container">
          <div className="section-head">
            <span className="section-eyebrow">Contact Information</span>
            <h2>Contact Information</h2>
            <p className="section-subtitle">
              Contact our laboratory team using the details below.
            </p>
          </div>

          <div className="contact-info-grid">
            {contactItems.map(({ key, icon: Icon, info, href }) => (
              <article className="contact-info-card" key={key}>
                <Icon size={22} color="#0756a4" aria-hidden="true" />

                <div>
                  <h3>{info.label}</h3>

                  {key === "phone" ? (
                    info.numbers.map((number) => (
                      <div className="contact-phone-item" key={number.label}>
                        <span>{number.label}</span>

                        {number.href ? (
                          <a href={number.href}>{number.value}</a>
                        ) : (
                          <p>{number.value}</p>
                        )}
                      </div>
                    ))
                  ) : href ? (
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

          {whatsappItems.length > 0 && (
            <div className="contact-whatsapp">
              <div className="contact-whatsapp-content">
                <MessageCircle size={28} color="#16a34a" />
                <div>
                  <h3>Prefer WhatsApp?</h3>
                  <p>
                    Chat directly with our team for test enquiries and
                    appointment assistance.
                  </p>
                </div>
              </div>

              <div className="contact-whatsapp-actions">
                {whatsappItems.map((phone, index) => (
                  <a
                    key={phone.value}
                    href={phone.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary"
                  >
                    <MessageCircle size={18} />
                    {index === 0 ? "Chat on WhatsApp" : "Alternative WhatsApp"}
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      <section className="section" id="enquiry-form">
        <div className="container">
          <div className="section-head">
            <span className="section-eyebrow">Get In Touch</span>
            <h2>Send Us a Message</h2>
            <p className="section-subtitle">
              Submit an enquiry or request an appointment using one form.
            </p>
          </div>

          <ContactForm />
        </div>
      </section>

      <section className="section" id="laboratory-location">
        <div className="container">
          <div className="section-head">
            <span className="section-eyebrow">Our Location</span>
            <h2>Find Our Laboratory</h2>
            <p className="section-subtitle">
              Find directions to {BUSINESS_INFO.companyName}.
            </p>
          </div>

          <div className="map-placeholder">
            {BUSINESS_INFO.address.verified && BUSINESS_INFO.address.mapUrl ? (
              <iframe
                title={`${BUSINESS_INFO.companyName} laboratory location`}
                src={BUSINESS_INFO.address.mapUrl}
                width="100%"
                height="400"
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                style={{ border: 0 }}
                allowFullScreen
              />
            ) : (
              <div className="map-placeholder-content">
                <MapPin size={36} color="#0756a4" aria-hidden="true" />
                <h3>Laboratory Location</h3>
                <p>Location map will be available after verification.</p>
              </div>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
