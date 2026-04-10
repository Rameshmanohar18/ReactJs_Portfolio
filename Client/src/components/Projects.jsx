import React from 'react';
import useReveal from '../hooks/useReveal';
import './Projects.css';

const PROJECTS = [
  {
    icon: '🎰',
    name: 'House of Plinko',
    accent: 'green',
    methodology: 'Scrum · Agile',
    description:
      'A real-time crypto gaming platform where users deposit cryptocurrencies and play Plinko to earn rewards, withdrawable directly to their wallet. Game state is powered by Socket.io for instant low-latency updates. Supports multi-chain deposits and withdrawals (ETH, BNB, MATIC). Users select their coin and betting amount before playing — rewards are distributed in the same crypto bet. An admin panel manages betting plans, fee percentages, and platform configurations.',
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Solidity', 'Socket.io', 'ETH', 'BNB', 'MATIC'],
  },
  {
    icon: '🖼️',
    name: 'WOR-NFT',
    accent: 'purple',
    methodology: null,
    description:
      'A scalable NFT marketplace built on MERN stack and Web3.js. Features MetaMask wallet authentication, smart contract integration, and real-time blockchain transactions. Designed with optimized UI performance and seamless wallet interaction for buying, selling, and trading NFTs on-chain.',
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Web3.js', 'MetaMask', 'Smart Contracts'],
  },
{
    icon: '🖼️',
    name: 'LIVE SCORES',
    accent: 'white',
    methodology: null,
    description:
      'A scalable NFT marketplace built on MERN stack and Web3.js. Features MetaMask wallet authentication, smart contract integration, and real-time blockchain transactions. Designed with optimized UI performance and seamless wallet interaction for buying, selling, and trading NFTs on-chain.'
      
      
      
      
      
      ,
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Web3.js', 'MetaMask', 'Smart Contracts'],
  },





];

export default function Projects() {

  const { ref, visible } = useReveal();
  
  return (
    <section id="projects" className="projects-section">
      <div className="container">
        <div ref={ref}>
          <span className={`section-label reveal ${visible ? 'visible' : ''}`}>Work</span>
          <h2 className={`section-title reveal ${visible ? 'visible' : ''}`}>Featured Projects</h2>
        </div>
        <div className="projects-grid">
          {PROJECTS.map((project, i) => (
            <ProjectCard key={project.name} 
            project={project} 
            delay={i * 130} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ project, delay }) {
  const { ref, visible } = useReveal();
  return (
    <div
      ref={ref}
      className={`project-card project-card--${project.accent} reveal ${visible ? 'visible' : ''}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div className={`project-card__icon project-card__icon--${project.accent}`}>
        {project.icon}
      </div>
      <h3 className="project-card__name">{project.name}</h3>
      {project.methodology && (
        <p className="project-card__method">⚙ Methodology: {project.methodology}</p>
      )}
      <p className="project-card__desc">{project.description}</p>
      <div className="project-card__tags">
        {project.tech.map((t) => (
          <span key={t} className={`tag tag-${project.accent}`}>
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}
