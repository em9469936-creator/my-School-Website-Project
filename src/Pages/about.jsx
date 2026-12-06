import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, BookOpen, HeartHandshake, Target } from 'lucide-react'

const About = () => (
  <main className="school-about">
    <section className="school-about-hero">
      <span className="eyebrow">ABOUT ST MARTIN</span>
      <h1>A school community built on learning and character.</h1>
      <p>St Martin Mixed and Boarding Secondary School brings students and teachers together in a caring environment where each learner is encouraged to grow, work hard and prepare for the future.</p>
      <Link className="home-button home-button-primary" to="/academics">Explore academics <ArrowRight size={17} /></Link>
    </section>
    <section className="school-about-values" aria-label="Our values">
      <article><BookOpen /><h2>Learning with purpose</h2><p>We support students as they build knowledge, strengthen their skills and develop confidence in their abilities.</p></article>
      <article><HeartHandshake /><h2>A supportive community</h2><p>Teachers, staff and families work together to create a welcoming environment where students can thrive.</p></article>
      <article><Target /><h2>Character for life</h2><p>Discipline, hard work and resilience guide our students in school and as they take their next steps.</p></article>
    </section>
    <section className="school-about-motto"><span className="eyebrow">OUR MOTTO</span><h2>Thrive for Excellence</h2><p>We believe strong character and a commitment to learning help every student move towards a brighter future.</p></section>
  </main>
)

export default About
