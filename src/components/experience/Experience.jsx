import React from 'react';
import { FaBriefcase } from 'react-icons/fa';
import { WORK_EXPERIENCE } from '../../data/portfolioData';
import './experience.css';

const Experience = () => {
  return (
    <section id="experience" className="section">
      <div className="container">
        <div className="section__header">
          <span className="section__eyebrow">Career</span>
          <h2 className="section__title">Work Experience</h2>
          <p className="section__subtitle">
            Enterprise software engineering, core banking systems, and full-stack product delivery.
          </p>
        </div>

        <div className="experience__timeline">
          {WORK_EXPERIENCE.map((job) => (
            <article className="experience__item" key={job.id}>
              <div className="experience__marker" aria-hidden="true">
                <FaBriefcase />
              </div>

              <div className="experience__card">
                <div className="experience__card-top">
                  <div>
                    <h3 className="experience__role">{job.role}</h3>
                    <p className="experience__company">{job.company}</p>
                  </div>
                  <span className="experience__period">{job.period}</span>
                </div>

                <ul className="experience__highlights">
                  {job.highlights.map((point, index) => (
                    <li key={index}>{point}</li>
                  ))}
                </ul>

                <ul className="experience__stack" aria-label="Technologies used">
                  {job.stack.map((tech) => (
                    <li className="experience__tag" key={tech}>
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
