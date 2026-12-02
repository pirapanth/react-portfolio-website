import React from 'react';
import { BsLinkedin } from 'react-icons/bs';
import { FaGithub, FaEnvelope } from 'react-icons/fa';
import { PROFILE } from '../../data/portfolioData';

const HeaderSocials = () => {
  return (
    <div className="header__socials" aria-label="Social links">
      <a
        href={PROFILE.linkedin}
        target="_blank"
        rel="noreferrer"
        aria-label="LinkedIn profile"
        title="LinkedIn"
      >
        <BsLinkedin aria-hidden="true" />
      </a>
      <a
        href={PROFILE.github}
        target="_blank"
        rel="noreferrer"
        aria-label="GitHub profile"
        title="GitHub"
      >
        <FaGithub aria-hidden="true" />
      </a>
      <a
        href={`mailto:${PROFILE.email}`}
        aria-label="Send email"
        title="Email"
      >
        <FaEnvelope aria-hidden="true" />
      </a>
    </div>
  );
};

export default HeaderSocials;
