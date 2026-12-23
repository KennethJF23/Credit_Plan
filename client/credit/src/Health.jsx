const rate = (good, fair) => (good ? 'Good' : fair ? 'Fair' : 'Needs work')

export default function Health({ base }) {
  if (!base) {
    return (
      <>
        <h1>Factor health</h1>
        <p>Fill in the planner first to see your ratings.</p>
        <a className="btn" href="#/dashboard">Go to planner</a>
      </>
    )
  }

  const { cardLimit, cardBalance, missedPayments, creditAgeYears, recentEnquiries } = base
  const used = cardLimit > 0 ? (cardBalance / cardLimit) * 100 : null
  const cards = [
    ['Payments', `${missedPayments} missed in 12 months`, rate(missedPayments === 0, missedPayments === 1)],
    ['Card usage', used === null ? 'No card limit entered' : `${Math.round(used)}% of limit`,
      used === null ? 'No data' : rate(used <= 30, used <= 50)],
    ['Credit age', `${creditAgeYears} years`, rate(creditAgeYears >= 3, creditAgeYears >= 1)],
    ['Applications', `${recentEnquiries} recent`, rate(recentEnquiries <= 2, recentEnquiries <= 4)],
  ]

  return (
    <>
      <h1>Factor health</h1>
      <div className="health">
        {cards.map(([name, detail, status]) => (
          <article key={name} className={`panel ${status.split(' ')[0].toLowerCase()}`}>
            <h2>{name}</h2>
            <p>{detail}</p>
            <strong>{status}</strong>
          </article>
        ))}
      </div>
      <p className="note">These ratings are general guides, not bureau scoring.</p>
    </>
  )
}