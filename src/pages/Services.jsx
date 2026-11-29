import SEO from "../components/SEO";
import { PAGE_META } from "../data/pageMeta";

const meta = PAGE_META.services;
import "../styles/services.css";
const placeholderCategories = [
  {
    id: 1,
    title: "Category 1 (placeholder)",
    image: "/images/services/category-1.jpg",
  },
  {
    id: 2,
    title: "Category 2 (placeholder)",
    image: "/images/services/category-2.jpg",
  },
  {
    id: 3,
    title: "Category 3 (placeholder)",
    image: "/images/services/category-3.jpg",
  },
  {
    id: 4,
    title: "Category 4 (placeholder)",
    image: "/images/services/category-4.jpg",
  },
];

const placeholderServices = [
  {
    id: 1,
    title: "Service 1 (placeholder)",
    image: "/images/services/category-3.jpg",
  },
  {
    id: 2,
    title: "Service 2 (placeholder)",
    image: "/images/services/category-3.jpg",
  },
];

export default function Services() {
  return (
    <main>
      <SEO
        title={meta.title}
        description={meta.description}
        canonical={meta.canonical}
        ogImage={meta.ogImage}
      />

      {/* 1. Services Hero */}
      <section className="hero services-hero" id="services-hero">
        <div className="container hero-grid">
          <div className="hero-content">
            <span className="hero-eyebrow">Our Services</span>
            <h1>Diagnostic Laboratory Services</h1>
            <p className="hero-subtitle">
              Explore our diagnostic testing information and laboratory
              services. Contact our team for confirmed test availability and
              requirements.
            </p>
            <a href="/contact" className="btn btn-primary">
              Enquire Now
            </a>
          </div>

          <div className="hero-image">
            <img
              src="/images/services/services-hero.jpg"
              alt="Modern diagnostic laboratory"
              fetchPriority="high"
            />
          </div>
        </div>
      </section>

      {/* 2. Diagnostic Testing Categories */}
      <section className="section service-categories" id="service-categories">
        <div className="container">
          <div className="section-head">
            <span className="section-eyebrow">
              Diagnostic Testing Categories
            </span>
            <h2>Explore Our Testing Categories</h2>
            <p className="section-subtitle">
              Explore our laboratory testing categories. Specific offerings are
              subject to laboratory confirmation.
            </p>
          </div>

          <div className="service-category-grid">
            {placeholderCategories.map((category) => (
              <article key={category.id} className="service-placeholder-card">
                <div className="service-card-image">
                  <img
                    src={category.image}
                    alt={category.title}
                    loading="lazy"
                  />
                </div>

                <div className="service-card-content">
                  <span className="service-placeholder-card-label">
                    Diagnostic Category
                  </span>
                  <h3>{category.title}</h3>
                  <p>
                    Contact our team for confirmed testing information and
                    availability.
                  </p>
                  <a href="/contact" className="service-card-link">
                    Enquire Now →
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Individual Services */}
      <section className="section service-cards" id="service-cards">
        <div className="container">
          <div className="section-head">
            <span className="section-eyebrow">Our Services</span>
            <h2>Individual Diagnostic Services</h2>
            <p className="section-subtitle">
              Learn more about our laboratory services. Individual service
              details will be published after laboratory confirmation.
            </p>
          </div>

          <div className="service-category-grid">
            {placeholderServices.map((service) => (
              <article key={service.id} className="service-placeholder-card">
                <div className="service-card-image">
                  <img src={service.image} alt={service.title} loading="lazy" />
                </div>

                <div className="service-card-content">
                  <span className="service-placeholder-card-label">
                    Laboratory Service
                  </span>
                  <h3>{service.title}</h3>
                  <p>
                    Contact our laboratory team for service information and
                    availability.
                  </p>
                  <a href="/contact" className="service-card-link">
                    Learn More →
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Sample Collection */}
      <section
        className="section sample-collection-info"
        id="sample-collection-information"
      >
        <div className="container">
          <div className="sample-collection-grid">
            <div className="sample-collection-content">
              <span className="section-eyebrow">Sample Collection</span>

              <h2>Understanding the Sample Collection Process</h2>

              <p className="sample-collection-intro">
                Sample collection is an important part of laboratory
                diagnostics. Contact our team for specific preparation
                instructions and collection requirements.
              </p>

              <div className="sample-collection-steps">
                <div className="sample-collection-step">
                  <span className="sample-collection-step-number">01</span>
                  <div>
                    <h3>Prepare</h3>
                    <p>
                      Confirm any preparation requirements with the laboratory
                      before your visit.
                    </p>
                  </div>
                </div>

                <div className="sample-collection-step">
                  <span className="sample-collection-step-number">02</span>
                  <div>
                    <h3>Visit</h3>
                    <p>Visit the confirmed sample collection location.</p>
                  </div>
                </div>

                <div className="sample-collection-step">
                  <span className="sample-collection-step-number">03</span>
                  <div>
                    <h3>Collection</h3>
                    <p>
                      Sample collection is performed by laboratory personnel
                      following applicable procedures.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="sample-collection-visual">
              <img
                src="/images/services/sample-collection.jpg"
                alt="Healthcare professional collecting a blood sample"
                loading="lazy"
              />

              <div className="sample-collection-image-caption">
                <span>Professional Healthcare</span>
                <strong>Laboratory Sample Collection</strong>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Test Enquiry CTA */}
      <section className="test-enquiry-cta" id="test-enquiry">
        <div className="container">
          <span className="section-eyebrow">Need More Information?</span>
          <h2>Looking for a Diagnostic Test?</h2>
          <p>
            Contact our team to enquire about laboratory testing services,
            availability and requirements.
          </p>
          <a className="btn btn-primary" href="/contact">
            Request an Enquiry
          </a>
        </div>
      </section>

      {/* 6. Contact */}
      <section className="contact-section" id="services-contact">
        <div className="container">
          <div className="section-head">
            <span className="section-eyebrow">Get in Touch</span>
            <h2>We're Here to Help</h2>
            <p className="section-subtitle">
              Reach out to our team for further information about diagnostic
              services.
            </p>
          </div>

          <a className="btn btn-primary" href="/contact">
            Contact Us
          </a>
        </div>
      </section>
    </main>
  );
}
