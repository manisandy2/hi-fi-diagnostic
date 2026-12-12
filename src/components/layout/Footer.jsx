
import { Link } from "react-router-dom";
import { Phone, Mail } from "lucide-react";
import { footerNavigation } from "../../data/navigation";
import { BUSINESS_INFO } from "../../data/businessInfo";

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-container">
        {/* Brand */}
        <div className="footer-brand">
          <img
            className="footer-logo"
            src="/images/logo/hifi-logo-transparent.png"
            alt="Hi-Fi Diagnostic Centre"
          />

          <p>{BUSINESS_INFO.businessCategory}</p>

          {/* Primary Phone */}
          {BUSINESS_INFO.phone.verified &&
            BUSINESS_INFO.phone.value && (
              <a
                className="footer-contact-link"
                href={`tel:${BUSINESS_INFO.phone.dialValue}`}
              >
                <Phone size={16} />
                <span>{BUSINESS_INFO.phone.value}</span>
              </a>
            )}

          {/* Secondary Phone */}
          {BUSINESS_INFO.secondaryPhone.verified &&
            BUSINESS_INFO.secondaryPhone.value && (
              <a
                className="footer-contact-link"
                href={`tel:${BUSINESS_INFO.secondaryPhone.dialValue}`}
              >
                <Phone size={16} />
                <span>{BUSINESS_INFO.secondaryPhone.value}</span>
              </a>
            )}

          {/* Email */}
          {BUSINESS_INFO.email.verified &&
            BUSINESS_INFO.email.value && (
              <a
                className="footer-contact-link"
                href={`mailto:${BUSINESS_INFO.email.mailto}`}
              >
                <Mail size={16} />
                <span>{BUSINESS_INFO.email.value}</span>
              </a>
            )}
        </div>

        {/* Navigation */}
        <nav className="footer-links" aria-label="Footer navigation">
          <h3>Quick Links</h3>

          {footerNavigation.map((item) => (
            <Link key={item.path} to={item.path}>
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Copyright */}
        <div className="footer-bottom">
          <p>
            © {CURRENT_YEAR} {BUSINESS_INFO.companyName}.
            All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
