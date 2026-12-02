import React from 'react';
import {
  FiLayout,
  FiServer,
  FiDatabase,
  FiCode,
  FiTool,
  FiMonitor,
} from 'react-icons/fi';
import { TECHNICAL_SKILLS } from '../../data/portfolioData';
import './techskill.css';

const CATEGORY_ICONS = {
  frontend: FiLayout,
  backend: FiServer,
  databases: FiDatabase,
  languages: FiCode,
  devops: FiTool,
  systems: FiMonitor,
};

const Techskill = () => {
  return (
    <section id="techskill" className="section">
      <div className="container">
        <div className="section__header">
          <span className="section__eyebrow">Capabilities</span>
          <h2 className="section__title">Technical Skills</h2>
          <p className="section__subtitle">
            Technologies, frameworks, databases, and engineering tools across my stack.
          </p>
        </div>

        <div className="skills__grid">
          {TECHNICAL_SKILLS.map((group) => {
            const Icon = CATEGORY_ICONS[group.id] || FiCode;
            return (
              <article className="skills__card" key={group.id}>
                <div className="skills__card-header">
                  <span className="skills__card-icon" aria-hidden="true">
                    <Icon />
                  </span>
                  <h3>{group.category}</h3>
                </div>

                <ul className="skills__list">
                  {group.skills.map((skill) => (
                    <li className="skills__item" key={skill}>
                      {skill}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Techskill;
