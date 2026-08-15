import { useId, useRef, useState } from "react";

function Contact() {
  const nameId = useId();
  const emailId = useId();
  const messageId = useId();

  const nameRef = useRef(null);

  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (event) => {
    setForm({
      ...form,
      [event.target.name]: event.target.value,
    });
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const newErrors = {};

    if (!form.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!form.email.trim()) {
      newErrors.email = "Email is required";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)
    ) {
      newErrors.email = "Enter a valid email";
    }

    if (!form.message.trim()) {
      newErrors.message = "Message is required";
    } else if (form.message.trim().length < 10) {
      newErrors.message =
        "Message should contain at least 10 characters";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      setSubmitted(true);

      setForm({
        name: "",
        email: "",
        message: "",
      });
    } else if (newErrors.name) {
      nameRef.current?.focus();
    }
  };

  return (
    <section className="section page-section">
      <div className="section-heading">
        <span>GET IN TOUCH</span>
        <h1>Contact Us</h1>
        <p>
          Have a question? Our team would love to hear from
          you.
        </p>
      </div>

      <div className="contact-layout">
        <div className="contact-details">
          <div>
            <span>📍</span>
            <div>
              <h3>Visit Us</h3>
              <p>
                Visakhapatnam, Andhra Pradesh, India
              </p>
            </div>
          </div>

          <div>
            <span>📞</span>
            <div>
              <h3>Call Us</h3>
              <p>+91 98765 43210</p>
            </div>
          </div>

          <div>
            <span>✉️</span>
            <div>
              <h3>Email Us</h3>
              <p>hello@travelease.com</p>
            </div>
          </div>
        </div>

        <form
          className="contact-form"
          onSubmit={handleSubmit}
        >
          {submitted && (
            <div className="success-box">
              Your message has been sent successfully!
            </div>
          )}

          <div className="form-group">
            <label htmlFor={nameId}>Name</label>

            <input
              id={nameId}
              ref={nameRef}
              name="name"
              type="text"
              placeholder="Your name"
              value={form.name}
              onChange={handleChange}
            />

            {errors.name && (
              <span className="field-error">
                {errors.name}
              </span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor={emailId}>Email</label>

            <input
              id={emailId}
              name="email"
              type="email"
              placeholder="you@example.com"
              value={form.email}
              onChange={handleChange}
            />

            {errors.email && (
              <span className="field-error">
                {errors.email}
              </span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor={messageId}>Message</label>

            <textarea
              id={messageId}
              name="message"
              rows="6"
              placeholder="How can we help you?"
              value={form.message}
              onChange={handleChange}
            />

            {errors.message && (
              <span className="field-error">
                {errors.message}
              </span>
            )}
          </div>

          <button
            type="submit"
            className="btn full"
          >
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
}

export default Contact;