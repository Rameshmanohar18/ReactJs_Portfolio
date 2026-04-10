import React from 'react';
import useReveal from '../hooks/useReveal';
import './Skills.css';

const SKILLS = [
  {
    category: 'Languages',
    items: ['JavaScript (ES6+)', 'TypeScript', 'HTML5', 'CSS3'],
  },
  {
    category: 'Frontend',
    items: ['React.js', 'Redux Toolkit', 'Tailwind CSS', 'Material UI'],
  },
  {
    category: 'Backend',
    items: ['Node.js', 'Express.js', 'Socket.io'],
  },
  {
    category: 'Database',
    items: ['MongoDB', 'MySQL', 'Firebase'],
  },
  {
    category: 'Tools',
    items: ['Git', 'GitHub', 'Postman', 'Jira', 'VS Code'],
  },
  {
    category: 'Testing & Build',
    items: ['Vitest', 'Webpack', 'ESLint', 'Prettier', 'Unit Testing'],
  },
  {
    category: 'API Integration',
    items: ['Axios', 'REST API'],
  },
];

export default function Skills() {
  const { ref, visible } = useReveal();

  return (
    <section id="skills" className="skills-section">
      <div className="container">
        <span className={`section-label reveal ${visible ? 'visible' : ''}`} ref={ref}>
          Expertise
        </span>
        <h2 className={`section-title reveal ${visible ? 'visible' : ''}`}>
          Technical Skills
        </h2>
        <div className="skills-grid">
          {SKILLS.map((skill, i) => (
            <SkillCard key={skill.category} skill={skill} delay={i * 80} />
          ))}
        </div>
      </div>
    </section>
  );
}

function SkillCard({ skill, delay }) {
  const { ref, visible } = useReveal();
  return (
    <div
      ref={ref}
      className={`skill-card reveal ${visible ? 'visible' : ''}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div className="skill-card__cat">{skill.category}</div>
      <div className="skill-card__tags">
        {skill.items.map((item) => (
          <span key={item} className="tag">
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
