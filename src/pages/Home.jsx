import {
  ArrowRight,
  ArrowUpRight,
  ArrowUp,
  Microscope,
  ShieldCheck,
  HeartPulse,
  TestTube2,
  Activity,
  ClipboardCheck,
  CheckCircle2,
  Phone,
} from "lucide-react";

import { PAGE_META } from "../data/pageMeta";
import ScrollVideoExperience from "../components/scroll/ScrollVideoExperience";
import SEO from "../components/SEO";
import "../styles/home.css";
import { BUSINESS_INFO } from "../data/businessInfo";

const meta = PAGE_META.home;

const services = [
  {
    number: "01",
    icon: TestTube2,
    title: "Blood Testing",
    description:
      "Laboratory testing services with careful sample handling and professional processing.",
    image: "/images/services/Diagnostic Testing.png",
    link: "/services",
  },
  {
    number: "02",
    icon: Microscope,
    title: "Clinical Pathology",
    description:
      "Diagnostic laboratory processes supported by modern facilities and equipment.",
    image: "/images/services/Clinical Diagnostics.png",
    link: "/services",
  },
  {
    number: "03",
    icon: Activity,
    title: "Diagnostic Services",
    description:
      "Explore our diagnostic services and available testing options.",
    image: "/images/services/Diagnostic Services.png",
    link: "/services",
  },
];

const features = [
  {
    icon: ShieldCheck,
    title: "Careful Sample Handling",
    description:
      "A structured approach to sample collection, handling and processing.",
  },
  {
    icon: Microscope,
    title: "Modern Facilities",
    description:
      "A professional laboratory environment with diagnostic equipment.",
  },
  {
    icon: ClipboardCheck,
    title: "Clear Processes",
    description:
      "Transparent information about laboratory procedures and services.",
  },
  {
    icon: HeartPulse,
    title: "Patient Focus",
    description: "Convenient communication and enquiry options for patients.",
  },
];

