import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ClipboardCheck, FileText, MessageCircle } from 'lucide-react'

const Admissions = () => (
  <main className="admissions-page">
    <section className="admissions-hero">
      <span className="eyebrow">JOIN OUR SCHOOL COMMUNITY</span>
      <h1>Your next chapter starts here.</h1>
      <p>St Martin Mixed and Boarding Secondary School welcomes students who are ready to learn, work hard and grow in a supportive community.</p>
      <Link className="home-button home-button-primary" to="/staff">Ask the school about admissions <ArrowRight size={17} /></Link>
    </section>
    <section className="admissions-intro">
      <div><span className="eyebrow">GETTING STARTED</span><h2>Talk with the school</h2></div>
      <p>Admission requirements, available places and the application process can change. Please contact the school directly for current guidance on how to apply and what documents to prepare.</p>
    </section>
    <section className="admissions-steps" aria-label="Admission guidance">
      <article><MessageCircle /><span>01</span><h3>Ask about places</h3><p>Check with the school about availability and the current admission requirements.</p></article>
      <article><FileText /><span>02</span><h3>Confirm documents</h3><p>Ask which student records and forms are needed for your application.</p></article>
      <article><ClipboardCheck /><span>03</span><h3>Follow the process</h3><p>The school can guide you through the next steps and important dates.</p></article>
    </section>
    <section className="admissions-links"><div><span className="eyebrow">USEFUL INFORMATION</span><h2>Prepare for school</h2><p>Find details about student registration and learning at St Martin.</p></div><div className="admissions-actions"><Link to="/nemis">NEMIS information <ArrowRight size={16} /></Link><Link to="/academics">Explore academics <ArrowRight size={16} /></Link></div></section>
  </main>
)

export default Admissions
