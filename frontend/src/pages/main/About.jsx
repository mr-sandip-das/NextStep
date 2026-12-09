import Navbar from "../../components/main/Navbar.jsx";
import Footer from "../../components/main/Footer.jsx";
import "../../styles/main/About.css";

function About() {
  return (
    <>
      <Navbar />

      <main className="about">

        {/* ==================== HERO ==================== */}
        <section className="about-hero">
          <div className="about-hero__dots"></div>
          <div className="about-hero__glow about-hero__glow--one"></div>
          <div className="about-hero__glow about-hero__glow--two"></div>

          <div className="about-container about-hero__inner">

            <div className="about-hero__content">
              <nav className="about-crumb" aria-label="Breadcrumb">
                <a href="/">Home</a>
                <span>/</span>
                <strong>About Us</strong>
              </nav>

              <h1>
                Empowering Students to Take Their <span>Next Step</span>
              </h1>

              <p>
                NextStep is an educational management platform that connects
                students with expert instructors, quality courses and career
                tools, so every learner can move confidently toward their goals.
              </p>

              <div className="about-hero__actions">
                <a href="/course" className="about-btn about-btn--accent">
                  Explore Courses
                  <span className="about-btn__arrow">→</span>
                </a>
                <a href="/contact" className="about-btn about-btn--glass">Contact Us</a>
              </div>
            </div>

            <div className="about-hero__visual">
              <div className="about-hero__img about-hero__img--main">
                <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1000&q=80" alt="Students learning together" />
              </div>
              <div className="about-hero__img about-hero__img--small">
                <img src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=700&q=80" alt="Classroom session" />
              </div>
              <div className="about-hero__badge">
                <span className="about-hero__badge-icon">★</span>
                <div>
                  <strong>10+ Years</strong>
                  <small>of educational excellence</small>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* ==================== STATS ==================== */}
        <section className="about-stats">
          <div className="about-container">
            <div className="about-stats__card">
              <div className="about-stat">
                <strong>50K+</strong>
                <span>Active Students</span>
              </div>
              <div className="about-stat">
                <strong>200+</strong>
                <span>Expert Courses</span>
              </div>
              <div className="about-stat">
                <strong>120+</strong>
                <span>Industry Mentors</span>
              </div>
              <div className="about-stat">
                <strong>95%</strong>
                <span>Success Rate</span>
              </div>
            </div>
          </div>
        </section>

        {/* ==================== OUR STORY ==================== */}
        <section className="about-section about-story">
          <div className="about-container about-story__grid">

            <div className="about-story__visual">
              <div className="about-story__img about-story__img--main">
                <img src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1000&q=80" alt="Team collaboration" />
              </div>
              <div className="about-story__img about-story__img--small">
                <img src="https://images.unsplash.com/photo-1571260899304-425eee4c7efc?auto=format&fit=crop&w=700&q=80" alt="Students studying" />
              </div>
              <div className="about-story__tag">
                <strong>2019</strong>
                <span>Founded with a big dream</span>
              </div>
            </div>

            <div className="about-story__content">
              <span className="about-eyebrow">Our Story</span>
              <h2 className="about-title">Built by educators, designed for <span>every student</span></h2>
              <p className="about-text">
                NextStep started with a simple idea: quality education should
                not depend on where you live or what you can afford. Today we
                bring together passionate mentors, practical courses and smart
                tools in one place.
              </p>
              <p className="about-text about-story__second">
                From your first lesson to your first job, we stay beside you,
                with live classes, hands-on projects, certificates and a
                built-in CV builder.
              </p>

              <ul className="about-checks">
                <li>
                  <span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6L9 17l-5-5" /></svg></span>
                  Industry-aligned, job-ready curriculum
                </li>
                <li>
                  <span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6L9 17l-5-5" /></svg></span>
                  Live and recorded classes, learn at your pace
                </li>
                <li>
                  <span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6L9 17l-5-5" /></svg></span>
                  Built-in CV builder and career guidance
                </li>
                <li>
                  <span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6L9 17l-5-5" /></svg></span>
                  Certificates recognised by employers
                </li>
              </ul>

              <a href="/register?role=student" className="about-btn about-btn--primary">
                Join NextStep
                <span className="about-btn__arrow">→</span>
              </a>
            </div>

          </div>
        </section>

        {/* ==================== MISSION / VISION / VALUES ==================== */}
        <section className="about-section about-values">
          <div className="about-container">

            <div className="about-heading">
              <span className="about-eyebrow">What Drives Us</span>
              <h2 className="about-title">Our Mission, Vision & <span>Values</span></h2>
              <p className="about-text">The principles that guide everything we build and teach.</p>
            </div>

            <div className="about-values__grid">

              <article className="about-value about-value--blue">
                <span className="about-value__icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><circle cx="12" cy="12" r="6" /><circle cx="12" cy="12" r="2" /></svg>
                </span>
                <h3>Our Mission</h3>
                <p>To make quality education accessible, affordable and engaging for every student across the country.</p>
              </article>

              <article className="about-value about-value--amber">
                <span className="about-value__icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" /><circle cx="12" cy="12" r="3" /></svg>
                </span>
                <h3>Our Vision</h3>
                <p>To become the most trusted learning platform that turns ambition into real achievement.</p>
              </article>

              <article className="about-value about-value--teal">
                <span className="about-value__icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" /></svg>
                </span>
                <h3>Our Values</h3>
                <p>Integrity, curiosity, inclusivity and a relentless focus on the success of every learner.</p>
              </article>

            </div>
          </div>
        </section>

        {/* ==================== WHY CHOOSE US ==================== */}
        <section className="about-section about-why">
          <div className="about-why__glow about-why__glow--one"></div>
          <div className="about-why__glow about-why__glow--two"></div>

          <div className="about-container about-why__inner">

            <div className="about-heading about-heading--light">
              <span className="about-eyebrow">Why NextStep</span>
              <h2 className="about-title">Everything you need to <span>grow faster</span></h2>
              <p className="about-text">Powerful features designed to help you learn, practise and get hired.</p>
            </div>

            <div className="about-why__grid">

              <article className="about-feature">
                <span className="about-feature__icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2 M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M22 21v-2a4 4 0 0 0-3-3.87 M16 3.13a4 4 0 0 1 0 7.75" /></svg>
                </span>
                <h3>Expert Instructors</h3>
                <p>Learn from professionals who work in the industry every day.</p>
              </article>

              <article className="about-feature">
                <span className="about-feature__icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z M12 6v6l4 2" /></svg>
                </span>
                <h3>Flexible Learning</h3>
                <p>Study anytime, anywhere, with lifetime access to course content.</p>
              </article>

              <article className="about-feature">
                <span className="about-feature__icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 7H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2z M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" /></svg>
                </span>
                <h3>Career Support</h3>
                <p>CV builder, mock interviews and placement guidance included.</p>
              </article>

              <article className="about-feature">
                <span className="about-feature__icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 15a7 7 0 1 0 0-14 7 7 0 0 0 0 14z M8.21 13.89L7 23l5-3 5 3-1.21-9.12" /></svg>
                </span>
                <h3>Verified Certificates</h3>
                <p>Earn certificates you can proudly share with employers.</p>
              </article>

              <article className="about-feature">
                <span className="about-feature__icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M23 7l-7 5 7 5V7z M3 5h13a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z" /></svg>
                </span>
                <h3>Live Classes</h3>
                <p>Interactive sessions with doubt-clearing and real-time feedback.</p>
              </article>

              <article className="about-feature">
                <span className="about-feature__icon about-feature__icon--text">₹</span>
                <h3>Affordable Pricing</h3>
                <p>Premium quality learning at prices every student can afford.</p>
              </article>

            </div>
          </div>
        </section>

        {/* ==================== JOURNEY ==================== */}
        <section className="about-section about-journey">
          <div className="about-container">

            <div className="about-heading">
              <span className="about-eyebrow">Our Journey</span>
              <h2 className="about-title">Milestones that shaped <span>NextStep</span></h2>
              <p className="about-text">A few moments we are proud of along the way.</p>
            </div>

            <div className="about-journey__grid">
              <div className="about-step">
                <span className="about-step__year">2019</span>
                <h3>NextStep Founded</h3>
                <p>Launched with 5 courses and a small team of educators.</p>
              </div>
              <div className="about-step">
                <span className="about-step__year">2021</span>
                <h3>10,000 Learners</h3>
                <p>Crossed our first 10,000 active students milestone.</p>
              </div>
              <div className="about-step">
                <span className="about-step__year">2023</span>
                <h3>Live Classes & CV Builder</h3>
                <p>Introduced live learning and the smart CV builder.</p>
              </div>
              <div className="about-step">
                <span className="about-step__year">2026</span>
                <h3>50,000+ Students</h3>
                <p>Now serving learners across the country with 200+ courses.</p>
              </div>
            </div>

          </div>
        </section>

        {/* ==================== TEAM ==================== */}
        <section className="about-section about-team">
          <div className="about-container">

            <div className="about-heading">
              <span className="about-eyebrow">Meet The Team</span>
              <h2 className="about-title">The people behind <span>NextStep</span></h2>
              <p className="about-text">A passionate team dedicated to your learning success.</p>
            </div>

            <div className="about-team__grid">

              <article className="about-member">
                <div className="about-member__photo">
                  <img src="https://randomuser.me/api/portraits/men/46.jpg" alt="Aarav Mehta" />
                </div>
                <h3>Aarav Mehta</h3>
                <span>Founder & CEO</span>
                <p>15+ years in education technology and student success.</p>
              </article>

              <article className="about-member">
                <div className="about-member__photo">
                  <img src="https://randomuser.me/api/portraits/women/68.jpg" alt="Sneha Kapoor" />
                </div>
                <h3>Sneha Kapoor</h3>
                <span>Head of Learning</span>
                <p>Designs curriculum that is practical and job-focused.</p>
              </article>

              <article className="about-member">
                <div className="about-member__photo">
                  <img src="https://randomuser.me/api/portraits/men/22.jpg" alt="Rahul Verma" />
                </div>
                <h3>Rahul Verma</h3>
                <span>Chief Technology Officer</span>
                <p>Builds the fast, secure platform that powers NextStep.</p>
              </article>

              <article className="about-member">
                <div className="about-member__photo">
                  <img src="https://randomuser.me/api/portraits/women/12.jpg" alt="Priya Nair" />
                </div>
                <h3>Priya Nair</h3>
                <span>Student Success Lead</span>
                <p>Guides every learner from first class to first job.</p>
              </article>

            </div>
          </div>
        </section>

        {/* ==================== CTA ==================== */}
        <section className="about-cta">
          <div className="about-container">
            <div className="about-cta__card">
              <span className="about-cta__circle about-cta__circle--one"></span>
              <span className="about-cta__circle about-cta__circle--two"></span>

              <div className="about-cta__text">
                <h2>Ready to take your next step?</h2>
                <p>Join thousands of students who are already learning and growing with NextStep.</p>
              </div>

              <div className="about-cta__actions">
                <a href="/register?role=student" className="about-btn about-btn--accent">
                  Create Free Account
                  <span className="about-btn__arrow">→</span>
                </a>
                <a href="/course" className="about-btn about-btn--glass">Browse Courses</a>
              </div>
            </div>
          </div>
        </section>

      </main>

      <Footer />
    </>
  );
}

export default About;