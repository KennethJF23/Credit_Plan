const items = [
  'My name, PAN, address and phone number are correct',
  'I recognise every loan and card listed',
  'No payment is wrongly marked late',
  'Closed accounts show as closed',
  'Balances and limits look right',
  'I recognise every enquiry',
]

export default function ReportCheck({ checked, setChecked }) {
  const toggle = (item) =>
    setChecked(checked.includes(item) ? checked.filter((x) => x !== item) : [...checked, item])

  return (
    <>
      <h1>Report check</h1>
      <div className="panel">
        <p><strong>{checked.length} of {items.length} checked.</strong> Tick what looks correct.</p>
        {items.map((item) => (
          <label className="check" key={item}>
            <input type="checkbox" checked={checked.includes(item)} onChange={() => toggle(item)} />
            {item}
          </label>
        ))}
      </div>
      <div className="panel">
        <h2>Found a mistake?</h2>
        <ol>
          <li>Note the account and what is wrong, and gather proof.</li>
          <li>Raise a dispute on the website of the bureau that issued the report.</li>
          <li>Tell the lender too, since it has to confirm the correction.</li>
          <li>Follow up if it is not resolved within 30 days.</li>
        </ol>
      </div>
    </>
  )
}