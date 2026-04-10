import React from 'react';
import useReveal from '../hooks/useReveal';
import './Education.css';

const EDUCATION = [
  {
    degree: 'Master of Computer Applications (MCA)',
    school: 'KLN College of Engineering',
    cgpa: '7.8',
    period: '2021 – 2023',
  },
  {
    degree: 'Bachelor of Computer Applications (BCA)',
    school: 'Thiagarajar College',
    cgpa: '8.59',
    period: '2018 – 2021',
  },
];

const CERTIFICATIONS = [
  {
    icon: '🏅',
    name: 'IBM Developer Skills Certificate',
    issuer: 'MERN Full Stack Development',
    period: 'Sep 2025 – Mar 2026',
  },
];

export default function Education() {
  const { ref, visible } = useReveal();
  return (
    <section id="education" className="education-section">
      <div className="container">
        <div ref={ref}>
          <span className={`section-label reveal ${visible ? 'visible' : ''}`}>Academia</span>
          <h2 className={`section-title reveal ${visible ? 'visible' : ''}`}>Education</h2>
        </div>

        <div className="edu-grid">
          {EDUCATION.map((edu, i) => (
            <EduCard key={edu.degree} edu={edu} delay={i * 100} />
          ))}
        </div>

        <CertSection />
      </div>
    </section>
  );
}

function EduCard({ edu, delay }) {
  const { ref, visible } = useReveal();
  return (
    <div
      ref={ref}
      className={`edu-card reveal ${visible ? 'visible' : ''}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div className="edu-card__degree">{edu.degree}</div>
      <div className="edu-card__school">{edu.school}</div>
      <div className="edu-card__meta">
        <span className="edu-badge">CGPA: {edu.cgpa}</span>
        <span className="edu-badge">{edu.period}</span>
      </div>
    </div>
  );
}

function CertSection() {
  const { ref, visible } = useReveal();
  return (
    <div className="cert-section" ref={ref}>
      <span className={`section-label reveal ${visible ? 'visible' : ''}`} style={{ marginTop: '3rem', display: 'block' }}>
        Credentials
      </span>
      <h3 className={`section-title reveal ${visible ? 'visible' : ''}`} style={{ fontSize: '1.6rem' }}>
        Certifications
      </h3>
      <div className="cert-list">
        {CERTIFICATIONS.map((cert) => (
          <CertCard key={cert.name} cert={cert} />
        ))}
      </div>
    </div>
  );
}

function CertCard({ cert }) {
  const { ref, visible } = useReveal();
  return (
    <div ref={ref} className={`cert-card reveal ${visible ? 'visible' : ''}`}>
      <div className="cert-card__icon">{cert.icon}</div>
      <div>
        <div className="cert-card__name">{cert.name}</div>
        <div className="cert-card__issuer">
          {cert.issuer} · {cert.period}
        </div>
      </div>
    </div>
  );
}
