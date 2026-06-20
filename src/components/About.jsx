import React from 'react';
import { Calendar, Award, GraduationCap, MapPin, Globe } from 'lucide-react';

export default function About() {
  const timelineData = [
    {
      type: 'training',
      title: '.NET Full Stack Development',
      institution: 'Accord Info Matrix',
      year: '2023',
      description: 'Intense training on full-stack development, focus on C#, ASP.NET, Web APIs, Entity Framework, SQL Server, and frontend UI design.',
    },
    {
      type: 'education',
      title: 'Bachelor of Engineering (B.E.)',
      institution: 'Government College of Engineering',
      year: '2017 – 2020',
      description: 'Graduated with core analytical and structural training, establishing strong logic and problem-solving fundamentals.',
    },
    {
      type: 'education',
      title: 'Diploma in Civil Engineering',
      institution: 'Sankar Polytechnic College',
      year: '2013 – 2016',
      description: 'Learnt project execution, planning, and basic technical design principles.',
    },
    {
      type: 'education',
      title: 'SSLC',
      institution: 'Saratha Matriculation School',
      year: '2013',
      description: 'Completed secondary school education with high performance.',
    }
  ];

  return (
    <section id="about" className="section about-section">
      <div className="container">
        <div className="section-title-wrapper">
          <span className="section-tag">About Me</span>
          <h2 className="section-title">My <span>Background</span></h2>
        </div>

        <div className="grid-2">
          {/* Bio Info */}
          <div className="about-bio-content">
            <h3 className="about-subtitle">Who I Am</h3>
            <p className="about-text">
              I am a passionate <strong>Software Developer</strong> with over 2.8 years of hands-on experience building, scaling, and maintaining database-driven web applications. My path is driven by structured problem-solving, turning complex business workflows (like ERP modules, approvals, and transaction tracking) into clean, high-performance web systems.
            </p>
            <p className="about-text">
              I specialize in combining the stability of backend technologies like <strong>C# ASP.NET Core</strong> with modern, highly responsive frontend layers like <strong>ReactJS</strong> and <strong>jQuery</strong>. I excel in database design and stored procedure optimization within <strong>Microsoft SQL Server</strong>, ensuring fast queries and data integrity.
            </p>

            <div className="about-details-grid">
              <div className="about-detail-item">
                <MapPin size={20} className="detail-icon" />
                <div>
                  <div className="detail-label">Location</div>
                  <div className="detail-value">Tamil Nadu, India</div>
                </div>
              </div>
              <div className="about-detail-item">
                <Globe size={20} className="detail-icon" />
                <div>
                  <div className="detail-label">Languages</div>
                  <div className="detail-value">English (Professional) | Tamil (Native)</div>
                </div>
              </div>
            </div>

            <div className="glass-card cert-card">
              <div className="cert-header">
                <Award className="cert-icon" size={24} />
                <div>
                  <h4>Full Stack Training Certificate</h4>
                  <p>Accord Info Matrix, 2023</p>
                </div>
              </div>
              <p className="cert-desc">
                Completed professional-level training specializing in .NET core ecosystem, Object-Oriented Programming (OOP) in C#, Entity Framework Core, SQL Server triggers/procedures, and building dynamic interactive SPAs.
              </p>
            </div>
          </div>

          {/* Timeline */}
          <div className="about-timeline-content">
            <h3 className="about-subtitle">Education & Training</h3>
            <div className="timeline-container">
              {timelineData.map((item, index) => (
                <div key={index} className="timeline-item">
                  <div className="timeline-dot">
                    {item.type === 'training' ? <Award size={14} /> : <GraduationCap size={14} />}
                  </div>
                  <div className="timeline-content-card glass-card">
                    <div className="timeline-meta">
                      <span className="timeline-year">
                        <Calendar size={12} style={{ marginRight: '4px' }} /> {item.year}
                      </span>
                      <span className={`timeline-tag ${item.type}`}>
                        {item.type === 'training' ? 'Certification' : 'Degree'}
                      </span>
                    </div>
                    <h4 className="timeline-title">{item.title}</h4>
                    <p className="timeline-inst">{item.institution}</p>
                    <p className="timeline-desc">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
