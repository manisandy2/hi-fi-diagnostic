import SEO from "../components/SEO";
import { PAGE_META } from "../data/pageMeta";

const meta = PAGE_META.services;
import "../styles/services.css";

const diagnosticCategories = [
  {
    id: 1,
    title: "Hematology",
    description:
      "Blood testing services including CBC with ESR, blood grouping and smear study.",
    image: "/images/services/categories/hematology.png",
  },
  {
    id: 2,
    title: "Liver Profile",
    description: "Laboratory testing for liver function assessment.",
    image: "/images/services/categories/liver-profile.png",
  },
  {
    id: 3,
    title: "Lipid Profile",
    description:
      "Lipid profile testing for cholesterol and related blood parameters.",
    image: "/images/services/categories/lipid-profile.png",
  },
  {
    id: 4,
    title: "Thyroid Profile",
    description:
      "Thyroid testing including T3, T4, TSH and free thyroid profiles.",
    image: "/images/services/categories/thyroid-profile.png",
  },
  {
    id: 5,
    title: "Diabetes / Sugar Tests",
    description:
      "Blood glucose testing including fasting, random, post-meal sugar and HbA1c.",
    image: "/images/services/categories/diabetes.png",
  },
  {
    id: 6,
    title: "Renal / Kidney Profile",
    description:
      "Kidney profile testing including urea, creatinine and uric acid.",
    image: "/images/services/categories/kidney-profile.png",
  },
  {
    id: 7,
    title: "Electrolytes & Minerals",
    description:
      "Testing for electrolytes and minerals including calcium and phosphorus.",
    image: "/images/services/categories/electrolytes.png",
  },
  {
    id: 8,
    title: "Urine Tests",
    description: "Urine routine examination and urine culture testing.",
    image: "/images/services/categories/urine-tests.png",
  },
  {
    id: 9,
    title: "Infection & Serology",
    description:
      "Listed infection and serology tests including HIV, HCV, HBsAg and VDRL.",
    image: "/images/services/categories/serology.png",
  },
  {
    id: 10,
    title: "Autoimmune / Arthritis",
    description: "Listed testing including RA Factor, ANA and CRP.",
    image: "/images/services/categories/autoimmune.png",
  },
  {
    id: 11,
    title: "Allergy Profile",
    description: "Total IgE testing listed in the laboratory test catalogue.",
    image: "/images/services/categories/allergy.png",
  },
  {
    id: 12,
    title: "Iron & Nutrition Profile",
    description: "Iron, TIBC, iron profile, Vitamin D and Vitamin B12 testing.",
    image: "/images/services/categories/nutrition.png",
  },
  {
    id: 13,
    title: "Hormone & Special Markers",
    description:
      "Listed hormone and special marker tests including Beta HCG, FSH, LH and PSA.",
    image: "/images/services/categories/hormones.png",
  },
  {
    id: 14,
    title: "Fever Profile",
    description:
      "Listed fever-related tests including dengue, Widal and malaria testing.",
    image: "/images/services/categories/fever-profile.png",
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
            <span className="hero-eyebrow">OUR SERVICES</span>

            <h1>
              Reliable Diagnostic
              <span> Laboratory Services</span>
            </h1>

            <p className="hero-subtitle">
              Explore diagnostic testing services at Hi-Fi Diagnostic Centre.
              Contact our team for test availability and preparation
              requirements.
            </p>

            <a href="/contact" className="btn btn-primary">
              Enquire Now
            </a>
          </div>

          <div className="hero-image">
            <img
              src="/images/services/services-hero.png"
              alt="Modern Hi-Fi Diagnostic Centre laboratory with microscope, blood sample tubes and automated diagnostic equipment"
              fetchPriority="high"
            />
          </div>
        </div>
      </section>

      {/* 2. Diagnostic Testing Categories */}
      <section className="section service-categories" id="service-categories">
        <div className="container">
          <div className="section-head">
            <span className="section-eyebrow">OUR TESTING CATEGORIES</span>
            <h2>Comprehensive Diagnostic Testing</h2>
            <p className="section-subtitle">
              Explore our laboratory testing categories, covering blood tests,
              thyroid profiles, diabetes screening, infection testing and more.
            </p>
          </div>

          <div className="service-category-grid">
            {diagnosticCategories.map((category) => (
              <article key={category.id} className="service-category-card">
                <div className="service-card-image">
                  <img
                    src={category.image}
                    alt={category.title}
                    loading="lazy"
                  />
                </div>

                <div className="service-card-content">
                  <h3>{category.title}</h3>
                  <p>{category.description}</p>
                  <a href="/contact" className="service-card-link">
                    Enquire Now →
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
                src="images/services/sample-collection.png"
                alt="Laboratory sample collection equipment and blood sample tubes"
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
    </main>
  );
}
