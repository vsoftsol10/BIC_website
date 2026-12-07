import { Link } from 'react-router-dom';
import { footerLinks } from '../../data/navLinks';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__cols">
        <div>
          <h4>Explore</h4>
          {footerLinks.explore.map((l) => (
            <Link key={l.to} to={l.to}>{l.label}</Link>
          ))}
        </div>
        <div>
          <h4>Legal</h4>
          {footerLinks.legal.map((l) => (
            <Link key={l.to} to={l.to}>{l.label}</Link>
          ))}
        </div>
        <div>
          <h4>Contact</h4>
          <a href="tel:+919566941338">+91 95669 41338</a>
          <a href="mailto:baraniinfratech@gmail.com">baraniinfratech@gmail.com</a>
        </div>
      </div>
      <p className="footer__copy">&copy; {new Date().getFullYear()} Barani Group. All Rights Reserved.</p>
    </footer>
  );
}
