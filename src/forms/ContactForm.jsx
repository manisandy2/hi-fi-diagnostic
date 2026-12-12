
import { useRef, useState } from "react";
import { BUSINESS_INFO } from "../data/businessInfo";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^[+]?[\d\s()-]{7,20}$/;

export default function ContactForm() {
  const [values, setValues] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");
  const fieldRefs = useRef({});

  const setValue = (key) => (event) => {
    setValues((previous) => ({
      ...previous,
      [key]: event.target.value,
    }));

    setErrors((previous) => ({
      ...previous,
      [key]: "",
    }));

    setStatus("idle");
  };

  const validate = () => {
    const next = {};

    if (!values.name.trim()) {
      next.name = "Please enter your full name.";
    }

    if (!values.email.trim()) {
      next.email = "Please enter your email address.";
    } else if (!EMAIL_REGEX.test(values.email.trim())) {
      next.email = "Please enter a valid email address.";
    }

    if (values.phone.trim() && !PHONE_REGEX.test(values.phone.trim())) {
      next.phone = "Please enter a valid phone number.";
    }

    if (!values.message.trim()) {
      next.message = "Please describe your enquiry.";
    }

    return next;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const next = validate();
    setErrors(next);

    if (Object.keys(next).length > 0) {
      setStatus("error");
      fieldRefs.current[Object.keys(next)[0]]?.focus();
      return;
    }

    setStatus("submitting");

    // Replace with backend API integration when configured.
    await new Promise((resolve) => setTimeout(resolve, 500));

    setStatus("success");
  };

  const inputProps = (field) => ({
    ref: (element) => {
      fieldRefs.current[field] = element;
    },
    "aria-invalid": Boolean(errors[field]),
    "aria-describedby": errors[field]
      ? `contact-${field}-error`
      : undefined,
  });

  const renderError = (field) =>
    errors[field] ? (
      <p className="form-error" id={`contact-${field}-error`}>
        {errors[field]}
      </p>
    ) : null;

  return (
    <form
      className="contact-form-card"
      noValidate
      onSubmit={handleSubmit}
      aria-labelledby="contact-form-heading"
    >
      <h3 id="contact-form-heading">Send Us an Enquiry</h3>

      <div className="contact-form">
        <div className="form-row">
          <label htmlFor="contact-name">
            Full Name <span aria-hidden="true">*</span>
          </label>
          <input
            {...inputProps("name")}
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            className="form-input"
            value={values.name}
            onChange={setValue("name")}
            required
          />
          {renderError("name")}
        </div>

        <div className="form-row">
          <label htmlFor="contact-email">
            Email Address <span aria-hidden="true">*</span>
          </label>
          <input
            {...inputProps("email")}
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            className="form-input"
            value={values.email}
            onChange={setValue("email")}
            required
          />
          {renderError("email")}
        </div>

        <div className="form-row">
          <label htmlFor="contact-phone">Phone Number</label>
          <input
            {...inputProps("phone")}
            id="contact-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            className="form-input"
            value={values.phone}
            onChange={setValue("phone")}
          />
          {renderError("phone")}
        </div>

        <div className="form-row">
          <label htmlFor="contact-message">
            Your Enquiry <span aria-hidden="true">*</span>
          </label>
          <textarea
            {...inputProps("message")}
            id="contact-message"
            name="message"
            className="form-textarea"
            rows={5}
            value={values.message}
            onChange={setValue("message")}
            required
          />
          {renderError("message")}
        </div>

        <div className="form-actions">
          <button
            type="submit"
            className="btn btn-primary"
            disabled={status === "submitting"}
          >
            {status === "submitting" ? "Submitting..." : "Submit Enquiry"}
          </button>
        </div>

        <p
          className={`form-status form-status--${status}`}
          role="status"
          aria-live="polite"
        >
          {status === "success"
            ? "Your enquiry has been recorded locally. No email or backend submission is configured yet."
            : status === "submitting"
              ? "Please wait..."
              : status === "error"
                ? "Please correct the highlighted fields."
                : ""}
        </p>

        <p className="contact-note">{BUSINESS_INFO.contactNote}</p>
      </div>
    </form>
  );
}
