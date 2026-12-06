import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, BookOpen, HeartHandshake, UsersRound } from 'lucide-react'

const Staff = () => (
  <main className="staff-page">
    <section className="staff-hero">
      <span className="eyebrow">OUR SCHOOL COMMUNITY</span>
      <h1>Meet the people who support learning.</h1>
      <p>Our school team works together to guide students, support families and create a positive environment for learning.</p>
    </section>
    <section className="staff-intro">
      <span className="eyebrow">STAFF DIRECTORY</span>
      <h2>Here to help students thrive</h2>
      <p>Teachers and staff play an important part in every student’s school experience. Individual staff names and contact details are not currently listed on this website. Please contact the school office for help reaching the right person.</p>
    </section>
    <section className="staff-groups" aria-label="Ways staff support students">
      <article><UsersRound /><h3>School leadership</h3><p>Guidance on school matters, student wellbeing and the wider school community.</p></article>
      <article><BookOpen /><h3>Teaching & learning</h3><p>Support with classroom learning, academic progress and study.</p></article>
      <article><HeartHandshake /><h3>Student & family support</h3><p>Help for students and families with questions about school life and available resources.</p></article>
    </section>
    <section className="staff-next"><div><span className="eyebrow">KEEP EXPLORING</span><h2>Find school information</h2><p>Learn more about how we teach or browse useful information for students and families.</p></div><div className="staff-next-links"><Link to="/academics">Explore academics <ArrowRight size={16} /></Link><Link to="/resources">Student & family resources <ArrowRight size={16} /></Link></div></section>
  </main>
)

export default Staff
