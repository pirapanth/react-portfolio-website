import React from 'react';
import CTA from './CTA';
import HeaderSocials from './HeaderSocials';
import { PROFILE } from '../../data/portfolioData';
import './header.css';

const HIGHLIGHTS = [
  { value: '2+ Years', label: 'Full-Stack Engineering' },
  { value: 'FinTech & Banking', label: 'Enterprise Core Modules' },
  { value: 'Java · Angular · React · Node', label: 'Production Stack' },
];

const Header = () => {
  return (
    <section id="home" className="hero">
      <div className="container hero__container">
        <div className="hero__content">
          <span className="hero__badge">
            <span className="hero__badge-dot" aria-hidden="true" />
            {PROFILE.role}
          </span>

          <h1 className="hero__title">{PROFILE.name}</h1>

          <p className="hero__description">{PROFILE.headline}</p>

          <div className="hero__actions">
            <CTA />
            <HeaderSocials />
          </div>
        </div>

        <div className="hero__highlights" aria-label="Career highlights">
          {HIGHLIGHTS.map((item) => (
            <div className="hero__highlight-card" key={item.value}>
              <span className="hero__highlight-value">{item.value}</span>
              <span className="hero__highlight-label">{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Header;
