import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, BookOpenCheck, Brain, Compass, UsersRound } from 'lucide-react'

const Academics = () => (
  <main className="academics-page">
    <section className="academics-hero">
      <span className="eyebrow">LEARNING AT ST MARTIN</span>
      <h1>Helping every learner reach their potential.</h1>
      <p>We believe a strong education grows knowledge, confidence and character. Our teachers support students as they build skills for school, further study and life beyond the classroom.</p>
      <Link className="home-button home-button-primary" to="/staff">Meet our staff <ArrowRight size={17} /></Link>
    </section>

    <section className="academics-intro">
      <div><span className="eyebrow">OUR APPROACH</span><h2>Curiosity, effort and progress</h2></div>
      <p>Learning takes commitment from students and support from the whole school community. We encourage learners to ask questions, practise new skills and take pride in steady progress. Discipline, hard work and resilience help make that progress possible.</p>
    </section>

    <section className="academics-pillars" aria-label="What learning builds">
      <article><BookOpenCheck /><h3>Strong foundations</h3><p>Build understanding through focused study, practice and guidance from teachers.</p></article>
      <article><Brain /><h3>Independent thinking</h3><p>Develop critical thinking and confidence in making thoughtful decisions.</p></article>
      <article><UsersRound /><h3>Learning together</h3><p>Grow through collaboration, respect and shared responsibility in the school community.</p></article>
      <article><Compass /><h3>Preparing for what’s next</h3><p>Strengthen the knowledge, habits and character that support future opportunities.</p></article>
    </section>

    <section className="academics-support"><div><span className="eyebrow">HERE TO HELP</span><h2>Find the right support</h2><p>Students and families can explore school resources or get in touch with staff for guidance.</p></div><div className="academics-actions"><Link to="/resources">Student & family resources <ArrowRight size={16} /></Link><Link to="/staff">Staff directory <ArrowRight size={16} /></Link></div></section>
  </main>
)

export default Academics
