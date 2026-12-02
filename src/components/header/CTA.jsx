import React from 'react';
import { FiDownload, FiArrowRight } from 'react-icons/fi';
import CV from '../../assets/_Baskaran Pirapanth_( Full‑Stack Developer  ).pdf';

const CTA = () => {
  return (
    <div className="cta">
      <a href={CV} download className="btn">
        <FiDownload aria-hidden="true" />
        <span>Download CV</span>
      </a>
      <a href="#contact" className="btn btn-primary">
        <span>Contact Me</span>
        <FiArrowRight aria-hidden="true" />
      </a>
    </div>
  );
};

export default CTA;
