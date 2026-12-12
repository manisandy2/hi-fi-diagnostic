import { Link } from "react-router-dom";
import { footerNavigation } from "../../data/navigation";
import { BUSINESS_INFO } from "../../data/businessInfo";

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-container">
        <div className="footer-brand">
          <img
            className="footer-logo"
            src="/images/logo/hifi-logo-transparent.png"
            alt="Hi-Fi Diagnostic Centre"
          />

          <p>{BUSINESS_INFO.businessCategory}</p>

          {BUSINESS_INFO.phone.verified && (
            <a href={`tel:${BUSINESS_INFO.phone.dialValue}`}>
              {BUSINESS_INFO.phone.value}
            </a>
          )}

          {BUSINESS_INFO.email.verified && (
            <a href={`mailto:${BUSINESS_INFO.email.mailto}`}>
              {BUSINESS_INFO.email.value}
            </a>
          )}
        </div>

        <nav className="footer-links" aria-label="Footer navigation">
          <h3>Quick Links</h3>

          {footerNavigation.map((item) => (
            <Link key={item.path} to={item.path}>
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="footer-bottom">
          <p>
            © {CURRENT_YEAR} {BUSINESS_INFO.companyName}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
