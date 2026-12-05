import "../../styles/admin/Footer.css";

function Footer() {
  return (
    <footer className="admin-footer">
      <p className="admin-footer__copy">
        © 2026 <strong>NextStep</strong> Admin Panel. All rights reserved.
      </p>

      <ul className="admin-footer__links">
        <li><a href="/admin/support">Support</a></li>
        <li><a href="/privacy-policy">Privacy Policy</a></li>
        <li><a href="/terms">Terms of Service</a></li>
        <li><span className="admin-footer__version">v1.0.0</span></li>
      </ul>
    </footer>
  );
}

export default Footer;