import React, { useState } from 'react';
import { Briefcase, Building, Layers, CheckCircle2 } from 'lucide-react';

export default function Projects() {
  const [activeTab, setActiveTab] = useState(0);

  const projects = [
    {
      title: 'Denali Web – Accounting Software',
      role: 'Junior Software Developer',
      company: 'ISC Global Solutions',
      duration: 'August 2023 – Present',
      description: 'A full-featured, multi-tier web-based ERP and accounting platform designed to streamline financial workflows for small to mid-sized businesses.',
      tags: ['C#', 'ASP.NET Web Forms', 'Microsoft SQL Server', 'Stored Procedures', 'N-Tier Architecture', 'PDF Generation'],
      highlights: [
        'Developed and supported core ERP modules including General Ledger, Accounts Payable/Receivable, Inventory tracking, and Sales/Purchase Orders.',
        'Engineered a scalable, multi-tier architecture tailored for business processes, significantly reducing manual ledger management and human accounting effort.',
        'Designed and implemented a highly configurable Approval Management Workflow enabling multi-level status approvals and transaction tracking.',
        'Built and integrated dynamic Invoice and Quote Email Delivery system with background PDF generation and automatic SMTP email notifications.',
        'Wrote and optimized complex backend database operations and stored procedures, enhancing transaction performance and query times.'
      ]
    },
    {
      title: 'Ticket Management System',
      role: 'Junior Software Developer',
      company: 'ISC Global Solutions',
      duration: 'August 2023 – Present',
      description: 'An internal support ticketing application built from scratch to manage system queries, bug reports, and customer service requests with automated routing.',
      tags: ['.NET Core Web API', 'Entity Framework', 'JWT Security', 'Repository Pattern', 'jQuery', 'CSS3', 'LINQ'],
      highlights: [
        'Designed the API structure from the ground up using ASP.NET Core Web API and the Repository Pattern for clean dependency decoupling.',
        'Implemented the full ticket life-cycle, including automatic creation, dynamic support assignment, escalation tiers, and real-time status updates.',
        'Integrated secure JWT-based authentication combined with Role-Based Access Control (RBAC) and system activity logs for auditing.',
        'Developed a highly interactive, responsive web frontend interface using jQuery, custom HTML5, and CSS3 grids.',
        'Authored robust unit tests and took an active role in weekly bug triage and Agile standups using JIRA for high-quality deployment cycles.'
      ]
    }
  ];

  return (
    <section id="projects" className="section projects-section">
      <div className="container">
        <div className="section-title-wrapper">
          <span className="section-tag">Work & Projects</span>
          <h2 className="section-title">My <span>Experience</span></h2>
        </div>

        <div className="experience-header glass-card">
          <div className="exp-info">
            <div className="exp-role-wrapper">
              <Briefcase className="exp-icon" size={24} />
              <div>
                <h3>Junior Software Developer</h3>
                <p className="exp-company-text">
                  <Building size={16} style={{ display: 'inline', verticalAlign: 'middle', marginRight: '4px' }} />
                  ISC Global Solutions
                </p>
              </div>
            </div>
            <div className="exp-duration">
              <span>August 2023 – Present</span>
            </div>
          </div>
          <p className="exp-intro">
            Currently working in an Agile/Scrum environment focusing on clean architecture, performance optimization, and translating complex business requirements into scalable software systems.
          </p>
        </div>

        {/* Project Selector Tabs */}
        <div className="project-tabs">
          {projects.map((proj, idx) => (
            <button
              key={idx}
              className={`project-tab-btn ${activeTab === idx ? 'active' : ''}`}
              onClick={() => setActiveTab(idx)}
            >
              <Layers size={18} style={{ marginRight: '6px' }} />
              {idx === 0 ? 'Denali Accounting Web' : 'Ticketing System API'}
            </button>
          ))}
        </div>

        {/* Active Project Card */}
        <div className="glass-card project-card animate-fade-in" key={activeTab}>
          <div className="project-card-header">
            <div>
              <span className="project-subtitle">{projects[activeTab].company}</span>
              <h3 className="project-title">{projects[activeTab].title}</h3>
            </div>
            <span className="project-badge">Active Role</span>
          </div>

          <p className="project-desc">{projects[activeTab].description}</p>

          <div className="project-highlights">
            <h4>Key Accomplishments & Features</h4>
            <ul>
              {projects[activeTab].highlights.map((item, index) => (
                <li key={index}>
                  <CheckCircle2 className="bullet-icon" size={18} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="project-tech-stack">
            <h4>Technologies Utilized</h4>
            <div className="tech-tags">
              {projects[activeTab].tags.map((tag, index) => (
                <span key={index} className="tech-tag">{tag}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
