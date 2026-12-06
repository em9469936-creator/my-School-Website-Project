import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ShieldCheck } from 'lucide-react'

const Privacy = () => (
  <main className="privacy-page">
    <section className="privacy-hero"><div className="login-icon"><ShieldCheck size={22} /></div><span className="eyebrow">ST MARTIN SCHOOL WEBSITE</span><h1>Privacy information</h1><p>This page describes how the current school website handles account and NEMIS information.</p></section>
    <section className="privacy-content">
      <article><h2>Accounts</h2><p>Account names and email addresses are stored in the MySQL database. Passwords are stored as salted hashes; the original password is not stored. Sign-in sessions use an HttpOnly cookie and expire after seven days.</p></article>
      <article><h2>NEMIS records</h2><p>NEMIS information may include student identity, family contact and health details. A signed-in account can save and view only its own NEMIS record. The record is encrypted before it is stored in the MySQL database. Identity document images are not collected by this form.</p></article>
      <article><h2>Hosting and data protection</h2><p>The MySQL server and database are configured by the site operator. In development, the NEMIS encryption key is kept in the ignored local data folder; production deployments must keep the key in a protected secret manager and secure the server and backups. The school should review applicable privacy and student-data requirements.</p></article>
      <div className="privacy-links"><Link to="/">Return to home <ArrowRight size={16} /></Link><Link to="/nemis">NEMIS form <ArrowRight size={16} /></Link></div>
    </section>
  </main>
)

export default Privacy
