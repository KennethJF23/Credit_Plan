import { useEffect, useState } from 'react'

export default function WhatIf({ api, base }) {
  const [pay, setPay] = useState(0)
  const [noMissed, setNoMissed] = useState(false)
  const [noApply, setNoApply] = useState(false)
  const [monthly, setMonthly] = useState('')
  const [sim, setSim] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    const controller = new AbortController()
    const timer = setTimeout(async () => {
      try {
        const res = await fetch(`${api}/api/analyze`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          signal: controller.signal,
          body: JSON.stringify({
            ...base,
            cardBalance: Math.max(0, base.cardBalance - pay),
            missedPayments: noMissed ? 0 : base.missedPayments,
            recentEnquiries: noApply ? 0 : base.recentEnquiries,
          }),
        })
        if (!res.ok) throw new Error()
        setSim(await res.json())
        setError('')
      } catch (err) {
        if (err.name !== 'AbortError') setError('Could not update the simulation.')
      }
    }, 250)
    return () => {
      clearTimeout(timer)
      controller.abort()
    }
  }, [api, base, pay, noMissed, noApply])

  const excess = Math.max(0, base.cardBalance - pay - base.cardLimit * 0.3)
  let payoff = 'Enter a monthly payment to see your timeline.'
  if (base.cardLimit <= 0) payoff = 'Add a card limit in the planner to see a timeline.'
  else if (excess === 0) payoff = 'You are already at or under 30% usage.'
  else if (Number(monthly) > 0) {
    const months = Math.ceil(excess / Number(monthly))
    payoff = `About ${months} month${months > 1 ? 's' : ''} to reach 30% usage.`
  }

  return (
    <>
    <h1>What if and payoff</h1>
    <div className="panel whatif">
      <div>
        <h2>Try changes</h2>
      <label>Pay off ₹{pay.toLocaleString('en-IN')}
        <input type="range" min="0" max={base.cardBalance} step="any" value={pay}
          onChange={(e) => setPay(Math.round(Number(e.target.value)))} />
      </label>
      <label className="check">
        <input type="checkbox" checked={noMissed} onChange={(e) => setNoMissed(e.target.checked)} />
        No missed payments in the last 12 months
      </label>
      <label className="check">
        <input type="checkbox" checked={noApply} onChange={(e) => setNoApply(e.target.checked)} />
        No recent applications
      </label>
      <label>Monthly payment (₹)
        <input type="number" min="1" value={monthly} onChange={(e) => setMonthly(e.target.value)} />
      </label>
      <p aria-live="polite"><strong>{payoff}</strong></p>
      <p>Assumes no new spending and ignores interest and fees.</p>
      {error && <p role="alert" className="error">{error}</p>}
      </div>
      {sim && (
        <div className="result-box" aria-live="polite">
          <span>Card usage</span>
          <strong>{sim.utilisation === null ? 'No card' : `${sim.utilisation}%`}</strong>
          <p>Actions left:</p>
          <ul>{sim.actions.map((a) => <li key={a.title}>{a.title}</li>)}</ul>
        </div>
      )}
    </div>
    </>
  )
}