import Navbar from "../../components/main/Navbar.jsx";
import Footer from "../../components/main/Footer.jsx";
import "../../styles/main/Course.css";

function Course() {
  return (
    <>
      <Navbar />

      <main className="crs">

        {/* ==================== HERO ==================== */}
        <section className="crs-hero">
          <div className="crs-hero__dots"></div>
          <div className="crs-hero__glow crs-hero__glow--one"></div>
          <div className="crs-hero__glow crs-hero__glow--two"></div>

          <div className="crs-container crs-hero__inner">
            <nav className="crs-crumb" aria-label="Breadcrumb">
              <a href="/">Home</a>
              <span>/</span>
              <strong>Courses</strong>
            </nav>

            <h1>
              Find the Perfect <span>Course</span> for Your Future
            </h1>
            <p>
              Learn from industry experts with hands-on projects, live classes
              and certificates that help you get hired.
            </p>

            <form className="crs-search" action="/course" method="get" role="search">
              <svg className="crs-search__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 21l-4.35-4.35M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16z" /></svg>
              <input type="text" name="q" placeholder="Search courses, skills or instructors..." aria-label="Search courses" autoComplete="off" />
              <button type="submit">Search</button>
            </form>

            <div className="crs-hero__tags">
              <span>Popular:</span>
              <a href="/course?q=python">Python</a>
              <a href="/course?q=react">React</a>
              <a href="/course?q=design">UI/UX</a>
              <a href="/course?q=marketing">Marketing</a>
            </div>
          </div>
        </section>

        {/* ==================== LISTING ==================== */}
        <section className="crs-listing">
          <div className="crs-container crs-listing__box">

            {/* Hidden radios used for CSS-only filtering */}
            <input type="radio" name="crsFilter" id="crsAll" className="crs-radio" defaultChecked />
            <input type="radio" name="crsFilter" id="crsDev" className="crs-radio" />
            <input type="radio" name="crsFilter" id="crsData" className="crs-radio" />
            <input type="radio" name="crsFilter" id="crsDesign" className="crs-radio" />
            <input type="radio" name="crsFilter" id="crsMarketing" className="crs-radio" />
            <input type="radio" name="crsFilter" id="crsBusiness" className="crs-radio" />

            {/* Filter tabs */}
            <div className="crs-tabs">
              <label htmlFor="crsAll">All Courses <em>9</em></label>
              <label htmlFor="crsDev">Development <em>3</em></label>
              <label htmlFor="crsData">Data & AI <em>2</em></label>
              <label htmlFor="crsDesign">Design <em>2</em></label>
              <label htmlFor="crsMarketing">Marketing <em>1</em></label>
              <label htmlFor="crsBusiness">Business <em>1</em></label>
            </div>

            {/* Course grid */}
            <div className="crs-grid">

              {/* 1 */}
              <article className="crs-card" data-cat="dev">
                <div className="crs-card__image">
                  <img src="https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=800&q=80" alt="Full Stack Web Development" />
                  <span className="crs-card__tag">Development</span>
                  <span className="crs-card__level">Beginner</span>
                </div>
                <div className="crs-card__body">
                  <div className="crs-card__rating"><span>★</span><strong>4.9</strong><small>(2,430 reviews)</small></div>
                  <h3 className="crs-card__title">Full Stack Web Development Bootcamp</h3>
                  <div className="crs-card__instructor"><span>R</span>By Rahul Sharma</div>
                  <div className="crs-card__meta"><span>48 Lessons</span><span>36 Hours</span><span>2.4k Students</span></div>
                  <div className="crs-card__footer">
                    <div className="crs-card__price"><strong>₹4,999</strong><del>₹9,999</del></div>
                    <a href="/course/full-stack" className="crs-card__btn">Enroll Now</a>
                  </div>
                </div>
              </article>

              {/* 2 */}
              <article className="crs-card" data-cat="data">
                <div className="crs-card__image">
                  <img src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80" alt="Data Science with Python" />
                  <span className="crs-card__tag">Data & AI</span>
                  <span className="crs-card__level">Intermediate</span>
                </div>
                <div className="crs-card__body">
                  <div className="crs-card__rating"><span>★</span><strong>4.8</strong><small>(1,980 reviews)</small></div>
                  <h3 className="crs-card__title">Data Science with Python & Machine Learning</h3>
                  <div className="crs-card__instructor"><span>P</span>By Priya Das</div>
                  <div className="crs-card__meta"><span>62 Lessons</span><span>48 Hours</span><span>1.9k Students</span></div>
                  <div className="crs-card__footer">
                    <div className="crs-card__price"><strong>₹5,499</strong><del>₹11,999</del></div>
                    <a href="/course/data-science" className="crs-card__btn">Enroll Now</a>
                  </div>
                </div>
              </article>

              {/* 3 */}
              <article className="crs-card" data-cat="design">
                <div className="crs-card__image">
                  <img src="https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=800&q=80" alt="UI/UX Design Masterclass" />
                  <span className="crs-card__tag">Design</span>
                  <span className="crs-card__level">Beginner</span>
                </div>
                <div className="crs-card__body">
                  <div className="crs-card__rating"><span>★</span><strong>4.9</strong><small>(1,640 reviews)</small></div>
                  <h3 className="crs-card__title">UI/UX Design Masterclass with Figma</h3>
                  <div className="crs-card__instructor"><span>A</span>By Ankit Roy</div>
                  <div className="crs-card__meta"><span>40 Lessons</span><span>28 Hours</span><span>1.6k Students</span></div>
                  <div className="crs-card__footer">
                    <div className="crs-card__price"><strong>₹3,999</strong><del>₹7,999</del></div>
                    <a href="/course/ui-ux" className="crs-card__btn">Enroll Now</a>
                  </div>
                </div>
              </article>

              {/* 4 */}
              <article className="crs-card" data-cat="marketing">
                <div className="crs-card__image">
                  <img src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80" alt="Digital Marketing Pro" />
                  <span className="crs-card__tag">Marketing</span>
                  <span className="crs-card__level">Beginner</span>
                </div>
                <div className="crs-card__body">
                  <div className="crs-card__rating"><span>★</span><strong>4.7</strong><small>(1,215 reviews)</small></div>
                  <h3 className="crs-card__title">Digital Marketing Pro: SEO, Ads & Social Media</h3>
                  <div className="crs-card__instructor"><span>S</span>By Sneha Ghosh</div>
                  <div className="crs-card__meta"><span>36 Lessons</span><span>24 Hours</span><span>1.2k Students</span></div>
                  <div className="crs-card__footer">
                    <div className="crs-card__price"><strong>₹2,999</strong><del>₹6,499</del></div>
                    <a href="/course/digital-marketing" className="crs-card__btn">Enroll Now</a>
                  </div>
                </div>
              </article>

              {/* 5 */}
              <article className="crs-card" data-cat="business">
                <div className="crs-card__image">
                  <img src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&q=80" alt="Business Analytics" />
                  <span className="crs-card__tag">Business</span>
                  <span className="crs-card__level">Advanced</span>
                </div>
                <div className="crs-card__body">
                  <div className="crs-card__rating"><span>★</span><strong>4.8</strong><small>(980 reviews)</small></div>
                  <h3 className="crs-card__title">Business Analytics & Strategy Essentials</h3>
                  <div className="crs-card__instructor"><span>A</span>By Arjun Mehta</div>
                  <div className="crs-card__meta"><span>44 Lessons</span><span>32 Hours</span><span>980 Students</span></div>
                  <div className="crs-card__footer">
                    <div className="crs-card__price"><strong>₹4,499</strong><del>₹8,999</del></div>
                    <a href="/course/business-analytics" className="crs-card__btn">Enroll Now</a>
                  </div>
                </div>
              </article>

              {/* 6 */}
              <article className="crs-card" data-cat="dev">
                <div className="crs-card__image">
                  <img src="https://images.unsplash.com/photo-1526379095098-d400fd0bf935?auto=format&fit=crop&w=800&q=80" alt="Python Programming" />
                  <span className="crs-card__tag">Development</span>
                  <span className="crs-card__level">Beginner</span>
                </div>
                <div className="crs-card__body">
                  <div className="crs-card__rating"><span>★</span><strong>4.9</strong><small>(3,120 reviews)</small></div>
                  <h3 className="crs-card__title">Python Programming from Scratch</h3>
                  <div className="crs-card__instructor"><span>N</span>By Neha Verma</div>
                  <div className="crs-card__meta"><span>52 Lessons</span><span>30 Hours</span><span>3.1k Students</span></div>
                  <div className="crs-card__footer">
                    <div className="crs-card__price"><strong>₹1,999</strong><del>₹4,999</del></div>
                    <a href="/course/python" className="crs-card__btn">Enroll Now</a>
                  </div>
                </div>
              </article>

              {/* 7 */}
              <article className="crs-card" data-cat="dev">
                <div className="crs-card__image">
                  <img src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80" alt="React JS Complete Guide" />
                  <span className="crs-card__tag">Development</span>
                  <span className="crs-card__level">Intermediate</span>
                </div>
                <div className="crs-card__body">
                  <div className="crs-card__rating"><span>★</span><strong>4.8</strong><small>(1,540 reviews)</small></div>
                  <h3 className="crs-card__title">React JS Complete Guide with Projects</h3>
                  <div className="crs-card__instructor"><span>K</span>By Karan Malhotra</div>
                  <div className="crs-card__meta"><span>58 Lessons</span><span>40 Hours</span><span>1.5k Students</span></div>
                  <div className="crs-card__footer">
                    <div className="crs-card__price"><strong>₹3,499</strong><del>₹7,499</del></div>
                    <a href="/course/react" className="crs-card__btn">Enroll Now</a>
                  </div>
                </div>
              </article>

              {/* 8 */}
              <article className="crs-card" data-cat="data">
                <div className="crs-card__image">
                  <img src="https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?auto=format&fit=crop&w=800&q=80" alt="Machine Learning A-Z" />
                  <span className="crs-card__tag">Data & AI</span>
                  <span className="crs-card__level">Advanced</span>
                </div>
                <div className="crs-card__body">
                  <div className="crs-card__rating"><span>★</span><strong>4.7</strong><small>(870 reviews)</small></div>
                  <h3 className="crs-card__title">Machine Learning A-Z: Hands-On Python</h3>
                  <div className="crs-card__instructor"><span>V</span>By Vikram Sen</div>
                  <div className="crs-card__meta"><span>70 Lessons</span><span>55 Hours</span><span>870 Students</span></div>
                  <div className="crs-card__footer">
                    <div className="crs-card__price"><strong>₹6,499</strong><del>₹13,999</del></div>
                    <a href="/course/machine-learning" className="crs-card__btn">Enroll Now</a>
                  </div>
                </div>
              </article>

              {/* 9 */}
              <article className="crs-card" data-cat="design">
                <div className="crs-card__image">
                  <img src="https://images.unsplash.com/photo-1558655146-9f40138edfeb?auto=format&fit=crop&w=800&q=80" alt="Graphic Design Essentials" />
                  <span className="crs-card__tag">Design</span>
                  <span className="crs-card__level">Beginner</span>
                </div>
                <div className="crs-card__body">
                  <div className="crs-card__rating"><span>★</span><strong>4.6</strong><small>(760 reviews)</small></div>
                  <h3 className="crs-card__title">Graphic Design Essentials with Photoshop</h3>
                  <div className="crs-card__instructor"><span>M</span>By Meera Joshi</div>
                  <div className="crs-card__meta"><span>34 Lessons</span><span>22 Hours</span><span>760 Students</span></div>
                  <div className="crs-card__footer">
                    <div className="crs-card__price"><strong>₹2,499</strong><del>₹5,499</del></div>
                    <a href="/course/graphic-design" className="crs-card__btn">Enroll Now</a>
                  </div>
                </div>
              </article>

            </div>

            {/* Pagination */}
            <nav className="crs-pagination" aria-label="Pagination">
              <a href="/course?page=1" aria-label="Previous page">‹</a>
              <a href="/course?page=1" className="is-active">1</a>
              <a href="/course?page=2">2</a>
              <a href="/course?page=3">3</a>
              <a href="/course?page=2" aria-label="Next page">›</a>
            </nav>

          </div>
        </section>

        {/* ==================== CTA ==================== */}
        <section className="crs-cta">
          <div className="crs-container">
            <div className="crs-cta__card">
              <span className="crs-cta__circle crs-cta__circle--one"></span>
              <span className="crs-cta__circle crs-cta__circle--two"></span>

              <div className="crs-cta__text">
                <h2>Can’t find the course you are looking for?</h2>
                <p>Tell us what you want to learn and our team will help you find the right path.</p>
              </div>

              <a href="/contact" className="crs-cta__btn">
                Contact Us
                <span>→</span>
              </a>
            </div>
          </div>
        </section>

      </main>

      <Footer />
    </>
  );
}

export default Course;