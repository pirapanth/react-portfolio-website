import React from 'react';
import { BsLinkedin } from 'react-icons/bs';
import { FaGithub, FaEnvelope } from 'react-icons/fa';
import { PROFILE } from '../../data/portfolioData';
import './footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer__container">
        <a href="#home" className="footer__logo">
          {PROFILE.name}
        </a>

        <ul className="permalinks">
          <li>
            <a href="#home">Home</a>
          </li>
          <li>
            <a href="#about">About</a>
          </li>
          <li>
            <a href="#experience">Experience</a>
          </li>
          <li>
            <a href="#techskill">Skills</a>
          </li>
          <li>
            <a href="#project">Projects</a>
          </li>
          <li>
            <a href="#contact">Contact</a>
          </li>
        </ul>

        <div className="footer__socials" aria-label="Social media">
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
          >
            <BsLinkedin aria-hidden="true" />
          </a>
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
          >
            <FaGithub aria-hidden="true" />
          </a>
          <a href={`mailto:${PROFILE.email}`} aria-label="Email">
            <FaEnvelope aria-hidden="true" />
          </a>
        </div>

        <div className="footer__copyright">
          <small>&copy; {currentYear} {PROFILE.name}. All rights reserved.</small>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
