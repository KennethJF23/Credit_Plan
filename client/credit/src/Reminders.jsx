import { useState } from 'react'

const stamp = (s) => s.replace(/[-:]|\.\d{3}/g, '')

export default function Reminders() {
  const [name, setName] = useState('')
  const [date, setDate] = useState('')
  const [before, setBefore] = useState(3)

  function download(e) {
    e.preventDefault()
    const day = Number(date.slice(8))
    // for the 29th to 31st, fall back to the last day in shorter months
    const rule = day > 28
      ? `FREQ=MONTHLY;BYMONTHDAY=${Array.from({ length: day - 27 }, (_, i) => 28 + i)};BYSETPOS=-1`
      : 'FREQ=MONTHLY'
    const title = `Pay ${name}`.replace(/[\\;,]/g, '\\$&')
    const ics = [
      'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//CreditPlan//EN', 'BEGIN:VEVENT',
      `UID:${Date.now()}@creditplan`, `DTSTAMP:${stamp(new Date().toISOString())}`,
      `DTSTART;VALUE=DATE:${stamp(date)}`, `RRULE:${rule}`, `SUMMARY:${title}`,
      'BEGIN:VALARM', `TRIGGER:-P${before}D`, 'ACTION:DISPLAY', `DESCRIPTION:${title}`, 'END:VALARM',
      'END:VEVENT', 'END:VCALENDAR',
    ].join('\r\n')
    const url = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' }))
    const a = document.createElement('a')
    a.href = url
    a.download = 'payment-reminder.ics'
    a.click()
    setTimeout(() => URL.revokeObjectURL(url), 1000)
  }

  return (
    <div className="center">
      <h1>Payment reminders</h1>
      <form className="panel fields" onSubmit={download}>
        <label>Card or loan name
          <input required value={name} onChange={(e) => setName(e.target.value)} placeholder="Car loan EMI" />
        </label>
        <label>Next due date
          <input type="date" required value={date} onChange={(e) => setDate(e.target.value)} />
        </label>
        <label>Remind me (days before)
          <input type="number" required min="1" max="15" step="1" value={before} onChange={(e) => setBefore(e.target.value)} />
        </label>
        <button className="btn">Download monthly reminder</button>
      </form>
      <p className="note">Open the downloaded file to add it to your calendar.</p>
    </div>
  )
}