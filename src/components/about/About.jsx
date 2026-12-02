import React from 'react';
import { FaGraduationCap } from 'react-icons/fa';
import ME from '../../assets/pic.jpg';
import { EDUCATION, PROFILE, SOFT_SKILLS } from '../../data/portfolioData';
import './about.css';

const About = () => {
  return (
    <section id="about" className="section">
      <div className="container">
        <div className="section__header">
          <span className="section__eyebrow">Profile</span>
          <h2 className="section__title">About Me</h2>
          <p className="section__subtitle">
            Background, academic foundation, and engineering mindset.
          </p>
        </div>

        <div className="about__grid">
          <div className="about__media">
            <div className="about__photo-frame">
              <img
                src={ME}
                alt={`${PROFILE.name} — ${PROFILE.role}`}
                className="about__photo"
              />
            </div>
          </div>

          <div className="about__body">
            <p className="about__summary">{PROFILE.summary}</p>

            <div className="about__education">
              <h3 className="about__subheading">
                <FaGraduationCap aria-hidden="true" />
                <span>Education</span>
              </h3>
              <div className="about__edu-grid">
                {EDUCATION.map((edu) => (
                  <article className="about__edu-card" key={edu.id}>
                    <span className="about__edu-period">{edu.period}</span>
                    <h4>{edu.degree}</h4>
                    <p>{edu.institution}</p>
                  </article>
                ))}
              </div>
            </div>

            <div className="about__softskills">
              <h3 className="about__subheading">Core Strengths</h3>
              <ul className="about__pill-list">
                {SOFT_SKILLS.map((skill) => (
                  <li className="about__pill" key={skill}>
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
