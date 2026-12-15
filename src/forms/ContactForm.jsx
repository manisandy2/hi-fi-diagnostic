
import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { Mail, MessageCircle } from "lucide-react";

import { BUSINESS_INFO } from "../data/businessInfo";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^[+]?[\d\s()-]{7,20}$/;

const EMAILJS_CONFIG = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID,
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
};

export default function ContactForm() {
  const [values, setValues] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");
  const [statusMessage, setStatusMessage] = useState("");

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
    setStatusMessage("");
  };

  // Validate all form fields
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

    if (
      values.phone.trim() &&
      !PHONE_REGEX.test(values.phone.trim())
    ) {
      next.phone = "Please enter a valid phone number.";
    }

    if (!values.message.trim()) {
      next.message = "Please describe your enquiry.";
    }

    return next;
  };

  // Shared form validation
  const validateBeforeSubmit = () => {
    const next = validate();

    setErrors(next);

    if (Object.keys(next).length > 0) {
      setStatus("error");
      setStatusMessage("Please correct the highlighted fields.");

      fieldRefs.current[Object.keys(next)[0]]?.focus();

      return false;
    }

    return true;
  };

  // EmailJS submission
  const handleEmailSubmit = async (event) => {
    event.preventDefault();

    if (!validateBeforeSubmit()) return;

    if (
      !EMAILJS_CONFIG.serviceId ||
      !EMAILJS_CONFIG.templateId ||
      !EMAILJS_CONFIG.publicKey
    ) {
      setStatus("error");
      setStatusMessage(
        "Email service is not configured. Please try WhatsApp."
      );
      return;
    }

    setStatus("submitting");
    setStatusMessage("Sending your enquiry by email...");

    try {
      await emailjs.send(
        EMAILJS_CONFIG.serviceId,
        EMAILJS_CONFIG.templateId,
        {
          from_name: values.name.trim(),
          from_email: values.email.trim(),
          phone: values.phone.trim() || "Not provided",
          message: values.message.trim(),
        },
        EMAILJS_CONFIG.publicKey
      );

      setStatus("success");
      setStatusMessage(
        "Your enquiry has been successfully sent to Hi-Fi Diagnostic."
      );

      setValues({
        name: "",
        email: "",
        phone: "",
        message: "",
      });

      setErrors({});
    } catch (error) {
      console.error("EmailJS submission failed:", error);

      setStatus("error");
      setStatusMessage(
        "Unable to send your enquiry by email. Please try WhatsApp."
      );
    }
  };

  // WhatsApp submission
  const handleWhatsAppSubmit = (event) => {
    event.preventDefault();

    if (!validateBeforeSubmit()) return;

    const phone = BUSINESS_INFO.phone;

    if (!phone?.verified || !phone?.whatsappUrl) {
      setStatus("error");
      setStatusMessage(
        "WhatsApp contact is not configured or verified."
      );
      return;
    }

    const message = [
      `Hello ${BUSINESS_INFO.companyName},`,
      "",
      "I would like to make an enquiry.",
      "",
      "Customer Details:",
      `Name: ${values.name.trim()}`,
      `Email: ${values.email.trim()}`,
      `Phone: ${values.phone.trim() || "Not provided"}`,
      "",
      "Enquiry:",
      values.message.trim(),
      "",
      "Please contact me with further details.",
      "",
      "Thank you.",
    ].join("\n");

    try {
      const whatsappUrl = new URL(phone.whatsappUrl);
      whatsappUrl.searchParams.set("text", message);

      window.open(
        whatsappUrl.toString(),
        "_blank",
        "noopener,noreferrer"
      );

      setStatus("success");
      setStatusMessage(
        "WhatsApp opened with your enquiry. Please review and press Send in WhatsApp."
      );
    } catch (error) {
      console.error("WhatsApp URL error:", error);

      setStatus("error");
      setStatusMessage(
        "Unable to open WhatsApp. Please contact us by phone."
      );
    }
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
      onSubmit={handleEmailSubmit}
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
          <label htmlFor="contact-phone">
            Phone Number
          </label>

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
            <Mail size={18} aria-hidden="true" />
            {status === "submitting"
              ? "Sending..."
              : "Send by Email"}
          </button>

          <button
            type="button"
            className="btn btn-whatsapp"
            onClick={handleWhatsAppSubmit}
            disabled={status === "submitting"}
          >
            <MessageCircle size={18} aria-hidden="true" />
            Send via WhatsApp
          </button>
        </div>

        <p
          className={`form-status form-status--${status}`}
          role="status"
          aria-live="polite"
        >
          {statusMessage}
        </p>

        <p className="contact-note">
          {BUSINESS_INFO.contactNote}
        </p>
      </div>
    </form>
  );
}
