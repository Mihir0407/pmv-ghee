import { Phone, Mail, MapPin, Clock } from "lucide-react";

function ContactInformation() {
  const contactDetails = [
    {
      icon: <Phone />,
      title: "Call Us",
      detail: "Add your phone number",
      link: null,
    },
    {
      icon: <Mail />,
      title: "Email Us",
      detail: "Add your email address",
      link: null,
    },
    {
      icon: <MapPin />,
      title: "Visit Us",
      detail: "Add your complete business address",
      link: null,
    },
    {
      icon: <Clock />,
      title: "Business Hours",
      detail: "Add your working hours",
      link: null,
    },
  ];

  return (
    <section className="contact-information" id="contact-details">
      <div className="contact-section-heading">
        <p className="contact-eyebrow">CONTACT INFORMATION</p>
        <h2>We're Just a <span>Call Away.</span></h2>
        <p>
          Get in touch with us for product enquiries,
          customer assistance and business opportunities.
        </p>
      </div>

      <div className="contact-info-grid">
        {contactDetails.map((item, index) => (
          <div className="contact-info-card" key={index}>
            <div className="contact-info-icon">
              {item.icon}
            </div>

            <h3>{item.title}</h3>
            <p>{item.detail}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default ContactInformation;