export default function Home() {
  return (
    <main className="home-page">
      {/* 01. Interactive blood collection experience */}
      <SEO
        title={meta.title}
        description={meta.description}
        canonical={meta.canonical}
        ogImage={meta.ogImage}
        ogTitle={meta.ogTitle}
        ogDescription={meta.ogDescription}
      />
      <ScrollVideoExperience />

      {/* 02. Company introduction */}
      <section className="home-intro section" id="company-introduction">
        <div className="container">
          <div className="home-intro-grid">
            <div className="home-intro-content">
              <span className="home-eyebrow">
                <span className="home-eyebrow-dot" />
                ABOUT HI-FI DIAGNOSTIC
              </span>

              <h2>
                Diagnostics built around
                <span> precision and care.</span>
              </h2>

              <p>
                Hi-Fi Diagnostic is focused on providing professional diagnostic
                laboratory services through organized processes, modern
                facilities and patient-focused communication.
              </p>

              <a href="/about" className="home-link">
                Discover our laboratory
                <ArrowUpRight size={18} />
              </a>
            </div>

            <div className="home-intro-visual">
              <div className="home-intro-image">
                <img
                  src="/images/about/quality.png"
                  alt="Medical professional working in a diagnostic environment"
                  loading="lazy"
                />
              </div>

              <div className="home-intro-badge">
                <Microscope size={27} />
                <div>
                  <strong>Modern Laboratory</strong>
                  <span>Professional environment</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 03. Services */}
      <section className="home-services section" id="services-overview">
        <div className="container">
          <div className="home-section-heading">
            <div>
              <span className="home-eyebrow">WHAT WE OFFER</span>
              <h2>Our Diagnostic Services</h2>
              <p>
                Explore our laboratory services and diagnostic testing options.
              </p>
            </div>

            <a href="/services" className="home-outline-link">
              All Services
              <ArrowUpRight size={17} />
            </a>
          </div>

          <div className="home-service-grid">
            {services.map((service) => {
              const Icon = service.icon;

              return (
                <article className="home-service-card" key={service.number}>
                  {/* Service Image */}
                  <div className="home-service-image">
                    <img
                      src={service.image}
                      alt={service.title}
                      loading="lazy"
                    />
                  </div>

                  <div className="home-service-top">
                    <span>{service.number}</span>
                    <div className="home-service-icon">
                      <Icon size={25} />
                    </div>
                  </div>

                  <h3>{service.title}</h3>
                  <p>{service.description}</p>

                  <a
                    href={service.link}
                    aria-label={`Explore ${service.title}`}
                  >
                    Explore service
                    <ArrowUpRight size={17} />
                  </a>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 04. Why choose us */}
      <section className="home-why section" id="why-choose">
        <div className="container">
          <div className="home-why-heading">
            <span className="home-eyebrow">THE HI-FI APPROACH</span>

            <h2>
              A thoughtful approach to
              <span> diagnostic services.</span>
            </h2>

            <p>
              We focus on professional processes, a suitable laboratory
              environment and convenient patient communication.
            </p>
          </div>

          <div className="home-feature-grid">
            {features.map((feature, index) => {
              const Icon = feature.icon;

              return (
                <article className="home-feature" key={feature.title}>
                  <div className="home-feature-icon">
                    <Icon size={25} />
                  </div>

                  <span className="home-feature-number">0{index + 1}</span>

                  <h3>{feature.title}</h3>
                  <p>{feature.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>
      {/* 06. Appointment CTA */}
      <section className="home-cta" id="appointment-cta">
        <div className="container">
          <div className="home-cta-content">
            <div>
              <span className="home-cta-eyebrow">WE ARE HERE TO HELP</span>

              <h2>
                Your next step towards
                <br />
                better health starts here.
              </h2>

              <p>
                Have questions about our diagnostic services? Contact our team
                for assistance and appointment enquiries.
              </p>
            </div>

            <div className="home-cta-actions">
              <a href="/contact" className="home-cta-button">
                Contact Us
                <ArrowRight size={19} />
              </a>

              <span>
                <CheckCircle2 size={16} />
                Easy enquiry process
              </span>
            </div>
          </div>
        </div>
      </section>
      {/* 07. Scroll to top */}
      <button
        type="button"
        className="scroll-to-top"
        aria-label="Scroll to top"
        onClick={() => {
          document.querySelector(".home-page")?.scrollIntoView({
            behavior: "smooth",
            block: "start",
          });
        }}
      >
        <ArrowUp size={22} />
      </button>

      {/* Contact Phone Section
      // <section className="home-phone-contact">
      //   <div className="container home-phone-content">
      //     <div className="home-phone-icon">
      //       <Phone size={30} />
      //     </div>

      //     <div className="home-phone-text">
      //       <span>NEED ASSISTANCE?</span>
      //       <h2>Talk to Our Team</h2>
      //       <p>
      //         Have questions about our diagnostic services? Contact our team for
      //         assistance and enquiries.
      //       </p>
      //     </div>

      //     <div className="home-phone-actions">
      //       {BUSINESS_INFO.phone.verified && BUSINESS_INFO.phone.value && (
      //         <a href={`tel:${BUSINESS_INFO.phone.dialValue}`}>
      //           <Phone size={18} />
      //           <span>{BUSINESS_INFO.phone.value}</span>
      //         </a>
      //       )}

      //       {BUSINESS_INFO.secondaryPhone.verified &&
      //         BUSINESS_INFO.secondaryPhone.value && (
      //           <a href={`tel:${BUSINESS_INFO.secondaryPhone.dialValue}`}>
      //             <Phone size={18} />
      //             <span>{BUSINESS_INFO.secondaryPhone.value}</span>
      //           </a>
      //         )}
      //     </div>
      //   </div>
      // </section> */}
    </main>
  );
}
