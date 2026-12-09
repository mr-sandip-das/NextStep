import Navbar from "../../components/main/Navbar.jsx";
import Footer from "../../components/main/Footer.jsx";
import "../../styles/main/Contact.css";

function Contact() {
  return (
    <>
      <Navbar />

      <main className="contact">

        {/* ==================== HERO ==================== */}
        <section className="contact-hero">
          <div className="contact-hero__dots"></div>
          <div className="contact-hero__glow contact-hero__glow--one"></div>
          <div className="contact-hero__glow contact-hero__glow--two"></div>

          <div className="contact-container contact-hero__inner">
            <nav className="contact-crumb" aria-label="Breadcrumb">
              <a href="/">Home</a>
              <span>/</span>
              <strong>Contact Us</strong>
            </nav>

            <h1>
              Let’s Start a <span>Conversation</span>
            </h1>
            <p>
              Have a question about courses, payments or your account? Our
              friendly team is here to help you every step of the way.
            </p>
          </div>
        </section>

        {/* ==================== INFO CARDS ==================== */}
        <section className="contact-info">
          <div className="contact-container">
            <div className="contact-info__grid">

              <article className="contact-info__card">
                <span className="contact-info__icon contact-info__icon--blue">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></svg>
                </span>
                <h3>Visit Us</h3>
                <p>123 Learning Avenue, Knowledge Park, India</p>
              </article>

              <article className="contact-info__card">
                <span className="contact-info__icon contact-info__icon--amber">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" /></svg>
                </span>
                <h3>Call Us</h3>
                <p><a href="tel:+919876543210">+91 98765 43210</a></p>
                <small>Mon – Sat, 9 AM – 7 PM</small>
              </article>

              <article className="contact-info__card">
                <span className="contact-info__icon contact-info__icon--teal">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z M22 6l-10 7L2 6" /></svg>
                </span>
                <h3>Email Us</h3>
                <p><a href="mailto:support@nextstep.com">support@nextstep.com</a></p>
                <small>We reply within 24 hours</small>
              </article>

              <article className="contact-info__card">
                <span className="contact-info__icon contact-info__icon--purple">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z M12 6v6l4 2" /></svg>
                </span>
                <h3>Working Hours</h3>
                <p>Mon – Sat: 9:00 AM – 7:00 PM</p>
                <small>Sunday: Closed</small>
              </article>

            </div>
          </div>
        </section>

        {/* ==================== FORM + SIDE ==================== */}
        <section className="contact-main">
          <div className="contact-container contact-main__grid">

            {/* Form */}
            <div className="contact-form-card">
              <span className="contact-eyebrow">Send a Message</span>
              <h2 className="contact-title">We’d love to <span>hear from you</span></h2>
              <p className="contact-text">Fill in the form below and our team will get back to you shortly.</p>

              <form className="contact-form" action="/contact" method="post">

                <div className="contact-form__row">
                  <div className="contact-field">
                    <label htmlFor="cName">Full Name</label>
                    <input type="text" id="cName" name="name" placeholder="Your full name" autoComplete="name" required />
                  </div>
                  <div className="contact-field">
                    <label htmlFor="cEmail">Email Address</label>
                    <input type="email" id="cEmail" name="email" placeholder="you@example.com" autoComplete="email" required />
                  </div>
                </div>

                <div className="contact-form__row">
                  <div className="contact-field">
                    <label htmlFor="cPhone">Phone Number</label>
                    <input type="tel" id="cPhone" name="phone" placeholder="+91 98765 43210" autoComplete="tel" />
                  </div>
                  <div className="contact-field">
                    <label htmlFor="cSubject">Subject</label>
                    <select id="cSubject" name="subject" defaultValue="">
                      <option value="" disabled>Select a subject</option>
                      <option value="course">Course Enquiry</option>
                      <option value="payment">Payment & Refund</option>
                      <option value="account">Account Support</option>
                      <option value="partnership">Partnership</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                </div>

                <div className="contact-field">
                  <label htmlFor="cMessage">Your Message</label>
                  <textarea id="cMessage" name="message" rows="5" placeholder="Write your message here..." required></textarea>
                </div>

                <label className="contact-check">
                  <input type="checkbox" name="privacy" required />
                  <span>I agree to the <a href="/privacy-policy">Privacy Policy</a> and allow NextStep to contact me.</span>
                </label>

                <button type="submit" className="contact-btn">
                  Send Message
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" /></svg>
                </button>
              </form>
            </div>

            {/* Side */}
            <aside className="contact-side">

              <div className="contact-side__card">
                <span className="contact-side__circle"></span>
                <h3>Need quick help?</h3>
                <p>Chat with our support team or follow us for the latest updates, offers and study tips.</p>

                <a href="tel:+919876543210" className="contact-side__call">
                  <span>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" /></svg>
                  </span>
                  <div>
                    <small>Call us directly</small>
                    <strong>+91 98765 43210</strong>
                  </div>
                </a>

                <div className="contact-social">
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
                </div>
              </div>

              <div className="contact-map">
                <iframe
                  title="NextStep location"
                  src="https://maps.google.com/maps?q=New%20Delhi%20India&t=&z=11&ie=UTF8&iwloc=&output=embed"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>

            </aside>

          </div>
        </section>

        {/* ==================== FAQ ==================== */}
        <section className="contact-faq">
          <div className="contact-container">

            <div className="contact-heading">
              <span className="contact-eyebrow">FAQ</span>
              <h2 className="contact-title">Frequently asked <span>questions</span></h2>
              <p className="contact-text">Quick answers to the questions we hear the most.</p>
            </div>

            <div className="contact-faq__list">

              <details className="contact-faq__item" open>
                <summary>How do I enroll in a course?</summary>
                <p>Open any course page, click “Enroll Now”, complete the payment and the course appears instantly in your student dashboard.</p>
              </details>

              <details className="contact-faq__item">
                <summary>Can I get a refund if I change my mind?</summary>
                <p>Yes. If you are not satisfied you can request a refund within 7 days of purchase, as long as less than 20% of the course is completed.</p>
              </details>

              <details className="contact-faq__item">
                <summary>Do I receive a certificate after completing a course?</summary>
                <p>Absolutely. A verified certificate is issued automatically once you finish all lessons and pass the final assessment.</p>
              </details>

              <details className="contact-faq__item">
                <summary>How long can I access my courses?</summary>
                <p>You get lifetime access to every course you buy, including future updates and new lessons.</p>
              </details>

              <details className="contact-faq__item">
                <summary>How does the CV builder work?</summary>
                <p>Choose a template, fill in your details and download a professional CV in minutes. It is free for all registered students.</p>
              </details>

            </div>
          </div>
        </section>

      </main>

      <Footer />
    </>
  );
}

export default Contact;