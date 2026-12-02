import { useState } from "react";

function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    setSubmitted(true);

    setFormData({
      name: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
    });
  };

  return (
    <section className="contact-form-section">
      <div className="contact-form-intro">
        <p className="contact-eyebrow">GET IN TOUCH</p>

        <h2>
          Send Us a <span>Message.</span>
        </h2>

        <p>
          Have a question or need assistance? Fill out the form
          and let us know how we can help.
        </p>

        <div className="contact-form-note">
          <span>✦</span>
          We value every enquiry and look forward to connecting
          with you.
        </div>
      </div>

      <form className="contact-form" onSubmit={handleSubmit}>
        {submitted && (
          <div className="contact-success">
            Thank you! Your message has been received in this
            demo form. Email delivery will be enabled later.
          </div>
        )}

        <div className="contact-form-row">
          <div className="contact-field">
            <label htmlFor="contact-name">Full Name *</label>
            <input
              id="contact-name"
              type="text"
              name="name"
              placeholder="Enter your name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="contact-field">
            <label htmlFor="contact-email">Email Address *</label>
            <input
              id="contact-email"
              type="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        <div className="contact-form-row">
          <div className="contact-field">
            <label htmlFor="contact-phone">Phone Number</label>
            <input
              id="contact-phone"
              type="tel"
              name="phone"
              placeholder="Enter your phone number"
              value={formData.phone}
              onChange={handleChange}
            />
          </div>

          <div className="contact-field">
            <label htmlFor="contact-subject">Subject *</label>
            <select
              id="contact-subject"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              required
            >
              <option value="">Select an enquiry type</option>
              <option value="Product Enquiry">Product Enquiry</option>
              <option value="Order Support">Order Support</option>
              <option value="Business Enquiry">Business Enquiry</option>
              <option value="Other">Other</option>
            </select>
          </div>
        </div>

        <div className="contact-field">
          <label htmlFor="contact-message">Your Message *</label>
          <textarea
            id="contact-message"
            name="message"
            rows="5"
            placeholder="Write your message here..."
            value={formData.message}
            onChange={handleChange}
            required
          />
        </div>

        <button type="submit" className="contact-submit-btn">
          Send Message <span>→</span>
        </button>
      </form>
    </section>
  );
}

export default ContactForm;