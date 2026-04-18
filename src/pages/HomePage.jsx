import { Link } from 'react-router-dom';
import { featuredProjects, heroStats, heroToolkit, skillCards } from '../data/siteData';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useTypewriter } from '../hooks/useTypewriter';

export function HomePage() {
  useDocumentTitle('Adesh Mutkule | Full Stack Developer');
  const typedTitle = useTypewriter('Full Stack Developer');

  return (
    <>
      <section className="hero">
        <div className="container">
          <div className="row align-items-center g-4">
            <div className="col-lg-7 reveal">
              <p className="section-eyebrow">Hello, I am</p>
              <h1 className="hero-title">
                Hi, I am <span className="accent">Adesh</span>
                <br />
                <span className="typing">{typedTitle}</span>
              </h1>
              <p className="hero-subtitle">
                Highly motivated Full Stack Developer with 2.3 years of hands-on experience in scalable web applications, REST API
                development, database optimization, authentication, and payment integrations for real business use-cases.
              </p>
              <div className="d-flex flex-wrap gap-3">
                <Link to="/projects" className="btn btn-accent">
                  View Projects
                </Link>
                <Link to="/contact" className="btn btn-outline-accent">
                  Contact Me
                </Link>
              </div>
              <div className="hero-stats">
                {heroStats.map((stat) => (
                  <div className="item" key={stat.label}>
                    <strong>{stat.value}</strong>
                    <span>{stat.label}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="col-lg-5 reveal">
              <div className="hero-panel glass-card">
                <h3>Technical Toolkit</h3>
                <p>Front-end, back-end, and database technologies used in production-grade applications.</p>
                <div>
                  {heroToolkit.map((tool) => (
                    <span className="hero-chip" key={tool.label}>
                      <i className={tool.icon}></i>
                      {tool.label}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-space">
        <div className="container">
          <div className="section-heading reveal">
            <p className="section-eyebrow">Core Skills</p>
            <h2 className="section-title">Technologies I Use To Build Modern Web Products</h2>
            <p className="section-text">
              A complete stack approach from responsive UI design to robust APIs, business logic, and database architecture.
            </p>
          </div>
          <div className="row g-4">
            {skillCards.map((card) => (
              <div className="col-md-6 col-xl-3 reveal" key={card.title}>
                <article className="skill-card glass-card h-100">
                  <div className="icon-wrap">
                    <i className={card.icon}></i>
                  </div>
                  <h5>{card.title}</h5>
                  <p className="mb-0">{card.description}</p>
                </article>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-space pt-0">
        <div className="container">
          <div className="section-heading reveal d-flex flex-wrap justify-content-between align-items-end gap-3">
            <div>
              <p className="section-eyebrow">Featured Work</p>
              <h2 className="section-title mb-2">Selected Projects</h2>
              <p className="section-text mb-0">A quick look at products I built using full stack technologies.</p>
            </div>
            <Link to="/projects" className="btn btn-outline-accent">
              Explore All
            </Link>
          </div>
          <div className="row g-4">
            {featuredProjects.map((project) => (
              <div className="col-lg-4 col-md-6 reveal" key={project.title}>
                <article className="project-card h-100">
                  <div className="project-image">
                    <img src={project.image} alt={project.alt} />
                  </div>
                  <div className="project-content">
                    <h5>{project.title}</h5>
                    <p>{project.description}</p>
                    {project.tags.map((tag) => (
                      <span className="tech-badge" key={tag}>
                        {tag}
                      </span>
                    ))}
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