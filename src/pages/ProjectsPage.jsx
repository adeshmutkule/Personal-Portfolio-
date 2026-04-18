import { PageHero } from '../components/PageHero';
import { allProjects } from '../data/siteData';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export function ProjectsPage() {
  useDocumentTitle('Projects | Adesh Mutkule');

  return (
    <>
      <PageHero
        eyebrow="Portfolio"
        title="Projects Built With Full Stack Precision"
        description="A curated collection of web applications combining great UI, clean architecture, and efficient backend systems."
      />

      <section className="section-space pt-0">
        <div className="container">
          <div className="row g-4">
            {allProjects.map((project) => (
              <div className="col-md-6 col-xl-4 reveal" key={project.title}>
                <article className="project-card h-100">
                  <div className="project-image">
                    <img src={project.image} alt={project.alt} />
                  </div>
                  <div className="project-content">
                    <h5>{project.title}</h5>
                    <p>{project.description}</p>
                    <div className="mb-3">
                      {project.tags.map((tag) => (
                        <span className="tech-badge" key={tag}>
                          {tag}
                        </span>
                      ))}
                    </div>
                    {project.result ? <p className="mb-3">Result: {project.result}</p> : null}
                    {project.bullets ? (
                      <ul className="mb-3 ps-3">
                        {project.bullets.map((bullet) => (
                          <li key={bullet}>{bullet}</li>
                        ))}
                      </ul>
                    ) : null}
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}