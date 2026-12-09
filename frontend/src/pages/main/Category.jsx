import Navbar from "../../components/main/Navbar.jsx";
import Footer from "../../components/main/Footer.jsx";
import "../../styles/main/Category.css";

function Category() {
  return (
    <>
      <Navbar />

      <main className="ctg">

        {/* ==================== HERO ==================== */}
        <section className="ctg-hero">
          <div className="ctg-hero__dots"></div>
          <div className="ctg-hero__glow ctg-hero__glow--one"></div>
          <div className="ctg-hero__glow ctg-hero__glow--two"></div>

          <div className="ctg-container ctg-hero__inner">
            <nav className="ctg-crumb" aria-label="Breadcrumb">
              <a href="/">Home</a>
              <span>/</span>
              <strong>Categories</strong>
            </nav>

            <h1>
              Explore Topics That <span>Inspire</span> You
            </h1>
            <p>
              From coding to creativity, business to languages. Pick a category and
              start building skills that matter.
            </p>

            <div className="ctg-hero__stats">
              <div><strong>12</strong><span>Categories</span></div>
              <div><strong>200+</strong><span>Courses</span></div>
              <div><strong>50K+</strong><span>Learners</span></div>
            </div>
          </div>
        </section>

        {/* ==================== FEATURED ==================== */}
        <section className="ctg-featured">
          <div className="ctg-container">

            <div className="ctg-heading">
              <span className="ctg-eyebrow">Most Popular</span>
              <h2 className="ctg-title">Featured <span>Categories</span></h2>
              <p className="ctg-text">The topics our students love the most right now.</p>
            </div>

            <div className="ctg-featured__grid">

              <a href="/category/web-development" className="ctg-feature">
                <img src="https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=900&q=80" alt="Web Development" />
                <span className="ctg-feature__overlay"></span>
                <span className="ctg-feature__badge">🔥 Trending</span>
                <div className="ctg-feature__content">
                  <h3>Web Development</h3>
                  <p>24 Courses · 8,400 learners</p>
                  <span className="ctg-feature__link">Explore category <b>→</b></span>
                </div>
              </a>

              <a href="/category/data-science" className="ctg-feature">
                <img src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=80" alt="Data Science" />
                <span className="ctg-feature__overlay"></span>
                <span className="ctg-feature__badge">⭐ Top Rated</span>
                <div className="ctg-feature__content">
                  <h3>Data Science</h3>
                  <p>18 Courses · 6,200 learners</p>
                  <span className="ctg-feature__link">Explore category <b>→</b></span>
                </div>
              </a>

              <a href="/category/design" className="ctg-feature">
                <img src="https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=900&q=80" alt="UI/UX Design" />
                <span className="ctg-feature__overlay"></span>
                <span className="ctg-feature__badge">✨ New</span>
                <div className="ctg-feature__content">
                  <h3>UI/UX Design</h3>
                  <p>15 Courses · 4,900 learners</p>
                  <span className="ctg-feature__link">Explore category <b>→</b></span>
                </div>
              </a>

            </div>
          </div>
        </section>

        {/* ==================== ALL CATEGORIES ==================== */}
        <section className="ctg-all">
          <div className="ctg-container">

            <div className="ctg-heading">
              <span className="ctg-eyebrow">Browse All</span>
              <h2 className="ctg-title">All <span>Categories</span></h2>
              <p className="ctg-text">Find the right path for your goals and interests.</p>
            </div>

            <div className="ctg-grid">

              <a href="/category/web-development" className="ctg-card ctg-card--blue">
                <span className="ctg-card__icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 18l6-6-6-6M8 6l-6 6 6 6" /></svg></span>
                <h3>Web Development</h3>
                <p>HTML, CSS, JavaScript, React and full stack development.</p>
                <div className="ctg-card__foot"><span>24 Courses</span><i>→</i></div>
              </a>

              <a href="/category/data-science" className="ctg-card ctg-card--green">
                <span className="ctg-card__icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 20V10M12 20V4M6 20v-6" /></svg></span>
                <h3>Data Science</h3>
                <p>Python, analytics, machine learning and AI fundamentals.</p>
                <div className="ctg-card__foot"><span>18 Courses</span><i>→</i></div>
              </a>

              <a href="/category/design" className="ctg-card ctg-card--purple">
                <span className="ctg-card__icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20h9M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" /></svg></span>
                <h3>UI/UX Design</h3>
                <p>Figma, wireframing, prototyping and design systems.</p>
                <div className="ctg-card__foot"><span>15 Courses</span><i>→</i></div>
              </a>

              <a href="/category/marketing" className="ctg-card ctg-card--orange">
                <span className="ctg-card__icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 11l18-5v12L3 14v-3z M11.6 16.8a3 3 0 1 1-5.8-1.6" /></svg></span>
                <h3>Digital Marketing</h3>
                <p>SEO, social media, paid ads and content strategy.</p>
                <div className="ctg-card__foot"><span>12 Courses</span><i>→</i></div>
              </a>

              <a href="/category/business" className="ctg-card ctg-card--teal">
                <span className="ctg-card__icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 7H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2z M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" /></svg></span>
                <h3>Business & Finance</h3>
                <p>Management, accounting, investing and entrepreneurship.</p>
                <div className="ctg-card__foot"><span>20 Courses</span><i>→</i></div>
              </a>

              <a href="/category/languages" className="ctg-card ctg-card--rose">
                <span className="ctg-card__icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z M2 12h20 M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" /></svg></span>
                <h3>Languages</h3>
                <p>English speaking, communication and professional writing.</p>
                <div className="ctg-card__foot"><span>10 Courses</span><i>→</i></div>
              </a>

              <a href="/category/exam-preparation" className="ctg-card ctg-card--blue">
                <span className="ctg-card__icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" /></svg></span>
                <h3>Exam Preparation</h3>
                <p>Board, entrance and government exam preparation courses.</p>
                <div className="ctg-card__foot"><span>30 Courses</span><i>→</i></div>
              </a>

              <a href="/category/cyber-security" className="ctg-card ctg-card--green">
                <span className="ctg-card__icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg></span>
                <h3>Cyber Security</h3>
                <p>Ethical hacking, network security and digital safety.</p>
                <div className="ctg-card__foot"><span>9 Courses</span><i>→</i></div>
              </a>

              <a href="/category/mobile-development" className="ctg-card ctg-card--purple">
                <span className="ctg-card__icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M7 2h10a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z M12 18h.01" /></svg></span>
                <h3>Mobile App Development</h3>
                <p>Android, iOS and cross-platform apps with Flutter.</p>
                <div className="ctg-card__foot"><span>14 Courses</span><i>→</i></div>
              </a>

              <a href="/category/cloud-computing" className="ctg-card ctg-card--orange">
                <span className="ctg-card__icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z" /></svg></span>
                <h3>Cloud Computing</h3>
                <p>AWS, Azure, DevOps and modern cloud architecture.</p>
                <div className="ctg-card__foot"><span>11 Courses</span><i>→</i></div>
              </a>

              <a href="/category/photography" className="ctg-card ctg-card--teal">
                <span className="ctg-card__icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z M12 17a4 4 0 1 0 0-8 4 4 0 0 0 0 8z" /></svg></span>
                <h3>Photography & Video</h3>
                <p>Shooting, editing, storytelling and content creation.</p>
                <div className="ctg-card__foot"><span>8 Courses</span><i>→</i></div>
              </a>

              <a href="/category/personal-development" className="ctg-card ctg-card--rose">
                <span className="ctg-card__icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" /></svg></span>
                <h3>Personal Development</h3>
                <p>Productivity, leadership, confidence and soft skills.</p>
                <div className="ctg-card__foot"><span>16 Courses</span><i>→</i></div>
              </a>

            </div>
          </div>
        </section>

        {/* ==================== TRENDING SKILLS ==================== */}
        <section className="ctg-trending">
          <div className="ctg-trending__glow ctg-trending__glow--one"></div>
          <div className="ctg-trending__glow ctg-trending__glow--two"></div>

          <div className="ctg-container ctg-trending__inner">
            <div className="ctg-heading ctg-heading--light">
              <span className="ctg-eyebrow">Hot Right Now</span>
              <h2 className="ctg-title">Trending <span>Skills</span></h2>
              <p className="ctg-text">What learners are searching for this month.</p>
            </div>

            <div className="ctg-chips">
              <a href="/course?q=python">Python</a>
              <a href="/course?q=react">React JS</a>
              <a href="/course?q=machine learning">Machine Learning</a>
              <a href="/course?q=figma">Figma</a>
              <a href="/course?q=seo">SEO</a>
              <a href="/course?q=excel">Excel</a>
              <a href="/course?q=aws">AWS</a>
              <a href="/course?q=english">Spoken English</a>
              <a href="/course?q=flutter">Flutter</a>
              <a href="/course?q=cyber security">Cyber Security</a>
              <a href="/course?q=power bi">Power BI</a>
              <a href="/course?q=leadership">Leadership</a>
            </div>
          </div>
        </section>

        {/* ==================== CTA ==================== */}
        <section className="ctg-cta">
          <div className="ctg-container">
            <div className="ctg-cta__card">
              <span className="ctg-cta__circle ctg-cta__circle--one"></span>
              <span className="ctg-cta__circle ctg-cta__circle--two"></span>

              <div className="ctg-cta__text">
                <h2>Not sure where to begin?</h2>
                <p>Browse all our courses or talk to a career advisor who can guide you.</p>
              </div>

              <div className="ctg-cta__actions">
                <a href="/course" className="ctg-btn ctg-btn--accent">
                  View All Courses
                  <span>→</span>
                </a>
                <a href="/contact" className="ctg-btn ctg-btn--glass">Talk to an Advisor</a>
              </div>
            </div>
          </div>
        </section>

      </main>

      <Footer />
    </>
  );
}

export default Category;