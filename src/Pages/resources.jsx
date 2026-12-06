import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, BookOpen, ClipboardList, ShieldCheck, UsersRound } from 'lucide-react'

const resources = [
  { icon: ClipboardList, title: 'NEMIS registration', text: 'Sign in to complete and save a student NEMIS record. Saved records are private to the account that created them.', link: '/nemis', action: 'Open NEMIS form' },
  { icon: BookOpen, title: 'Learning at St Martin', text: 'Read about the school’s learning approach and the skills students build for their future.', link: '/academics', action: 'Explore academics' },
  { icon: UsersRound, title: 'School staff', text: 'Find out how staff support students and families, and how to ask the school for help.', link: '/staff', action: 'View staff directory' },
  { icon: ShieldCheck, title: 'Privacy information', text: 'Learn how portal accounts and NEMIS information are handled by this website.', link: '/privacy', action: 'Read privacy information' },
]

const Resources = () => (
  <main className="resources-page">
    <section className="resources-hero">
      <span className="eyebrow">HELPFUL INFORMATION</span>
      <h1>Student & family resources</h1>
      <p>Quick access to school information, student registration and support for families in the St Martin community.</p>
    </section>
    <section className="resources-grid" aria-label="Student and family resources">
      {resources.map(({ icon: Icon, title, text, link, action }) => (
        <article className="resource-card" key={title}>
          <div className="resource-icon"><Icon size={21} /></div>
          <h2>{title}</h2>
          <p>{text}</p>
          <Link to={link}>{action}<ArrowRight size={16} /></Link>
        </article>
      ))}
    </section>
    <section className="resources-contact"><div><span className="eyebrow">NEED MORE HELP?</span><h2>We’re here to help</h2><p>For questions about admissions, student records or support, please contact the school through its usual channels.</p></div><Link className="home-button home-button-primary" to="/staff">Find school contacts <ArrowRight size={16} /></Link></section>
  </main>
)

export default Resources
