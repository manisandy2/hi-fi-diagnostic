import SEO from "../components/SEO";
import { PAGE_META } from "../data/pageMeta";
import {
  approachSteps,
  approachDisclaimer,
  values,
} from "../data/aboutContent";

const meta = PAGE_META.about;

const commitments = [
  "Trained laboratory staff",
  "Careful sample handling",
  "Professional laboratory facilities",
  "Clear customer communication",
];

const laboratoryImages = {
  hero: "/images/about/hero.png",
  introduction: "/images/about/introduction.png",
  quality: "/images/about/quality.png",
  microscope: "/images/about/microscope.png",
  samples: "/images/about/sample.png",
};

export default function About() {
  return (
    <main className="about-page">
      <SEO
        title={meta.title}
        description={meta.description}
        canonical={meta.canonical}
        ogImage={meta.ogImage}
      />

      {/* 1. About Hero */}
      <section className="hero about-hero" id="about-hero">
        <div className="container hero-grid">
          <div className="hero-content">
            <span className="hero-eyebrow">
              <span className="about-eyebrow-dot" />
              Laboratory Introduction
            </span>

            <h1>
              Better Insights.
              <span> Better Health.</span>
            </h1>

            <p className="hero-subtitle">
              Discover Hi-Fi Diagnostic and our commitment to professional blood
              testing and pathology laboratory services.
            </p>

            <a className="btn btn-primary" href="/contact">
              Contact Our Laboratory
            </a>
          </div>

          <div className="about-hero-visual">
            <div className="about-hero-image">
              <img
                src={laboratoryImages.hero}
                alt="Professional clinical diagnostic laboratory"
                fetchPriority="high"
              />

              <div className="about-image-overlay">
                <span>Hi-Fi Diagnostic</span>
                <strong>Professional Laboratory Services</strong>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Laboratory Introduction */}
      <section
        className="section laboratory-introduction"
        id="laboratory-introduction"
      >
        <div className="container">
          <div className="about-intro-grid">
            <div className="about-intro-image">
              <img
                src={laboratoryImages.introduction}
                alt="Clinical diagnostic laboratory environment"
                loading="lazy"
              />
            </div>

            <div className="about-intro-content">
              <span className="section-eyebrow">Who We Are</span>

              <h2>About Hi-Fi Diagnostic</h2>

              <p>
                Hi-Fi Diagnostic is a blood testing and pathology laboratory
                focused on providing professional diagnostic services and
                supporting informed healthcare decisions.
              </p>

              <p>
                We emphasize responsible sample handling, professional
                laboratory practices, and clear communication to help customers
                understand the diagnostic testing process.
              </p>

              <a href="/services" className="text-link">
                Explore Our Diagnostic Services →
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Mission and Vision */}
      <section className="section mission-vision" id="mission-vision">
        <div className="container">
          <div className="section-head">
            <span className="section-eyebrow">Our Purpose</span>

            <h2>Our Mission & Vision</h2>

            <p>
              Our commitment to professional laboratory practices and
              responsible diagnostic services.
            </p>
          </div>

          <div className="mission-vision-grid">
            <article className="card card-body purpose-card">
              <span className="purpose-icon" aria-hidden="true">
                ◎
              </span>

              <h3>Our Mission</h3>

              <p>
                To deliver professional diagnostic laboratory services through
                responsible testing practices, careful sample handling, and
                clear communication that supports informed healthcare decisions.
              </p>
            </article>

            <article className="card card-body purpose-card">
              <span className="purpose-icon" aria-hidden="true">
                ◇
              </span>

              <h3>Our Vision</h3>

              <p>
                To build lasting trust by consistently focusing on service,
                responsible laboratory practices, and a positive experience for
                every customer.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* 4. Our Values */}
      <section className="section values-section" id="values">
        <div className="container">
          <div className="section-head">
            <span className="section-eyebrow">What Guides Us</span>

            <h2>Our Core Values</h2>

            <p>
              The principles that shape our commitment to professional
              diagnostic services and customer care.
            </p>
          </div>

          <div className="values-grid">
            {values.map((value, index) => (
              <article
                key={value.id}
                className="card value-card value-image-card"
              >
                <div className="value-image-wrapper">
                  <img src={value.image} alt={value.imageAlt} loading="lazy" />

                  <span className="value-number" aria-hidden="true">
                    {value.number || String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                <div className="card-body value-card-content">
                  <h3>{value.title}</h3>

                  <p>{value.description}</p>

                  <span className="value-card-link">
                    Our Commitment
                    <span aria-hidden="true">→</span>
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Quality Commitment */}
      <section className="section quality-commitment" id="quality-commitment">
        <div className="container">
          <div className="quality-layout">
            <div className="quality-content">
              <span className="section-eyebrow">Our Commitment</span>

              <h2>Committed to Professional Laboratory Practices</h2>

              <p>
                At Hi-Fi Diagnostic, we focus on responsible sample handling,
                professional laboratory practices, and clear communication
                throughout the diagnostic testing process.
              </p>

              <div className="quality-image">
                <img
                  src={laboratoryImages.quality}
                  alt="Medical laboratory professional handling diagnostic samples"
                  loading="lazy"
                />
              </div>
            </div>

            <div className="quality-card card card-body">
              <span className="section-eyebrow">Our Service Standards</span>

              <h3>What Guides Our Work</h3>

              <ul className="quality-list">
                {commitments.map((item) => (
                  <li key={item}>
                    <span className="quality-check" aria-hidden="true">
                      ✓
                    </span>
                    {item}
                  </li>
                ))}
              </ul>

              <img
                className="quality-detail-image"
                src={laboratoryImages.samples}
                alt="Diagnostic sample collection tubes arranged in a laboratory"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 6. Laboratory Approach */}
      <section className="section laboratory-approach" id="laboratory-approach">
        <div className="container">
          <div className="section-head">
            <span className="section-eyebrow">Laboratory Approach</span>

            <h2>Understanding the Diagnostic Testing Process</h2>

            <p>
              Learn about the general stages involved in diagnostic sample
              collection, handling, and laboratory analysis.
            </p>
          </div>

          <div className="approach-feature-image">
            <img
              src={laboratoryImages.microscope}
              alt="Microscope used for laboratory sample examination"
              loading="lazy"
            />
          </div>

          <div className="approach-grid">
            {approachSteps.map((step) => (
              <article className="approach-card" key={step.id}>
                <div className="approach-card-image">
                  <img src={step.image} alt={step.imageAlt} loading="lazy" />
                </div>

                <div className="approach-card-content">
                  <span className="approach-number" aria-hidden="true">
                    {step.number}
                  </span>

                  <h3>{step.title}</h3>

                  <p>{step.description}</p>
                </div>
              </article>
            ))}
          </div>

          <p className="page-note">{approachDisclaimer}</p>
        </div>
      </section>

      {/* 7. Contact CTA */}
      <section className="about-contact-cta" id="about-contact-cta">
        <div className="container">
          <span className="hero-eyebrow">We're Here to Help</span>

          <h2>Let's Connect with Hi-Fi Diagnostic</h2>

          <p>
            Have questions about our diagnostic services? Get in touch with our
            team for more information.
          </p>

          <a className="btn btn-primary" href="/contact">
            Contact Our Team
          </a>
        </div>
      </section>
    </main>
  );
}
