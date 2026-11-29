
import { useRef, useState } from "react";

import { BUSINESS_INFO } from "../data/businessInfo";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^[+]?[\d\s()-]{7,20}$/;

const SUCCESS_MESSAGES = {
  general:
    "Thank you! Your enquiry has been received locally. Please note that no email or backend submission is configured yet.",
  appointment:
    "Thank you! Your appointment request has been recorded locally. Please note that no booking or backend submission is configured yet.",
};

export default function ContactForm({ variant = "general" }) {
  const isAppointment = variant === "appointment";

  const [values, setValues] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
    appointmentDate: "",
    appointmentTime: "",
  });

  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");

  const fieldRefs = useRef({});

  const formId = isAppointment
    ? "appointment-contact"
    : "general-contact";

  const setValue = (key) => (event) => {
    setValues((previous) => ({
      ...previous,
      [key]: event.target.value,
    }));

    setErrors((previous) => ({
      ...previous,
      [key]: "",
    }));

    if (status !== "idle") {
      setStatus("idle");
    }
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

    if (isAppointment && !values.appointmentDate) {
      next.appointmentDate = "Please select a preferred date.";
    }

    if (isAppointment && !values.appointmentTime) {
      next.appointmentTime = "Please select a preferred time.";
    }

    if (!isAppointment && !values.message.trim()) {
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

      const firstError = Object.keys(next)[0];

      fieldRefs.current[firstError]?.focus();

      return;
    }

    setStatus("submitting");

    // Replace this section with your backend API integration.
    await new Promise((resolve) => setTimeout(resolve, 500));

    setStatus("success");
  };

  const renderError = (field) =>
    errors[field] ? (
      <p className="form-error" id={`${formId}-${field}-error`}>
        {errors[field]}
      </p>
    ) : null;

  const inputProps = (field) => ({
    ref: (element) => {
      fieldRefs.current[field] = element;
    },
    "aria-invalid": Boolean(errors[field]),
    "aria-describedby": errors[field]
      ? `${formId}-${field}-error`
      : undefined,
  });

  return (
    <form
      className="contact-form-card"
      noValidate
      onSubmit={handleSubmit}
      aria-labelledby={`${formId}-heading`}
    >
      <h3 id={`${formId}-heading`}>
        {isAppointment ? "Appointment Request" : "Send Us an Enquiry"}
      </h3>

      <div className="contact-form">
        <div className="form-row">
          <label htmlFor={`${formId}-name`}>
            Full Name <span aria-hidden="true">*</span>
          </label>

          <input
            {...inputProps("name")}
            id={`${formId}-name`}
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
          <label htmlFor={`${formId}-email`}>
            Email Address <span aria-hidden="true">*</span>
          </label>

          <input
            {...inputProps("email")}
            id={`${formId}-email`}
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
          <label htmlFor={`${formId}-phone`}>
            Phone Number
          </label>

          <input
            {...inputProps("phone")}
            id={`${formId}-phone`}
            name="phone"
            type="tel"
            autoComplete="tel"
            className="form-input"
            value={values.phone}
            onChange={setValue("phone")}
          />

          {renderError("phone")}
        </div>

        {isAppointment ? (
          <>
            <div className="form-row">
              <label htmlFor={`${formId}-date`}>
                Preferred Date <span aria-hidden="true">*</span>
              </label>

              <input
                {...inputProps("appointmentDate")}
                id={`${formId}-date`}
                name="appointmentDate"
                type="date"
                min={new Date().toLocaleDateString("en-CA")}
                className="form-input"
                value={values.appointmentDate}
                onChange={setValue("appointmentDate")}
                required
              />

              {renderError("appointmentDate")}
            </div>

            <div className="form-row">
              <label htmlFor={`${formId}-time`}>
                Preferred Time <span aria-hidden="true">*</span>
              </label>

              <select
                {...inputProps("appointmentTime")}
                id={`${formId}-time`}
                name="appointmentTime"
                className="form-select"
                value={values.appointmentTime}
                onChange={setValue("appointmentTime")}
                required
              >
                <option value="">Select preferred time</option>
                <option value="Morning">Morning</option>
                <option value="Afternoon">Afternoon</option>
                <option value="Evening">Evening</option>
              </select>

              {renderError("appointmentTime")}
            </div>

            <div className="form-row">
              <label htmlFor={`${formId}-message`}>
                Additional Information (Optional)
              </label>

              <textarea
                id={`${formId}-message`}
                name="message"
                className="form-textarea"
                rows={4}
                value={values.message}
                onChange={setValue("message")}
              />
            </div>
          </>
        ) : (
          <div className="form-row">
            <label htmlFor={`${formId}-message`}>
              Your Enquiry <span aria-hidden="true">*</span>
            </label>

            <textarea
              {...inputProps("message")}
              id={`${formId}-message`}
              name="message"
              className="form-textarea"
              rows={5}
              value={values.message}
              onChange={setValue("message")}
              required
            />

            {renderError("message")}
          </div>
        )}

        <div className="form-actions">
          <button
            type="submit"
            className="btn btn-primary"
            disabled={status === "submitting"}
          >
            {status === "submitting"
              ? "Submitting..."
              : isAppointment
                ? "Request Appointment"
                : "Submit Enquiry"}
          </button>
        </div>

        <p
          className={`form-status form-status--${status}`}
          role="status"
          aria-live="polite"
        >
          {status === "success"
            ? SUCCESS_MESSAGES[variant]
            : status === "submitting"
              ? "Please wait..."
              : status === "error"
                ? "Please correct the highlighted fields."
                : ""}
        </p>

        <p className="contact-note">
          {BUSINESS_INFO.contactNote}
        </p>
      </div>
    </form>
  );
}
