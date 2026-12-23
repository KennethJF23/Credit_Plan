const express = require('express')

const app = express()
const PORT = process.env.PORT || 5000

app.use(express.json())
app.use((req, res, next) => {
  res.set({
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type',
  })
  if (req.method === 'OPTIONS') return res.sendStatus(204)
  next()
})

// [name, min, max]
const fields = [
  ['score', 300, 900],
  ['cardLimit', 0, 1e9],
  ['cardBalance', 0, 1e9],
  ['missedPayments', 0, 100],
  ['creditAgeYears', 0, 80],
  ['recentEnquiries', 0, 100],
]

const validate = (body = {}) =>
  fields
    .filter(([name, min, max]) => {
      const v = body[name]
      return typeof v !== 'number' || !Number.isFinite(v) || v < min || v > max
    })
    .map(([name, min, max]) => `${name} must be a number from ${min} to ${max}`)

const getBand = (score) => {
  if (score >= 750) return 'Excellent'
  if (score >= 700) return 'Good'
  if (score >= 650) return 'Fair'
  return 'Needs repair'
}

// General guidance, paraphrased from Indian lender and finance sites
const tips = [
  { topic: 'Payments', text: 'Set reminders or autopay so no EMI or card bill is missed.' },
  { topic: 'Usage', text: 'Keep card usage below 30%. A higher limit helps only if spending stays the same.' },
  { topic: 'Report', text: 'Review your credit report regularly and raise a dispute for any error.' },
  { topic: 'History', text: 'Keep old, well-managed accounts open.' },
  { topic: 'Applications', text: 'Space out loan and card applications.' },
  { topic: 'Dues', text: 'Clear overdue amounts in full where you can, rather than settling for less.' },
  { topic: 'Patience', text: 'Improvement is gradual and often takes several months to a year.' },
]

function analyze({ score, cardLimit, cardBalance, missedPayments, creditAgeYears, recentEnquiries }) {
  const actions = []
  const add = (priority, title, detail) => actions.push({ priority, title, detail })
  const utilisation = cardLimit > 0 ? Math.round((cardBalance / cardLimit) * 100) : null

  if (missedPayments > 0) {
    add(1, 'Clear overdue payments', 'Pay pending dues first, then set up autopay for every EMI and card bill.')
  }
  if (utilisation > 30) {
    const payDown = Math.ceil(cardBalance - cardLimit * 0.3)
    add(2, 'Lower your card usage', `You use ${utilisation}% of your limit. Pay down Rs ${payDown.toLocaleString('en-IN')} to reach 30%.`)
  }
  if (recentEnquiries > 2) {
    add(3, 'Pause new applications', 'Avoid applying for loans or cards for the next few months.')
  }
  if (creditAgeYears < 3) {
    add(4, 'Build your history', 'Keep your oldest account open and pay it on time.')
  }
  if (score < 650) {
    add(4, 'Consider a secured card', 'A card backed by a fixed deposit can help rebuild history if paid in full and on time.')
  }
  if (actions.length === 0) {
    add(5, 'Keep it up', 'Pay on time and check your credit report for errors.')
  }

  return { score, band: getBand(score), utilisation, actions, tips }
}

app.get('/api/health', (req, res) => res.json({ ok: true }))

app.get('/api/tips', (req, res) => res.json(tips))

app.post('/api/analyze', (req, res) => {
  const errors = validate(req.body)
  if (errors.length) return res.status(400).json({ errors })
  res.json(analyze(req.body))
})

app.listen(PORT, () => console.log(`API running on http://localhost:${PORT}`))