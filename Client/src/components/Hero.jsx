import React from 'react';
import './Hero.css';

const STATS = [
  { num: '2+', label: 'Years Exp' },
  { num: '30%', label: 'Dev Efficiency ↑' },
  { num: '35%', label: 'Load Time ↓' },
  { num: '25%', label: 'API Speed ↑' },
];

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero__bg" />
      <div className="hero__grid" />
      <div className="hero__content">
        <div className="hero__tag">👋 Available for opportunities</div>
        <h1 className="hero__name">
          Ramesh <span></span>
        </h1>
        <p className="hero__role">// Full Stack Developer · MERN Stack · Web3</p>
        <p className="hero__desc">
          Result-driven developer with 2+ years building scalable, high-performance
          web applications. Specialized in MERN stack, real-time systems, and
          blockchain integrations.
        </p>
        <div className="hero__cta">
          <a href="#projects" className="btn btn-primary">
            View Projects →
          </a>
          <a href="#contact" className="btn btn-outline">
            Get In Touch
          </a>
        </div>

        <div className="hero__stats">
          {STATS.map((s) => (
            <div className="hero__stat" key={s.label}>
              <div className="hero__stat-num">{s.num}</div>
              <div className="hero__stat-label">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
