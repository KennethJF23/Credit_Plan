import { useState } from 'react'
import './App.css'

const factors = [
  { name: 'Payment history', impact: 'High impact', tip: 'Pay every EMI and card bill on time. Autopay helps.', tone: 'lilac' },
  { name: 'Credit utilisation', impact: 'High impact', tip: 'Try to use under 30% of your total card limit.', tone: 'lime' },
  { name: 'Credit age and mix', impact: 'Medium impact', tip: 'Keep old accounts open and balance loans with cards.', tone: 'sky' },
  { name: 'New enquiries', impact: 'Lower impact', tip: 'Space out applications for new loans and cards.', tone: 'peach' },
]

const steps = [
  ['Check', 'Enter your score and a few details about your cards and loans.'],
  ['Plan', 'Get a short list of actions, ordered by what matters most.'],
  ['Track', 'Mark actions done and record your score each month.'],
]

const bands = [
  { min: 300, label: 'Needs repair', note: 'Start by clearing overdue payments.' },
  { min: 650, label: 'Fair', note: 'Lower your card usage and avoid new debt.' },
  { min: 700, label: 'Good', note: 'Stay consistent to reach the top band.' },
  { min: 750, label: 'Excellent', note: 'Protect it: pay on time and review your report.' },
]

const stats = [
  ['300–900', 'Range of a CIBIL score'],
  ['4', 'Credit bureaus in India'],
  ['1', 'Free full report a year from each bureau'],
  ['<30%', 'Card usage to aim for'],
]

const features = [
  ['Actions in order', 'The changes that matter most come first.'],
  ['Plain language', 'No banking jargon, just what to do.'],
  ['Progress you can see', 'Compare your score month by month.'],
  ['No card needed', 'Try the tools without payment details.'],
]

const myths = [
  ['Checking my score lowers it.', 'Your own check is a soft enquiry and has no effect.'],
  ['Closing old cards helps.', 'It can shorten your history and raise your usage.'],
  ['Paying the minimum due is enough.', 'It avoids a missed payment, but interest builds and usage stays high.'],
]

const faqs = [
  ['Where do I get my score?', 'From CIBIL, Experian, Equifax or CRIF High Mark. Each gives one free full report a year.'],
  ['What if my report has a mistake?', 'Raise a dispute with the bureau and the lender that reported it.'],
  ['How fast can a score improve?', 'Lenders report periodically, so changes usually take a few months to show.'],
  ['Is a higher score a guarantee of approval?', 'No. Lenders also look at income, existing debt and their own rules.'],
]

function ScorePreview({ score, setScore }) {
  const band = bands.findLast((b) => score >= b.min)
  const angle = ((score - 300) / 600) * 180

  return (
    <div className="preview">
      <div className="gauge" style={{ '--angle': `${angle}deg` }}>
        <div className="gauge-value">
          <strong>{score}</strong>
          <span>{band.label}</span>
        </div>
      </div>
      <label htmlFor="score">Drag to your score</label>
      <input id="score" type="range" min="300" max="900" value={score}
        onChange={(e) => setScore(Number(e.target.value))} />
      <p aria-live="polite">{band.note}</p>
    </div>
  )
}

function Title({ children }) {
  return <h2 className="title">{children}</h2>
}

function Utilisation() {
  const [limit, setLimit] = useState(100000)
  const [spent, setSpent] = useState(45000)
  const used = limit > 0 ? Math.round((spent / limit) * 100) : 0

  return (
    <div className="calc">
      <label>Total card limit (₹)
        <input type="number" min="0" value={limit} onChange={(e) => setLimit(Number(e.target.value))} />
      </label>
      <label>Current balance (₹)
        <input type="number" min="0" value={spent} onChange={(e) => setSpent(Number(e.target.value))} />
      </label>
      <p aria-live="polite"><strong>{used}% used.</strong> {used > 30 ? 'Aim for 30% or less.' : 'Within the 30% guide.'}</p>
    </div>
  )
}

