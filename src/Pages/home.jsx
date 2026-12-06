import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, BookOpen, CalendarDays, ClipboardList, GraduationCap } from 'lucide-react'

const Home = () => (
  <main className="home-page">
    <section className="home-hero">
      <div className="hero-copy">
        <span className="eyebrow">ST MARTIN MIXED & BOARDING SECONDARY SCHOOL</span>
        <h1>Learn with purpose.<br /><span>Lead with character.</span></h1>
        <p>A caring school community where discipline, hard work and resilience help every student thrive.</p>
        <div className="hero-actions">
          <Link className="home-button home-button-primary" to="/admissions">Explore admissions <ArrowRight size={17} /></Link>
          <Link className="home-button home-button-light" to="/about">Discover our school</Link>
        </div>
        <div className="hero-motto"><span>OUR MOTTO</span><strong>Thrive for Excellence</strong></div>
      </div>
      <div className="hero-image" role="img" aria-label="St Martin school campus">
        <div className="hero-image-note"><GraduationCap size={21} /><span>A place to grow<br /><strong>in knowledge and character</strong></span></div>
      </div>
    </section>

    <section className="home-links" aria-label="Explore the school">
      <Link to="/academics"><BookOpen /><span><strong>Academics</strong><small>Learning that builds futures</small></span><ArrowRight /></Link>
      <Link to="/admissions"><ClipboardList /><span><strong>Admissions</strong><small>Join our school community</small></span><ArrowRight /></Link>
      <Link to="/news"><CalendarDays /><span><strong>News & events</strong><small>See what is happening</small></span><ArrowRight /></Link>
    </section>

    <section className="home-story">
      <div className="story-heading"><span className="eyebrow">A COMMUNITY THAT CARES</span><h2>More than a classroom</h2></div>
      <div className="story-copy"><p>At St Martin, strong teaching and a supportive environment help students develop the knowledge, confidence and character to take their next steps. Our teachers and staff work together to give learners the resources and encouragement they need to do their best.</p><Link to="/about">Get to know us <ArrowRight size={16} /></Link></div>
    </section>

    <section className="home-notices">
      <article className="notice-card notice-featured"><span className="notice-label">UPCOMING EVENT</span><h2>Annual Games & Sports Day</h2><p>Join students, families and staff for a day of teamwork, friendly competition and school spirit.</p><div className="notice-meta"><CalendarDays size={17} />20 February 2027 <span>·</span> School Main Campus</div><Link to="/news">View event details <ArrowRight size={16} /></Link></article>
      <article className="notice-card"><span className="notice-label">STUDENT REGISTRATION</span><h2>NEMIS forms</h2><p>Students can find information about completing and submitting their NEMIS registration form.</p><Link to="/nemis">Open NEMIS information <ArrowRight size={16} /></Link></article>
    </section>
    <footer className="home-footer"><span>St Martin Mixed & Boarding Secondary School</span><span>Discipline · Hard work · Resilience</span></footer>
  </main>
)

export default Home
