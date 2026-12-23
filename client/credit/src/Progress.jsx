import { useState } from 'react'

const KEY = 'creditplan-progress'
const now = () => new Date().toLocaleDateString('en-CA').slice(0, 7)

function load() {
  try {
    const data = JSON.parse(localStorage.getItem(KEY))
    return Array.isArray(data) ? data : []
  } catch {
    return []
  }
}

export default function Progress() {
  const [entries, setEntries] = useState(load)
  const [month, setMonth] = useState(now)
  const [score, setScore] = useState('')

  function update(next) {
    setEntries(next)
    try {
      localStorage.setItem(KEY, JSON.stringify(next))
    } catch {
      // storage blocked: keep the entries for this visit only
    }
  }

  function add(e) {
    e.preventDefault()
    const others = entries.filter((x) => x.month !== month)
    update([...others, { month, score: Number(score) }].sort((a, b) => a.month.localeCompare(b.month)))
    setScore('')
  }

  const x = (i) => (entries.length === 1 ? 300 : 30 + (i * 540) / (entries.length - 1))
  const y = (s) => 180 - ((s - 300) / 600) * 150

  return (
    <div className="panel progress">
      <h2>Your progress</h2>
      <form onSubmit={add}>
        <input type="month" aria-label="Month" required value={month} onChange={(e) => setMonth(e.target.value)} />
        <input type="number" aria-label="Score" placeholder="Score" required min="300" max="900"
          value={score} onChange={(e) => setScore(e.target.value)} />
        <button className="btn">Save score</button>
      </form>
      {entries.length === 0 ? (
        <p>Save this month’s score to start your chart.</p>
      ) : (
        <>
          <svg viewBox="0 0 600 210" role="img" aria-label={entries.map((p) => `${p.month}: ${p.score}`).join(', ')}>
            <polyline fill="none" stroke="var(--brand)" strokeWidth="4" points={entries.map((p, i) => `${x(i)},${y(p.score)}`).join(' ')} />
            {entries.map((p, i) => (
              <g key={p.month} textAnchor="middle" fontSize="13">
                <circle cx={x(i)} cy={y(p.score)} r="6" fill="var(--brand)" />
                <text x={x(i)} y={y(p.score) - 12}>{p.score}</text>
                {(entries.length <= 8 || i === 0 || i === entries.length - 1) && <text x={x(i)} y="202">{p.month}</text>}
              </g>
            ))}
          </svg>
          <button type="button" className="btn ghost" onClick={() => update([])}>Clear history</button>
        </>
      )}
    </div>
  )
}