export default function App() {
  const [score, setScore] = useState(680)
  const current = bands.findLast((b) => score >= b.min)

  return (
    <>
      <header className="nav wrap">
        <a className="brand" href="#top">CreditPlan</a>
        <nav>
          <a href="#factors">Factors</a>
          <a href="#how">How it works</a>
          <a href="#tool">Calculator</a>
          <a href="#faq">FAQ</a>
        </nav>
        <a className="btn" href="#/dashboard">Open dashboard</a>
      </header>

      <main id="top">
        <section className="hero wrap" id="check">
          <div>
            <p className="pill">Free to try · Built for Indian borrowers</p>
            <h1>A credit plan that fits <span>your life</span></h1>
            <p className="lead">See where you stand, learn what is holding your score back and fix it one step at a time.</p>
            <div className="actions">
              <a className="btn" href="#/dashboard">Start my plan</a>
              <a className="btn ghost" href="#factors">See what affects it</a>
            </div>
          </div>
          <ScorePreview score={score} setScore={setScore} />
        </section>

        <div className="ribbon" aria-hidden="true">
          <div>
            {[0, 1].map((i) => (
              <span key={i}>Pay on time ✦ Use less of your limit ✦ Keep old accounts ✦ Check your report ✦ Borrow only what you need ✦ </span>
            ))}
          </div>
        </div>

        <section className="section wrap" id="factors">
          <Title>Pick what to fix</Title>
          <div className="grid">
            {factors.map((f) => (
              <article key={f.name} className={`card ${f.tone}`}>
                <small>{f.impact}</small>
                <h3>{f.name}</h3>
                <p>{f.tip}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section wrap">
          <div className="stats">
            {stats.map(([value, label]) => (
              <div key={label}><strong>{value}</strong><span>{label}</span></div>
            ))}
          </div>
        </section>

        <section className="section wrap" id="how">
          <Title>How it works</Title>
          <ol className="steps">
            {steps.map(([title, text]) => (
              <li key={title}>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>

          <div className="features">
            {features.map(([title, text]) => (
              <div key={title}><h3>{title}</h3><p>{text}</p></div>
            ))}
          </div>
        </section>

        <section className="section wrap split">
          <div>
            <Title>Start where you are</Title>
            <p className="lead">Pick your band to update the gauge and see your first move.</p>
          </div>
          <div className="levels">
            {bands.map((b) => (
              <button key={b.min} type="button" aria-pressed={current === b} onClick={() => setScore(b.min)}>
                <strong>{b.label}</strong>
                <span>{b.note}</span>
              </button>
            ))}
          </div>
        </section>


        

        <section className="section wrap split" id="tool">
          <div>
            <Title>Check your card usage</Title>
            <p className="lead">Enter two numbers to see your usage.</p>
          </div>
          <Utilisation />
        </section>

        <section className="section wrap">
          <Title>Myths, cleared up</Title>
          <div className="myths">
            {myths.map(([myth, fact]) => (
              <article key={myth}>
                <h3>“{myth}”</h3>
                <p>{fact}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section wrap" id="faq">
          <Title>Common questions</Title>
          {faqs.map(([q, a]) => (
            <details key={q}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </section>

        <section className="cta wrap">
          <h2>Start with one small step</h2>
          <p>Find your band and see what to do next.</p>
          <a className="btn" href="#/dashboard">Open dashboard</a>
        </section>
      </main>

      <footer>
        <div className="wrap foot">
          <div>
            <span className="brand">CreditPlan</span>
            <p>Small, steady steps to a healthier score.</p>
          </div>
          <nav aria-label="Footer">
            <a href="#factors">Factors</a>
            <a href="#how">How it works</a>
            <a href="#tool">Calculator</a>
            <a href="#faq">FAQ</a>
          </nav>
          <small>Educational guidance only, not financial advice.</small>
        </div>
      </footer>
    </>
  )
}