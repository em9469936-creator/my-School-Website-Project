import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ClipboardList } from 'lucide-react'

const emptyRecord = { firstName: '', secondName: '', surname: '', dateOfBirth: '', gender: '', birthCertificateNo: '', entryNo: '', county: '', subCounty: '', division: '', location: '', subLocation: '', motherName: '', fatherName: '', motherPhone: '', fatherPhone: '', motherEmail: '', fatherEmail: '', medicalNeeds: [], hasDisability: '', guardianName: '', declarationSignature: '', declarationDate: '' }
const fields = [
  ['firstName', 'First name', 'text', true], ['secondName', 'Second name', 'text', false], ['surname', 'Surname', 'text', true], ['dateOfBirth', 'Date of birth', 'date', true],
  ['birthCertificateNo', 'Birth certificate number', 'text', true], ['entryNo', 'Entry number', 'text', true], ['county', 'County', 'text', true], ['subCounty', 'Sub-county', 'text', true],
  ['division', 'Division', 'text', false], ['location', 'Location', 'text', false], ['subLocation', 'Sub-location', 'text', false], ['motherName', "Mother’s full name", 'text', true],
  ['fatherName', "Father’s full name", 'text', true], ['motherPhone', "Mother’s phone number", 'tel', false], ['fatherPhone', "Father’s phone number", 'tel', false],
  ['motherEmail', "Mother’s email", 'email', false], ['fatherEmail', "Father’s email", 'email', false],
]

const Nemis = () => {
  const [user, setUser] = useState(null)
  const [record, setRecord] = useState(emptyRecord)
  const [loading, setLoading] = useState(true)
  const [message, setMessage] = useState('')
  const [savedAt, setSavedAt] = useState(null)
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    let active = true
    const load = async () => {
      try {
        const response = await fetch('/api/auth/me', { credentials: 'include' })
        if (!response.ok) { if (active) setLoading(false); return }
        const { user: account } = await response.json()
        const recordResponse = await fetch('/api/nemis', { credentials: 'include' })
        const data = await recordResponse.json()
        if (active) {
          setUser(account)
          if (data.record) setRecord({ ...emptyRecord, ...data.record })
          setSavedAt(data.updatedAt)
          setLoading(false)
        }
      } catch {
        if (active) { setMessage('Could not reach the school server. Start the app with npm run dev and try again.'); setLoading(false) }
      }
    }
    load()
    return () => { active = false }
  }, [])

  const update = (field, value) => setRecord((current) => ({ ...current, [field]: value }))
  const handleSubmit = async (event) => {
    event.preventDefault()
    setBusy(true)
    setMessage('')
    try {
      const response = await fetch('/api/nemis', { method: 'POST', credentials: 'include', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ record }) })
      const data = await response.json()
      if (!response.ok) throw new Error(data.error || 'Could not save the NEMIS record.')
      setSavedAt(new Date().toISOString())
      setMessage('NEMIS information saved securely to your account.')
    } catch (error) { setMessage(error.message === 'Failed to fetch' ? 'Could not reach the school server. Try again.' : error.message) }
    finally { setBusy(false) }
  }

  if (loading) return <main className="nemis-page"><p>Checking your account…</p></main>
  if (!user) return <main className="nemis-page"><section className="nemis-access"><div className="login-icon"><ClipboardList size={22} /></div><span className="eyebrow">STUDENT REGISTRATION</span><h1>NEMIS registration form</h1><p>Sign in or create an account to complete and securely save a NEMIS record. Each record is private to the account that created it.</p>{message && <p className="login-message" role="alert">{message}</p>}<div className="nemis-access-actions"><Link className="home-button home-button-primary" to="/login">Sign in <ArrowRight size={16} /></Link><Link className="home-button home-button-light" to="/register">Create an account</Link></div></section></main>

  return (
    <main className="nemis-page">
      <section className="nemis-heading"><span className="eyebrow">STUDENT REGISTRATION</span><h1>NEMIS registration form</h1><p>Signed in as {user.email}. Your record is saved privately to your account.</p></section>
      <form className="nemis-form" onSubmit={handleSubmit}>
        <section className="nemis-form-section"><h2>Student details</h2><div className="nemis-fields">{fields.slice(0, 6).map(([name, label, type, required]) => <label key={name}>{label}{required && <span> *</span>}<input type={type} name={name} value={record[name]} onChange={(event) => update(name, event.target.value)} required={required} /></label>)}<fieldset className="nemis-radio"><legend>Gender <span>*</span></legend>{['Female', 'Male'].map((gender) => <label key={gender}><input type="radio" name="gender" value={gender} checked={record.gender === gender} onChange={() => update('gender', gender)} required />{gender}</label>)}</fieldset></div></section>
        <section className="nemis-form-section"><h2>Home location</h2><div className="nemis-fields">{fields.slice(6, 11).map(([name, label, type, required]) => <label key={name}>{label}{required && <span> *</span>}<input type={type} name={name} value={record[name]} onChange={(event) => update(name, event.target.value)} required={required} /></label>)}</div></section>
        <section className="nemis-form-section"><h2>Parent or guardian details</h2><div className="nemis-fields">{fields.slice(11).map(([name, label, type, required]) => <label key={name}>{label}{required && <span> *</span>}<input type={type} name={name} value={record[name]} onChange={(event) => update(name, event.target.value)} required={required} /></label>)}<label>Parent/guardian name for declaration <span>*</span><input type="text" value={record.guardianName} onChange={(event) => update('guardianName', event.target.value)} required /></label><label>Type full name as signature <span>*</span><input type="text" value={record.declarationSignature} onChange={(event) => update('declarationSignature', event.target.value)} required /></label><label>Declaration date <span>*</span><input type="date" value={record.declarationDate} onChange={(event) => update('declarationDate', event.target.value)} required /></label></div></section>
        <section className="nemis-form-section"><h2>Medical information and support</h2><fieldset className="nemis-checks"><legend>Select any applicable conditions</legend>{['Asthma', 'Diabetes', 'Anaemia', 'Epilepsy', 'None'].map((item) => <label key={item}><input type="checkbox" checked={record.medicalNeeds.includes(item)} onChange={(event) => update('medicalNeeds', event.target.checked ? (item === 'None' ? ['None'] : [...record.medicalNeeds.filter((value) => value !== 'None'), item]) : record.medicalNeeds.filter((value) => value !== item))} />{item}</label>)}</fieldset><fieldset className="nemis-radio"><legend>Does the student have a disability?</legend>{['Yes', 'No'].map((value) => <label key={value}><input type="radio" name="disability" value={value} checked={record.hasDisability === value} onChange={() => update('hasDisability', value)} />{value}</label>)}</fieldset></section>
        <p className="nemis-privacy-note">This form contains private student and family information. Submit it only if you are authorized to provide these details. Information is encrypted in the local database. Do not upload identity document images here.</p>
        {message && <p className="login-message" role={message.startsWith('NEMIS information saved') ? 'status' : 'alert'}>{message}</p>}
        {savedAt && <p className="nemis-saved">Last saved: {new Date(savedAt).toLocaleString()}</p>}
        <button className="nemis-submit" type="submit" disabled={busy}>{busy ? 'Saving…' : 'Save NEMIS record'} <ArrowRight size={16} /></button>
      </form>
    </main>
  )
}

export default Nemis
