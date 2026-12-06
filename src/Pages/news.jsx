import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, CalendarDays, MapPin } from 'lucide-react'

const events = [
  { date: '20 February 2027', time: '8:00 AM – 5:00 PM', title: 'Annual School Games & Sports Day', venue: 'School Main Campus', description: 'A day of football, volleyball, basketball, athletics, relay races and more. Students, families, teachers and supporters are invited to cheer on the teams and celebrate teamwork and sportsmanship.' },
  { date: '20 February 2027', time: '9:00 AM – 4:00 PM', title: 'Annual School Open Day', venue: 'School Main Campus', description: 'Families, prospective students, alumni and community members are invited to explore the school, meet teachers and enjoy academic exhibitions, student performances, tours and career guidance.' },
]

const News = () => (
  <main className="news-page">
    <section className="news-hero">
      <span className="eyebrow">WHAT’S HAPPENING</span>
      <h1>School calendar & news</h1>
      <p>Keep up with upcoming events and important information for the St Martin community.</p>
    </section>
    <section className="news-section">
      <div className="news-section-heading"><div><span className="eyebrow">SAVE THE DATE</span><h2>Upcoming events</h2></div><CalendarDays aria-hidden="true" /></div>
      <div className="news-events">{events.map((event) => (
        <article className="news-event" key={event.title}>
          <div className="news-event-date"><CalendarDays size={18} /><span>{event.date}</span></div>
          <h3>{event.title}</h3>
          <p>{event.description}</p>
          <div className="news-event-meta"><span><MapPin size={15} />{event.venue}</span><span>{event.time}</span></div>
        </article>
      ))}</div>
    </section>
    <section className="news-info"><div><span className="eyebrow">STUDENT INFORMATION</span><h2>NEMIS registration forms</h2><p>Students can find information about completing and submitting their NEMIS registration form.</p></div><Link to="/nemis">View NEMIS information <ArrowRight size={16} /></Link></section>
  </main>
)

export default News
