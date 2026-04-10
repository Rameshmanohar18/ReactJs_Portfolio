import React from 'react';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <p className="footer__text">
        Designed &amp; built with ♥ &nbsp;·&nbsp; Ramesh M &nbsp;·&nbsp; Chennai, Tamil Nadu
      </p>
      <p className="footer__copy">© {new Date().getFullYear()} All rights reserved.</p>
    </footer>
  );
}
