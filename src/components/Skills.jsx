import React from 'react';
import { Database, Code, ShieldCheck, Cpu } from 'lucide-react';

export default function Skills() {
  const skillCategories = [
    {
      title: 'Languages & Databases',
      icon: <Database size={24} />,
      skills: [
        { name: 'C#', level: 90 },
        { name: 'SQL / T-SQL', level: 85 },
        { name: 'Microsoft SQL Server', level: 85 },
        { name: 'JavaScript', level: 85 }
      ]
    },
    {
      title: 'Frameworks & Web APIs',
      icon: <Cpu size={24} />,
      skills: [
        { name: '.NET Core', level: 85 },
        { name: 'ASP.NET Web Forms', level: 90 },
        { name: 'Entity Framework', level: 85 },
        { name: 'REST APIs & LINQ', level: 85 }
      ]
    },
    {
      title: 'Frontend Development',
      icon: <Code size={24} />,
      skills: [
        { name: 'ReactJS', level: 75 },
        { name: 'jQuery', level: 90 },
        { name: 'HTML5 & CSS3', level: 90 },
        { name: 'Responsive Web Design', level: 85 }
      ]
    },
    {
      title: 'Architecture & Security',
      icon: <ShieldCheck size={24} />,
      skills: [
        { name: 'JWT Authentication', level: 90 },
        { name: 'Role-Based Access Control', level: 90 },
        { name: 'N-Tier Architecture / Design Pattern', level: 85 },
        { name: 'GitLab / JIRA / Agile', level: 90 }
      ]
    }
  ];

  return (
    <section id="skills" className="section skills-section">
      <div className="container">
        <div className="section-title-wrapper">
          <span className="section-tag">Tech Stack</span>
          <h2 className="section-title">Professional <span>Skills</span></h2>
        </div>

        <div className="grid-2">
          {skillCategories.map((category, index) => (
            <div key={index} className="glass-card skill-category-card">
              <div className="skill-category-header">
                <div className="skill-category-icon-wrapper">
                  {category.icon}
                </div>
                <h3>{category.title}</h3>
              </div>

              <div className="skills-list">
                {category.skills.map((skill, sIndex) => (
                  <div key={sIndex} className="skill-item">
                    <div className="skill-info">
                      <span className="skill-name">{skill.name}</span>
                      <span className="skill-percentage">{skill.level}%</span>
                    </div>
                    <div className="skill-bar-container">
                      <div 
                        className="skill-bar-fill" 
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
