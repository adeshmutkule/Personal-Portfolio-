import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { PageHero } from '../components/PageHero';
import { aboutSkills, timelineItems } from '../data/siteData';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export function AboutPage() {
  useDocumentTitle('About | Adesh Mutkule');
  const [animateBars, setAnimateBars] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setAnimateBars(true), 100);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <>
      <PageHero
        eyebrow="About Me"
        title="Building Reliable Web Products End To End"
        description="Full Stack Developer with 2.3 years of hands-on experience in scalable, responsive, and efficient web applications."
      />

      <section className="section-space pt-0">
        <div className="container">
          <div className="row g-4 align-items-center">
            <div className="col-lg-5 reveal">
              <div className="glass-card p-3">
                <img src="/images/profile.svg" className="rounded-4" alt="Adesh Ashok Mutkule profile" />
              </div>
            </div>
            <div className="col-lg-7 reveal">
              <p className="section-eyebrow">Professional Summary</p>
              <h2 className="section-title">Adesh Ashok Mutkule</h2>
              <p className="section-text mb-3">
                Highly motivated Full Stack Developer with strong expertise in Node.js, Express.js, MySQL, HTML, CSS, Bootstrap,
                JavaScript, and jQuery, with working knowledge of React.js and React Native.
              </p>
              <p className="section-text mb-4">
                Experienced in REST API development, database optimization, authentication, payment integration, and client-based
                project delivery with a focus on clean code, performance, and user-friendly UI/UX.
              </p>
              <div className="d-flex flex-wrap gap-3">
                <Link to="/projects" className="btn btn-accent">
                  View Portfolio
                </Link>
                <a href="/images/Adesh_Mutkule.cv.pdf" className="btn btn-outline-accent" download>
                  Download Resume
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-space pt-0">
        <div className="container">
          <div className="row g-4">
            <div className="col-lg-6 reveal">
              <div className="timeline-card glass-card h-100">
                <p className="section-eyebrow">Skills</p>
                <h3 className="h4 mb-4">Technical Proficiency</h3>

                {aboutSkills.map((skill, index) => (
                  <div className={`progress-wrap${index === aboutSkills.length - 1 ? ' mb-0' : ''}`} key={skill.label}>
                    <div className="label">
                      <span>{skill.label}</span>
                      <span>{skill.percent}%</span>
                    </div>
                    <div className="progress">
                      <div className="progress-bar" style={{ width: animateBars ? `${skill.percent}%` : '0%' }}></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="col-lg-6 reveal">
              <div className="timeline-card glass-card h-100">
                <p className="section-eyebrow">Experience</p>
                <h3 className="h4 mb-4">Career Timeline</h3>
                <div className="timeline">
                  {timelineItems.map((item) => (
                    <div className="timeline-item" key={item.title}>
                      <span className="period">
                        <i className="ri-calendar-line"></i> {item.period}
                      </span>
                      <h6 className="mb-1">{item.title}</h6>
                      {item.subtitle ? <p className="mb-0 text-light-emphasis">{item.subtitle}</p> : null}
                      {item.description ? <p className="mb-0">{item.description}</p> : null}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}