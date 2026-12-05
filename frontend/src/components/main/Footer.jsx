import "../../styles/main/Footer.css";

function Footer() {
  return (
    <footer className="footer">

      {/* ==================== NEWSLETTER CARD ==================== */}
      <div className="footer__top">
        <div className="footer__container">
          <div className="footer__newsletter">
            <div className="footer__newsletter-circle footer__newsletter-circle--one"></div>
            <div className="footer__newsletter-circle footer__newsletter-circle--two"></div>

            <div className="footer__newsletter-text">
              <span className="footer__newsletter-badge">Newsletter</span>
              <h3>Stay ahead with NextStep</h3>
              <p>Get new courses, exclusive offers and study tips delivered to your inbox.</p>
            </div>

            <form className="footer__newsletter-form" action="/subscribe" method="post">
              <input
                type="email"
                name="email"
                placeholder="Enter your email address"
                aria-label="Email address"
                required
              />
              <button type="submit">
                Subscribe
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" />
                </svg>
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* ==================== MAIN FOOTER ==================== */}
      <div className="footer__dark">
        <div className="footer__glow footer__glow--one"></div>
        <div className="footer__glow footer__glow--two"></div>

        <div className="footer__container footer__grid">

          {/* ---- Brand ---- */}
          <div className="footer__col footer__brand">
            <a href="/" className="footer__logo">
              <img src="/nextstep_new_logo.png" alt="NextStep logo" />
            </a>
            <p className="footer__about">
              NextStep is a smart educational platform that helps students learn
              new skills, explore top courses, build professional CVs and
              prepare for a brighter future.
            </p>

            <div className="footer__social">
              <a href="https://facebook.com" aria-label="Facebook" target="_blank" rel="noreferrer">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" /></svg>
              </a>
              <a href="https://instagram.com" aria-label="Instagram" target="_blank" rel="noreferrer">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" y1="6.5" x2="17.51" y2="6.5" /></svg>
              </a>
              <a href="https://linkedin.com" aria-label="LinkedIn" target="_blank" rel="noreferrer">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" /><rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" /></svg>
              </a>
              <a href="https://youtube.com" aria-label="YouTube" target="_blank" rel="noreferrer">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" /><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" /></svg>
              </a>
              <a href="https://twitter.com" aria-label="Twitter" target="_blank" rel="noreferrer">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z" /></svg>
              </a>
            </div>
          </div>

          {/* ---- Quick Links ---- */}
          <div className="footer__col">
            <h4 className="footer__title">Quick Links</h4>
            <ul className="footer__links">
              <li><a href="/">Home</a></li>
              <li><a href="/about">About Us</a></li>
              <li><a href="/course">All Courses</a></li>
              <li><a href="/category">Categories</a></li>
              <li><a href="/create-cv">Create CV</a></li>
              <li><a href="/contact">Contact Us</a></li>
            </ul>
          </div>

          {/* ---- Categories ---- */}
          <div className="footer__col">
            <h4 className="footer__title">Top Categories</h4>
            <ul className="footer__links">
              <li><a href="/category/web-development">Web Development</a></li>
              <li><a href="/category/data-science">Data Science</a></li>
              <li><a href="/category/design">UI/UX Design</a></li>
              <li><a href="/category/marketing">Digital Marketing</a></li>
              <li><a href="/category/business">Business</a></li>
              <li><a href="/category/exam-preparation">Exam Preparation</a></li>
            </ul>
          </div>

          {/* ---- Contact ---- */}
          <div className="footer__col">
            <h4 className="footer__title">Get In Touch</h4>
            <ul className="footer__contact">
              <li>
                <span className="footer__contact-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></svg>
                </span>
                <span>
                  <small>Address</small>
                  123 Learning Avenue, Knowledge Park, India
                </span>
              </li>
              <li>
                <span className="footer__contact-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" /></svg>
                </span>
                <span>
                  <small>Phone</small>
                  <a href="tel:+919876543210">+91 98765 43210</a>
                </span>
              </li>
              <li>
                <span className="footer__contact-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z" /><polyline points="22,6 12,13 2,6" /></svg>
                </span>
                <span>
                  <small>Email</small>
                  <a href="mailto:support@nextstep.com">support@nextstep.com</a>
                </span>
              </li>
            </ul>
          </div>

        </div>

        {/* ---- Bottom bar ---- */}
        <div className="footer__container">
          <div className="footer__bottom">
            <p className="footer__copy">© 2026 NextStep. All rights reserved.</p>

            <ul className="footer__legal">
              <li><a href="/privacy-policy">Privacy Policy</a></li>
              <li><a href="/terms">Terms of Service</a></li>
              <li><a href="/cookies">Cookie Policy</a></li>
            </ul>

            <a href="#" className="footer__top-btn" aria-label="Back to top">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 19V5M5 12l7-7 7 7" /></svg>
            </a>
          </div>
        </div>
      </div>

    </footer>
  );
}

export default Footer;