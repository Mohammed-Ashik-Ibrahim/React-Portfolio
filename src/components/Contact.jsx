import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle } from 'lucide-react';

export default function Contact() {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    let tempErrors = {};
    if (!formState.name.trim()) tempErrors.name = 'Name is required';
    if (!formState.email.trim()) {
      tempErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formState.email)) {
      tempErrors.email = 'Email is invalid';
    }
    if (!formState.subject.trim()) tempErrors.subject = 'Subject is required';
    if (!formState.message.trim()) tempErrors.message = 'Message content is required';
    
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      // Form submission mock
      console.log('Form data:', formState);
      setSubmitted(true);
      setFormState({
        name: '',
        email: '',
        subject: '',
        message: ''
      });
      setTimeout(() => {
        setSubmitted(false);
      }, 5000);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormState({
      ...formState,
      [name]: value
    });
    // Clear error on change
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: ''
      });
    }
  };

  return (
    <section id="contact" className="section contact-section">
      <div className="container">
        <div className="section-title-wrapper">
          <span className="section-tag">Get In Touch</span>
          <h2 className="section-title">Contact <span>Me</span></h2>
        </div>

        <div className="grid-2">
          {/* Info Side */}
          <div className="contact-info-side">
            <h3 className="contact-subtitle">Let's Discuss Your Project</h3>
            <p className="contact-text">
              I am open to new opportunities, freelance contracts, or technical collaborations. If you want to build a secure Web API, migrate accounting schemas, or construct custom frontend SPAs, feel free to drop a message.
            </p>

            <div className="contact-details-list">
              <div className="contact-card glass-card">
                <Mail size={22} className="contact-card-icon" />
                <div className="contact-card-info">
                  <h4>Email</h4>
                  <a href="mailto:ashikibrahim974@gmail.com">ashikibrahim974@gmail.com</a>
                </div>
              </div>

              <div className="contact-card glass-card">
                <Phone size={22} className="contact-card-icon" />
                <div className="contact-card-info">
                  <h4>Phone Number</h4>
                  <a href="tel:+917010493172">+91 7010493172</a>
                </div>
              </div>

              <div className="contact-card glass-card">
                <MapPin size={22} className="contact-card-icon" />
                <div className="contact-card-info">
                  <h4>Location</h4>
                  <span>Tamil Nadu, India</span>
                </div>
              </div>
            </div>
          </div>

          {/* Form Side */}
          <div className="contact-form-side glass-card">
            {submitted ? (
              <div className="success-overlay animate-fade-in">
                <CheckCircle size={64} className="success-icon" />
                <h3>Message Sent Successfully!</h3>
                <p>Thank you for reaching out, Mohammed Ashik Ibrahim will get back to you shortly.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <div className="form-group">
                  <label htmlFor="name">Your Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formState.name}
                    onChange={handleChange}
                    className={errors.name ? 'input-error' : ''}
                    placeholder="John Doe"
                  />
                  {errors.name && <span className="error-text">{errors.name}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="email">Your Email</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formState.email}
                    onChange={handleChange}
                    className={errors.email ? 'input-error' : ''}
                    placeholder="john@example.com"
                  />
                  {errors.email && <span className="error-text">{errors.email}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="subject">Subject</label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formState.subject}
                    onChange={handleChange}
                    className={errors.subject ? 'input-error' : ''}
                    placeholder="Project Inquiry / Job Opportunity"
                  />
                  {errors.subject && <span className="error-text">{errors.subject}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="message">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    rows="5"
                    value={formState.message}
                    onChange={handleChange}
                    className={errors.message ? 'input-error' : ''}
                    placeholder="Hi Ashik, I would love to talk about..."
                  ></textarea>
                  {errors.message && <span className="error-text">{errors.message}</span>}
                </div>

                <button type="submit" className="btn btn-primary btn-submit">
                  Send Message <Send size={18} />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
