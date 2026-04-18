import { PageHero } from '../components/PageHero';
import { serviceCards, serviceStats } from '../data/siteData';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export function ServicesPage() {
  useDocumentTitle('Services | Adesh Mutkule');

  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Development Services That Drive Business Growth"
        description="End-to-end solutions focused on clean architecture, API performance, secure authentication, and responsive UI/UX."
      />

      <section className="section-space pt-0">
        <div className="container">
          <div className="row g-4">
            {serviceCards.map((service) => (
              <div className="col-md-6 reveal" key={service.title}>
                <article className="service-card glass-card h-100">
                  {service.image ? (
                    <img src={service.image} alt={service.alt} />
                  ) : (
                    <div className="icon-wrap">
                      <i className={service.icon}></i>
                    </div>
                  )}
                  <h4>{service.title}</h4>
                  <p className="mb-0">{service.description}</p>
                </article>
              </div>
            ))}
          </div>

          <div className="row mt-4 g-4">
            {serviceStats.map((stat) => (
              <div className="col-md-4 reveal" key={stat.value}>
                <article className="stat-card glass-card h-100">
                  <h3 className="text-accent">{stat.value}</h3>
                  <p className="mb-0">{stat.description}</p>
                </article>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}