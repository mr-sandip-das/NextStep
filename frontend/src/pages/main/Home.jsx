import Navbar from "../../components/main/Navbar.jsx";
import Footer from "../../components/main/Footer.jsx";
import "../../styles/main/Home.css";

function Home() {
  return (
    <>
      <Navbar />

      <main className="home">

        {/* ==================== HERO BANNER ==================== */}
        <section className="home-hero">
          <div className="home-hero__bg"></div>
          <div className="home-hero__overlay"></div>
          <div className="home-hero__dots"></div>
          <div className="home-hero__glow home-hero__glow--one"></div>
          <div className="home-hero__glow home-hero__glow--two"></div>

          <div className="home-hero__container">

            {/* ---- Left content ---- */}
            <div className="home-hero__content">
              <span className="home-hero__badge">
                <span className="home-hero__badge-dot"></span>
                #1 Educational Management Platform
              </span>

              <h1 className="home-hero__title">
                Take the <span>Next Step</span> Toward Your Dream Career
              </h1>

              <p className="home-hero__text">
                Learn from industry experts, build a professional CV, find
                jobs and internships, and plan your tasks, all in one smart
                platform made for students.
              </p>

              <div className="home-hero__actions">
                <a href="/course" className="home-btn home-btn--accent">
                  Explore Courses
                  <span className="home-btn__arrow">→</span>
                </a>
                <a href="/create-cv" className="home-btn home-btn--glass">
                  Create Your CV
                </a>
              </div>

              <div className="home-hero__stats">
                <div className="home-hero__stat">
                  <strong>50K+</strong>
                  <span>Active Students</span>
                </div>
                <div className="home-hero__stat">
                  <strong>200+</strong>
                  <span>Expert Courses</span>
                </div>
                <div className="home-hero__stat">
                  <strong>95%</strong>
                  <span>Success Rate</span>
                </div>
              </div>
            </div>

            {/* ---- Right video ---- */}
            <div className="home-hero__video">

              <div className="home-video">
                <div className="home-video__inner">
                  <video
                    className="home-video__player"
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="auto"
                    poster="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1000&q=80"
                  >
                    <source src="https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4" type="video/mp4" />
                  </video>

                  <span className="home-video__shade"></span>

                  <span className="home-video__live">
                    <i></i> Live Preview
                  </span>

                  <div className="home-video__caption">
                    <strong>See NextStep in action</strong>
                    <small>Learn · Build your CV · Get hired</small>
                  </div>
                </div>
              </div>

              {/* Floating card: rating */}
              <div className="home-float home-float--top">
                <span className="home-float__icon home-float__icon--gold">★</span>
                <div>
                  <strong>4.9 / 5 Rating</strong>
                  <small>From 12,000+ reviews</small>
                </div>
              </div>

              {/* Floating card: learners */}
              <div className="home-float home-float--bottom">
                <div className="home-float__avatars">
                  <img src="https://randomuser.me/api/portraits/women/44.jpg" alt="" />
                  <img src="https://randomuser.me/api/portraits/men/32.jpg" alt="" />
                  <img src="https://randomuser.me/api/portraits/women/65.jpg" alt="" />
                  <span>+50K</span>
                </div>
                <div>
                  <strong>Happy Learners</strong>
                  <small>Join them today</small>
                </div>
              </div>

            </div>
          </div>

          {/* ---- Quick action cards ---- */}
          <div className="home-quick">

            <a href="/tasks" className="quick-card quick-card--blue">
              <span className="quick-card__icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 11l3 3L22 4 M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" /></svg>
              </span>
              <strong>Add to Task</strong>
              <small>Plan your study day</small>
              <i>→</i>
            </a>

            <a href="/create-cv" className="quick-card quick-card--amber">
              <span className="quick-card__icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z M14 2v6h6 M16 13H8 M16 17H8 M10 9H8" /></svg>
              </span>
              <strong>Create CV</strong>
              <small>Build in minutes</small>
              <i>→</i>
            </a>

            <a href="/jobs" className="quick-card quick-card--green">
              <span className="quick-card__icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 7H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2z M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" /></svg>
              </span>
              <strong>Find Jobs</strong>
              <small>Fresh openings daily</small>
              <i>→</i>
            </a>

            <a href="/internships" className="quick-card quick-card--purple">
              <span className="quick-card__icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z M16.24 7.76l-2.12 6.36-6.36 2.12 2.12-6.36 6.36-2.12z" /></svg>
              </span>
              <strong>Find Internship</strong>
              <small>Gain real experience</small>
              <i>→</i>
            </a>

            <a href="/mock-tests" className="quick-card quick-card--rose">
              <span className="quick-card__icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2 M9 2h6v4H9z M9 14l2 2 4-4" /></svg>
              </span>
              <strong>Mock Tests</strong>
              <small>Practice and improve</small>
              <i>→</i>
            </a>

            <a href="/certificates" className="quick-card quick-card--teal">
              <span className="quick-card__icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 15a7 7 0 1 0 0-14 7 7 0 0 0 0 14z M8.21 13.89L7 23l5-3 5 3-1.21-9.12" /></svg>
              </span>
              <strong>Get Certified</strong>
              <small>Verified certificates</small>
              <i>→</i>
            </a>

          </div>
        </section>

        {/* ==================== TRUSTED BY ==================== */}
        <section className="home-proof">
          <div className="home-container home-proof__inner">
            <p>Our graduates are building careers at</p>
            <ul>
              <li>Nexora</li>
              <li>Brightwave</li>
              <li>Quantix</li>
              <li>Altura</li>
              <li>Veloxa</li>
              <li>Orbitek</li>
            </ul>
          </div>
        </section>

        {/* ==================== POPULAR CATEGORIES ==================== */}
        <section className="home-section home-categories">
          <div className="home-container">

            <div className="home-heading">
              <span className="home-heading__eyebrow">Browse Topics</span>
              <h2 className="home-heading__title">Popular Categories</h2>
              <p className="home-heading__text">
                Pick a category that matches your interest and start learning today.
              </p>
            </div>

            <div className="home-categories__grid">

              <a href="/category/web-development" className="cat-card">
                <span className="cat-card__icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 18l6-6-6-6M8 6l-6 6 6 6" /></svg>
                </span>
                <span className="cat-card__text">
                  <strong>Web Development</strong>
                  <small>24 Courses</small>
                </span>
              </a>

              <a href="/category/data-science" className="cat-card">
                <span className="cat-card__icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 20V10M12 20V4M6 20v-6" /></svg>
                </span>
                <span className="cat-card__text">
                  <strong>Data Science</strong>
                  <small>18 Courses</small>
                </span>
              </a>

              <a href="/category/design" className="cat-card">
                <span className="cat-card__icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20h9M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" /></svg>
                </span>
                <span className="cat-card__text">
                  <strong>UI/UX Design</strong>
                  <small>15 Courses</small>
                </span>
              </a>

              <a href="/category/marketing" className="cat-card">
                <span className="cat-card__icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 11l18-5v12L3 14v-3z M11.6 16.8a3 3 0 1 1-5.8-1.6" /></svg>
                </span>
                <span className="cat-card__text">
                  <strong>Digital Marketing</strong>
                  <small>12 Courses</small>
                </span>
              </a>

              <a href="/category/business" className="cat-card">
                <span className="cat-card__icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 7H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2z M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" /></svg>
                </span>
                <span className="cat-card__text">
                  <strong>Business</strong>
                  <small>20 Courses</small>
                </span>
              </a>

              <a href="/category/languages" className="cat-card">
                <span className="cat-card__icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z M2 12h20 M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" /></svg>
                </span>
                <span className="cat-card__text">
                  <strong>Languages</strong>
                  <small>10 Courses</small>
                </span>
              </a>

              <a href="/category/exam-preparation" className="cat-card">
                <span className="cat-card__icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" /></svg>
                </span>
                <span className="cat-card__text">
                  <strong>Exam Preparation</strong>
                  <small>30 Courses</small>
                </span>
              </a>

              <a href="/category/cyber-security" className="cat-card">
                <span className="cat-card__icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>
                </span>
                <span className="cat-card__text">
                  <strong>Cyber Security</strong>
                  <small>9 Courses</small>
                </span>
              </a>

            </div>
          </div>
        </section>

        {/* ==================== POPULAR COURSES ==================== */}
        <section className="home-section home-courses">
          <div className="home-container">

            <div className="home-heading">
              <span className="home-heading__eyebrow">Top Rated</span>
              <h2 className="home-heading__title">Popular Courses</h2>
              <p className="home-heading__text">
                Hand-picked courses loved by thousands of students across the country.
              </p>
            </div>

            <div className="home-courses__grid">

              {/* Course 1 */}
              <article className="course-card">
                <div className="course-card__image">
                  <img src="https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=800&q=80" alt="Full Stack Web Development" />
                  <span className="course-card__tag">Web Development</span>
                  <span className="course-card__level">Beginner</span>
                </div>
                <div className="course-card__body">
                  <div className="course-card__rating">
                    <span className="course-card__stars">★</span>
                    <strong>4.9</strong>
                    <small>(2,430 reviews)</small>
                  </div>
                  <h3 className="course-card__title">Full Stack Web Development Bootcamp</h3>
                  <div className="course-card__instructor">
                    <span className="course-card__avatar">R</span>
                    By Rahul Sharma
                  </div>
                  <div className="course-card__meta">
                    <span>48 Lessons</span>
                    <span>36 Hours</span>
                  </div>
                  <div className="course-card__footer">
                    <div className="course-card__price">
                      <strong>₹4,999</strong>
                      <del>₹9,999</del>
                    </div>
                    <a href="/course/full-stack" className="course-card__btn">Enroll Now</a>
                  </div>
                </div>
              </article>

              {/* Course 2 */}
              <article className="course-card">
                <div className="course-card__image">
                  <img src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80" alt="Data Science with Python" />
                  <span className="course-card__tag">Data Science</span>
                  <span className="course-card__level">Intermediate</span>
                </div>
                <div className="course-card__body">
                  <div className="course-card__rating">
                    <span className="course-card__stars">★</span>
                    <strong>4.8</strong>
                    <small>(1,980 reviews)</small>
                  </div>
                  <h3 className="course-card__title">Data Science with Python & Machine Learning</h3>
                  <div className="course-card__instructor">
                    <span className="course-card__avatar">P</span>
                    By Priya Das
                  </div>
                  <div className="course-card__meta">
                    <span>62 Lessons</span>
                    <span>48 Hours</span>
                  </div>
                  <div className="course-card__footer">
                    <div className="course-card__price">
                      <strong>₹5,499</strong>
                      <del>₹11,999</del>
                    </div>
                    <a href="/course/data-science" className="course-card__btn">Enroll Now</a>
                  </div>
                </div>
              </article>

              {/* Course 3 */}
              <article className="course-card">
                <div className="course-card__image">
                  <img src="https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=800&q=80" alt="UI/UX Design Masterclass" />
                  <span className="course-card__tag">UI/UX Design</span>
                  <span className="course-card__level">Beginner</span>
                </div>
                <div className="course-card__body">
                  <div className="course-card__rating">
                    <span className="course-card__stars">★</span>
                    <strong>4.9</strong>
                    <small>(1,640 reviews)</small>
                  </div>
                  <h3 className="course-card__title">UI/UX Design Masterclass with Figma</h3>
                  <div className="course-card__instructor">
                    <span className="course-card__avatar">A</span>
                    By Ankit Roy
                  </div>
                  <div className="course-card__meta">
                    <span>40 Lessons</span>
                    <span>28 Hours</span>
                  </div>
                  <div className="course-card__footer">
                    <div className="course-card__price">
                      <strong>₹3,999</strong>
                      <del>₹7,999</del>
                    </div>
                    <a href="/course/ui-ux" className="course-card__btn">Enroll Now</a>
                  </div>
                </div>
              </article>

              {/* Course 4 */}
              <article className="course-card">
                <div className="course-card__image">
                  <img src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80" alt="Digital Marketing Pro" />
                  <span className="course-card__tag">Marketing</span>
                  <span className="course-card__level">Beginner</span>
                </div>
                <div className="course-card__body">
                  <div className="course-card__rating">
                    <span className="course-card__stars">★</span>
                    <strong>4.7</strong>
                    <small>(1,215 reviews)</small>
                  </div>
                  <h3 className="course-card__title">Digital Marketing Pro: SEO, Ads & Social Media</h3>
                  <div className="course-card__instructor">
                    <span className="course-card__avatar">S</span>
                    By Sneha Ghosh
                  </div>
                  <div className="course-card__meta">
                    <span>36 Lessons</span>
                    <span>24 Hours</span>
                  </div>
                  <div className="course-card__footer">
                    <div className="course-card__price">
                      <strong>₹2,999</strong>
                      <del>₹6,499</del>
                    </div>
                    <a href="/course/digital-marketing" className="course-card__btn">Enroll Now</a>
                  </div>
                </div>
              </article>

              {/* Course 5 */}
              <article className="course-card">
                <div className="course-card__image">
                  <img src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&q=80" alt="Business Analytics" />
                  <span className="course-card__tag">Business</span>
                  <span className="course-card__level">Advanced</span>
                </div>
                <div className="course-card__body">
                  <div className="course-card__rating">
                    <span className="course-card__stars">★</span>
                    <strong>4.8</strong>
                    <small>(980 reviews)</small>
                  </div>
                  <h3 className="course-card__title">Business Analytics & Strategy Essentials</h3>
                  <div className="course-card__instructor">
                    <span className="course-card__avatar">A</span>
                    By Arjun Mehta
                  </div>
                  <div className="course-card__meta">
                    <span>44 Lessons</span>
                    <span>32 Hours</span>
                  </div>
                  <div className="course-card__footer">
                    <div className="course-card__price">
                      <strong>₹4,499</strong>
                      <del>₹8,999</del>
                    </div>
                    <a href="/course/business-analytics" className="course-card__btn">Enroll Now</a>
                  </div>
                </div>
              </article>

              {/* Course 6 */}
              <article className="course-card">
                <div className="course-card__image">
                  <img src="https://images.unsplash.com/photo-1526379095098-d400fd0bf935?auto=format&fit=crop&w=800&q=80" alt="Python Programming" />
                  <span className="course-card__tag">Programming</span>
                  <span className="course-card__level">Beginner</span>
                </div>
                <div className="course-card__body">
                  <div className="course-card__rating">
                    <span className="course-card__stars">★</span>
                    <strong>4.9</strong>
                    <small>(3,120 reviews)</small>
                  </div>
                  <h3 className="course-card__title">Python Programming from Scratch</h3>
                  <div className="course-card__instructor">
                    <span className="course-card__avatar">N</span>
                    By Neha Verma
                  </div>
                  <div className="course-card__meta">
                    <span>52 Lessons</span>
                    <span>30 Hours</span>
                  </div>
                  <div className="course-card__footer">
                    <div className="course-card__price">
                      <strong>₹1,999</strong>
                      <del>₹4,999</del>
                    </div>
                    <a href="/course/python" className="course-card__btn">Enroll Now</a>
                  </div>
                </div>
              </article>

            </div>

            <div className="home-courses__more">
              <a href="/course" className="home-btn home-btn--primary">
                View All Courses
                <span className="home-btn__arrow">→</span>
              </a>
            </div>

          </div>
        </section>

        {/* ==================== HOW IT WORKS ==================== */}
        <section className="home-section home-steps">
          <div className="home-container">

            <div className="home-heading">
              <span className="home-heading__eyebrow">How It Works</span>
              <h2 className="home-heading__title">Start in 3 Simple Steps</h2>
              <p className="home-heading__text">
                From signing up to landing your first opportunity, we make the journey easy.
              </p>
            </div>

            <div className="home-steps__grid">

              <article className="home-step">
                <span className="home-step__num">1</span>
                <span className="home-step__icon home-step__icon--blue">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2 M8.5 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M20 8v6 M23 11h-6" /></svg>
                </span>
                <h3>Create Your Account</h3>
                <p>Sign up for free in less than a minute and set up your student profile.</p>
              </article>

              <article className="home-step">
                <span className="home-step__num">2</span>
                <span className="home-step__icon home-step__icon--amber">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" /></svg>
                </span>
                <h3>Learn & Practise</h3>
                <p>Pick a course, join live classes, complete projects and take mock tests.</p>
              </article>

              <article className="home-step">
                <span className="home-step__num">3</span>
                <span className="home-step__icon home-step__icon--green">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 7H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2z M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" /></svg>
                </span>
                <h3>Get Certified & Hired</h3>
                <p>Earn certificates, build your CV and apply for jobs and internships.</p>
              </article>

            </div>
          </div>
        </section>

        {/* ==================== CUSTOMER REVIEWS (auto scroll) ==================== */}
        <section className="home-section home-reviews">
          <div className="home-reviews__shape home-reviews__shape--one"></div>
          <div className="home-reviews__shape home-reviews__shape--two"></div>

          <div className="home-container home-reviews__inner">

            <div className="home-heading home-heading--light">
              <span className="home-heading__eyebrow">Testimonials</span>
              <h2 className="home-heading__title">What Our Students Say</h2>
              <p className="home-heading__text">
                Real stories from learners who took their next step with us.
              </p>
            </div>

          </div>

          <div className="reviews-slider">
            <div className="reviews-slider__track">

              {/* ---- Set 1 ---- */}
              <div className="reviews-slider__group">

                <div className="review-card">
                  <div className="review-card__stars">★★★★★</div>
                  <p className="review-card__text">
                    NextStep helped me find the perfect course for my career goals.
                    The lessons are clear, practical and the instructors are
                    always ready to help.
                  </p>
                  <div className="review-card__user">
                    <img src="https://randomuser.me/api/portraits/women/44.jpg" alt="Ananya Sen" />
                    <div>
                      <strong>Ananya Sen</strong>
                      <small>B.Tech Student</small>
                    </div>
                  </div>
                </div>

                <div className="review-card">
                  <div className="review-card__stars">★★★★★</div>
                  <p className="review-card__text">
                    The CV builder is amazing! I created a professional resume in
                    minutes and got interview calls within a week. Highly
                    recommended for every student.
                  </p>
                  <div className="review-card__user">
                    <img src="https://randomuser.me/api/portraits/men/32.jpg" alt="Rohit Das" />
                    <div>
                      <strong>Rohit Das</strong>
                      <small>Software Developer</small>
                    </div>
                  </div>
                </div>

                <div className="review-card">
                  <div className="review-card__stars">★★★★★</div>
                  <p className="review-card__text">
                    Great platform with high quality content. The live classes and
                    recorded lectures made it very easy to prepare for my exams
                    along with college.
                  </p>
                  <div className="review-card__user">
                    <img src="https://randomuser.me/api/portraits/women/65.jpg" alt="Priya Mukherjee" />
                    <div>
                      <strong>Priya Mukherjee</strong>
                      <small>MBA Aspirant</small>
                    </div>
                  </div>
                </div>

                <div className="review-card">
                  <div className="review-card__stars">★★★★★</div>
                  <p className="review-card__text">
                    I switched my career to digital marketing after completing a
                    course here. The practical projects gave me real confidence
                    and a strong portfolio.
                  </p>
                  <div className="review-card__user">
                    <img src="https://randomuser.me/api/portraits/men/75.jpg" alt="Sourav Paul" />
                    <div>
                      <strong>Sourav Paul</strong>
                      <small>Digital Marketer</small>
                    </div>
                  </div>
                </div>

              </div>

              {/* ---- Set 2 (copy for seamless infinite scroll) ---- */}
              <div className="reviews-slider__group" aria-hidden="true">

                <div className="review-card">
                  <div className="review-card__stars">★★★★★</div>
                  <p className="review-card__text">
                    NextStep helped me find the perfect course for my career goals.
                    The lessons are clear, practical and the instructors are
                    always ready to help.
                  </p>
                  <div className="review-card__user">
                    <img src="https://randomuser.me/api/portraits/women/44.jpg" alt="" />
                    <div>
                      <strong>Ananya Sen</strong>
                      <small>B.Tech Student</small>
                    </div>
                  </div>
                </div>

                <div className="review-card">
                  <div className="review-card__stars">★★★★★</div>
                  <p className="review-card__text">
                    The CV builder is amazing! I created a professional resume in
                    minutes and got interview calls within a week. Highly
                    recommended for every student.
                  </p>
                  <div className="review-card__user">
                    <img src="https://randomuser.me/api/portraits/men/32.jpg" alt="" />
                    <div>
                      <strong>Rohit Das</strong>
                      <small>Software Developer</small>
                    </div>
                  </div>
                </div>

                <div className="review-card">
                  <div className="review-card__stars">★★★★★</div>
                  <p className="review-card__text">
                    Great platform with high quality content. The live classes and
                    recorded lectures made it very easy to prepare for my exams
                    along with college.
                  </p>
                  <div className="review-card__user">
                    <img src="https://randomuser.me/api/portraits/women/65.jpg" alt="" />
                    <div>
                      <strong>Priya Mukherjee</strong>
                      <small>MBA Aspirant</small>
                    </div>
                  </div>
                </div>

                <div className="review-card">
                  <div className="review-card__stars">★★★★★</div>
                  <p className="review-card__text">
                    I switched my career to digital marketing after completing a
                    course here. The practical projects gave me real confidence
                    and a strong portfolio.
                  </p>
                  <div className="review-card__user">
                    <img src="https://randomuser.me/api/portraits/men/75.jpg" alt="" />
                    <div>
                      <strong>Sourav Paul</strong>
                      <small>Digital Marketer</small>
                    </div>
                  </div>
                </div>

              </div>

            </div>
          </div>
        </section>

      </main>

      <Footer />
    </>
  );
}

export default Home;