import { useState } from 'react'
import Plan from './Plan.jsx'
import Health from './Health.jsx'
import Reminders from './Reminders.jsx'
import ReportCheck from './ReportCheck.jsx'
import WhatIf from './WhatIf.jsx'
import ActionList from './ActionList.jsx'
import './Dashboard.css'

const API = import.meta.env.VITE_API_URL
  || (import.meta.env.PROD ? 'https://credit-plan.onrender.com' : 'http://localhost:5000')

const links = [
  ['dashboard', 'Planner'],
  ['health', 'Factor health'],
  ['whatif', 'What if'],
  ['reminders', 'Reminders'],
  ['report', 'Report check'],
  ['actions', 'Action list'],
]

export default function Dashboard({ route }) {
  const [form, setForm] = useState({})
  const [plan, setPlan] = useState(null) // { base, result }
  const [checked, setChecked] = useState([])
  const [done, setDone] = useState([])

  return (
    <div className="wrap dash">
      <header>
        <a className="brand" href="#top">CreditPlan</a>
        <nav aria-label="Dashboard">
          {links.map(([id, label]) => (
            <a key={id} href={`#/${id}`} aria-current={route === id ? 'page' : undefined}>{label}</a>
          ))}
        </nav>
        <a href="#top">← Home</a>
      </header>
      <main>
        {route === 'dashboard' && <Plan form={form} setForm={setForm} plan={plan} setPlan={setPlan} />}
        {route === 'health' && <Health base={plan?.base} />}
        {route === 'whatif' && (plan
          ? <WhatIf api={API} base={plan.base} />
          : <><h1>What if and payoff</h1><p>Fill in the planner first.</p><a className="btn" href="#/dashboard">Go to planner</a></>)}
        {route === 'reminders' && <Reminders />}
        {route === 'report' && <ReportCheck checked={checked} setChecked={setChecked} />}
        {route === 'actions' && <ActionList actions={plan?.result.actions} done={done} setDone={setDone} />}
      </main>
    </div>
  )
}