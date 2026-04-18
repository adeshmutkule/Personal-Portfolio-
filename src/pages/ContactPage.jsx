import { PageHero } from '../components/PageHero';
import { contactHighlights, socialLinks } from '../data/siteData';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export function ContactPage() {
  useDocumentTitle('Contact | Adesh Mutkule');

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let Us Build Something Exceptional Together"
        description="Share your requirement and I will respond with a practical, high-quality approach."
      />

      <section className="section-space pt-0">
        <div className="container">
          <div className="row g-4">
            <div className="col-lg-7 reveal">
              <div className="contact-card glass-card h-100">
                <h3 className="h4 mb-3">Work With Me</h3>

                <div className="row g-3 mb-4">
                  {contactHighlights.map((item) => (
                    <div className="col-md-6" key={item.title}>
                      <div className="glass-card p-3 h-100">
                        <h6 className="mb-1">{item.title}</h6>
                        <p className="mb-0">{item.description}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="d-flex flex-wrap gap-3">
                  <a href="tel:+917066179197" className="btn btn-accent">
                    <i className="ri-phone-line me-1"></i>Call Me
                  </a>
                  <a href="mailto:adeshmutkule452@gmail.com" className="btn btn-outline-accent">
                    <i className="ri-mail-line me-1"></i>Email Me
                  </a>
                  <a href="https://wa.me/919322881845" target="_blank" rel="noopener noreferrer" className="btn btn-outline-accent">
                    <i className="ri-whatsapp-line me-1"></i>WhatsApp
                  </a>
                </div>
              </div>
            </div>

            <div className="col-lg-5 reveal">
              <div className="contact-card glass-card h-100">
                <h3 className="h4 mb-3">Contact Details</h3>
                <p className="mb-2">
                  <i className="ri-user-line me-2 text-info-emphasis"></i>MUTKULE ADESH
                </p>
                <p className="mb-2">
                  <i className="ri-briefcase-4-line me-2 text-info-emphasis"></i>Full Stack Developer
                </p>
                <p className="mb-2">
                  <i className="ri-building-line me-2 text-info-emphasis"></i>A2Z IT HUB Pvt. Ltd.
                </p>
                <p className="mb-2">
                  <i className="ri-phone-line me-2 text-info-emphasis"></i>+91 7066179197
                </p>
                <p className="mb-2">
                  <i className="ri-mail-line me-2 text-info-emphasis"></i>adeshmutkule452@gmail.com
                </p>
                <p className="mb-4">
                  <i className="ri-map-pin-line me-2 text-info-emphasis"></i>Ahilyanagar, Maharashtra
                </p>

                <h6 className="mb-3">Social Profiles</h6>
                <div className="social-links mb-4">
                  {socialLinks.map((link) => (
                    <a
                      className="social-link"
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={link.label}
                      key={link.label}
                    >
                      <i className={link.icon}></i>
                    </a>
                  ))}
                </div>

                <iframe
                  className="contact-map"
                  src="https://maps.google.com/maps?q=A2Z%20IT%20HUB%2C%20Ahmednagar&t=&z=14&ie=UTF8&iwloc=&output=embed"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Map location"
                ></iframe>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}