import React, { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
import { MdOutlineEmail } from 'react-icons/md';
import { BsLinkedin } from 'react-icons/bs';
import { PROFILE } from '../../data/portfolioData';
import './contact.css';

const Contact = () => {
  const [status, setStatus] = useState('idle');
  const formRef = useRef();

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus('sending');

    const serviceId =
      process.env.REACT_APP_EMAILJS_SERVICE_ID || 'service_k2qawqh';
    const templateId =
      process.env.REACT_APP_EMAILJS_TEMPLATE_ID || 'template_c6rkpn6';
    const publicKey =
      process.env.REACT_APP_EMAILJS_PUBLIC_KEY || 'X7K7ebhIeOy3YwHki';

    emailjs
      .sendForm(serviceId, templateId, formRef.current, publicKey)
      .then(
        () => {
          setStatus('success');
          e.target.reset();
        },
        () => {
          setStatus('error');
        }
      );
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="section__header">
          <span className="section__eyebrow">Connect</span>
          <h2 className="section__title">Contact Me</h2>
          <p className="section__subtitle">
            Open to full-stack software engineering roles, collaborations, and technical discussions.
          </p>
        </div>

        <div className="contact__grid">
          <div className="contact__options">
            <article className="contact__option">
              <span className="contact__option-icon" aria-hidden="true">
                <MdOutlineEmail />
              </span>
              <h3>Email</h3>
              <p className="contact__option-value">{PROFILE.email}</p>
              <a href={`mailto:${PROFILE.email}`} className="contact__option-link">
                Send an email
              </a>
            </article>

            <article className="contact__option">
              <span className="contact__option-icon" aria-hidden="true">
                <BsLinkedin />
              </span>
              <h3>LinkedIn</h3>
              <p className="contact__option-value">in/baskaranpirapanth</p>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="contact__option-link"
              >
                Connect on LinkedIn
              </a>
            </article>
          </div>

          <form ref={formRef} onSubmit={handleSubmit} className="contact__form">
            <div className="contact__field">
              <label htmlFor="contact-name">Full Name</label>
              <input
                id="contact-name"
                type="text"
                placeholder="Your Full Name"
                name="user_name"
                required
              />
            </div>

            <div className="contact__field">
              <label htmlFor="contact-email">Email Address</label>
              <input
                id="contact-email"
                type="email"
                placeholder="you@example.com"
                name="user_email"
                required
              />
            </div>

            <div className="contact__field">
              <label htmlFor="contact-message">Message</label>
              <textarea
                id="contact-message"
                placeholder="Tell me about your project or opportunity..."
                rows="6"
                name="message"
                required
              />
            </div>

            <div className="contact__form-footer">
              <button
                type="submit"
                className="btn btn-primary"
                disabled={status === 'sending'}
              >
                {status === 'sending' ? 'Sending...' : 'Send Message'}
              </button>

              {status === 'success' && (
                <p className="contact__feedback contact__feedback--success" role="status">
                  Thanks for reaching out! I&apos;ll reply as soon as possible.
                </p>
              )}

              {status === 'error' && (
                <p className="contact__feedback contact__feedback--error" role="alert">
                  Could not send right now. Please email me directly at{' '}
                  <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>.
                </p>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
