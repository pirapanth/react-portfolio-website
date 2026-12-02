import React from 'react';
import { FaGithub, FaExternalLinkAlt, FaShieldAlt } from 'react-icons/fa';
import { PROJECTS } from '../../data/portfolioData';
import './project.css';

const CricPassPreview = () => (
  <div className="cricpass-preview" aria-hidden="true">
    <div className="cricpass-preview__glow" />
    <div className="cricpass-preview__card">
      <div className="cricpass-preview__top">
        <span className="cricpass-preview__brand">
          <FaShieldAlt /> CricPass
        </span>
        <span className="cricpass-preview__status">Verified Player Pass</span>
      </div>
      <div className="cricpass-preview__rows">
        <div className="cricpass-preview__pill">NIC Identity Verification</div>
        <div className="cricpass-preview__pill">WhatsApp OTP (Baileys)</div>
        <div className="cricpass-preview__pill">14 / 30-Day Transfer Rules</div>
      </div>
    </div>
  </div>
);

const ProjectActions = ({ project }) => (
  <div className="project__actions">
    {project.repos.map((repo) => (
      <a
        key={repo.url}
        href={repo.url}
        target="_blank"
        rel="noreferrer"
        className="btn btn-ghost project__btn"
      >
        <FaGithub aria-hidden="true" />
        <span>{repo.label}</span>
      </a>
    ))}
    {project.liveUrl && (
      <a
        href={project.liveUrl}
        target="_blank"
        rel="noreferrer"
        className="btn btn-primary project__btn"
      >
        <FaExternalLinkAlt aria-hidden="true" />
        <span>Live Website</span>
      </a>
    )}
  </div>
);

const Project = () => {
  const featuredProject = PROJECTS.find((p) => p.featured);
  const otherProjects = PROJECTS.filter((p) => !p.featured);

  return (
    <section id="project" className="section">
      <div className="container">
        <div className="section__header">
          <span className="section__eyebrow">Portfolio</span>
          <h2 className="section__title">My Recent Projects</h2>
          <p className="section__subtitle">
            Selected full-stack platforms, web applications, and engineering projects.
          </p>
        </div>

        {featuredProject && (
          <article className="project__featured">
            <div className="project__featured-media">
              {featuredProject.img ? (
                <img
                  src={featuredProject.img}
                  alt={featuredProject.title}
                  loading="lazy"
                />
              ) : (
                <CricPassPreview />
              )}
            </div>

            <div className="project__featured-body">
              {featuredProject.badge && (
                <span className="project__featured-badge">{featuredProject.badge}</span>
              )}
              <h3>{featuredProject.title}</h3>
              <p className="project__description">{featuredProject.description}</p>

              <ul className="project__tech-list" aria-label="Technologies used">
                {featuredProject.technologies.map((tech) => (
                  <li className="project__tech-pill" key={tech}>
                    {tech}
                  </li>
                ))}
              </ul>

              <ProjectActions project={featuredProject} />
            </div>
          </article>
        )}

        <div className="project__grid">
          {otherProjects.map((pro) => (
            <article className="project__card" key={pro.id}>
              <div className="project__image-wrap">
                <img src={pro.img} alt={pro.title} loading="lazy" />
              </div>

              <div className="project__card-body">
                <h3>{pro.title}</h3>
                <p className="project__description">{pro.description}</p>

                <ul className="project__tech-list" aria-label="Technologies used">
                  {pro.technologies.map((tech) => (
                    <li className="project__tech-pill" key={tech}>
                      {tech}
                    </li>
                  ))}
                </ul>

                <ProjectActions project={pro} />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Project;
