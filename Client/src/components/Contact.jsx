import React from 'react';
import useReveal from '../hooks/useReveal';
import './Contact.css';

const CONTACTS = [
  {
    icon: '✉️',
    label: 'Email',
    value: 'rameshmanohar2001m@gmail.com',
    href: 'mailto:rameshmanohar2001m@gmail.com',
  },
  {
    icon: '📞',
    label: 'Phone',
    value: '+91 7010251221',
    href: 'tel:7010251221',
  },
  {
    icon: '💼',
    label: 'LinkedIn',
    value: 'linkedin.com/in/ramesh-m',
    href: 'https://linkedin.com/in/ramesh-m-758a111aa/',
  },
  {
    icon: '🐙',
    label: 'GitHub',
    value: 'github.com/Rameshmanohar18',
    href: 'https://github.com/Rameshmanohar18',
  },
];

export default function Contact() {
  const { ref, visible } = useReveal();
  return (
    <section id="contact" className="contact-section">
      <div className="container">
        <div ref={ref}>
          <span className={`section-label reveal ${visible ? 'visible' : ''}`}>Reach Out</span>
          <h2 className={`section-title reveal ${visible ? 'visible' : ''}`}>Get In Touch</h2>
        </div>
        <div className="contact-grid">
          {CONTACTS.map((c, i) => (
            <ContactItem key={c.label} contact={c} delay={i * 80} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ContactItem({ contact, delay }) {
  const { ref, visible } = useReveal();
  return (
    <a
      ref={ref}
      href={contact.href}
      target={contact.href.startsWith('http') ? '_blank' : undefined}
      rel={contact.href.startsWith('http') ? 'noreferrer' : undefined}
      className={`contact-item reveal ${visible ? 'visible' : ''}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div className="contact-item__icon">{contact.icon}</div>
      <div>
        <div className="contact-item__label">{contact.label}</div>
        <div className="contact-item__value">{contact.value}</div>
      </div>
    </a>
  );
}
