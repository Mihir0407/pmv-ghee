import ContactHeader from "../components/contact/ContactHeader";
import ContactInformation from "../components/contact/ContactInformation";
import ContactForm from "../components/contact/ContactForm";
import ContactMap from "../components/contact/ContactMap";
import ContactCTA from "../components/contact/ContactCTA";

import "../styles/Contact.css";

function Contact() {
  return (
    <main className="contact-page">
      <ContactHeader />
      <ContactInformation />
      <ContactForm />
      <ContactMap />
      <ContactCTA />
    </main>
  );
}

export default Contact;