import { useState } from 'react'
import './Plan.css'

const API = import.meta.env.VITE_API_URL
  || (import.meta.env.PROD ? 'https://credit-plan.onrender.com' : 'http://localhost:5000')

const inputs = [
  ['score', 'Current credit score (300–900)', 300, 900],
  ['cardLimit', 'Total card limit (₹)', 0, 1e9],
  ['cardBalance', 'Current card balance (₹)', 0, 1e9],
  ['missedPayments', 'Missed payments, last 12 months', 0, 100],
  ['creditAgeYears', 'Age of oldest account (years)', 0, 80],
  ['recentEnquiries', 'Recent loan or card applications', 0, 100],
]

export default function Plan({ form, setForm, plan, setPlan }) {
  const { base, result } = plan || {}
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function submit(e) {
    e.preventDefault()
    setLoading(true)
    setError('')
    setPlan(null)
    try {
      const body = Object.fromEntries(inputs.map(([key]) => [key, Number(form[key])]))
      const res = await fetch(`${API}/api/analyze`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.errors?.join('. ') || 'Request failed')
      setPlan({ base: body, result: data })
    } catch (err) {
      setError(err instanceof TypeError ? 'Cannot reach the server. Check that it is running.' : err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="plan">
      <h1>Build your plan</h1>

      <div className="plan-grid">
        <form className="plan-form" onSubmit={submit}>
          {inputs.map(([key, label, min, max]) => (
            <label key={key}>{label}
              <input type="number" required min={min} max={max} step="any" value={form[key] ?? ''}
                onChange={(e) => setForm({ ...form, [key]: e.target.value })} />
            </label>
          ))}
          <button className="btn" disabled={loading}>{loading ? 'Building…' : 'Get my plan'}</button>
          {error && <p role="alert" className="error">{error}</p>}
        </form>

        <section aria-live="polite">
          {!result && <p>Fill in your details to see your actions here.</p>}
          {result && (
            <>
              <div className="summary">
                <strong>{result.score}</strong>
                <span>{result.band}{result.utilisation !== null && `, ${result.utilisation}% card usage`}</span>
              </div>
              <div className="print-only">
                <h2>Your details</h2>
                <p>Report date: {new Date().toLocaleDateString('en-IN')}</p>
                <ul>
                  {inputs.map(([key, label]) => <li key={key}>{label}: {base[key]}</li>)}
                </ul>
              </div>
              <h2>Your actions</h2>
              <ol className="actions-list">
                {result.actions.map((a) => (
                  <li key={a.title}><h3>{a.title}</h3><p>{a.detail}</p></li>
                ))}
              </ol>
              <h2>Good habits</h2>
              <ul>
                {result.tips?.map((t) => <li key={t.topic}>{t.text}</li>)}
              </ul>
              <button type="button" className="btn no-print" onClick={() => window.print()}>
                Download PDF report
              </button>
            </>
          )}
        </section>
      </div>

    </div>
  )
}