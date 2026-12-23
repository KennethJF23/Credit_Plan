export default function ActionList({ actions, done, setDone }) {
  if (!actions) {
    return (
      <>
        <h1>Action list</h1>
        <p>Fill in the planner first to get your actions.</p>
        <a className="btn" href="#/dashboard">Go to planner</a>
      </>
    )
  }

  const count = actions.filter((a) => done.includes(a.title)).length
  const toggle = (title) =>
    setDone(done.includes(title) ? done.filter((t) => t !== title) : [...done, title])

  return (
    <>
      <h1>Action list</h1>
      <div className="panel">
        <p><strong>{count} of {actions.length} done</strong></p>
        <progress value={count} max={actions.length} />
        {actions.map((a) => (
          <label className="check" key={a.title}>
            <input type="checkbox" checked={done.includes(a.title)} onChange={() => toggle(a.title)} />
            <span><strong>{a.title}.</strong> {a.detail}</span>
          </label>
        ))}
      </div>
    </>
  )
}