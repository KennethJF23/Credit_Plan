# CreditPlan

A solution that helps users improve their credit score by turning their current situation into clear, prioritised actions.

**Live demo:** https://credit-theta.vercel.app/
*(The backend is on a free tier, so the first request may take up to a minute.)*

## Features
- **Action planner:** personalised actions and good habits
- **Factor health:** ratings for payments, card usage, credit age and applications
- **What if and payoff:** effect of changes and months to reach 30% card usage
- **Payment reminders:** monthly calendar reminder (`.ics`)
- **Report check:** checklist for report errors, with dispute steps
- **Action list:** tick off actions and track progress
- **PDF report:** save your plan as a PDF

## Tech stack
- **Frontend:** React, Vite, CSS, Lenis
- **Backend:** Node.js, Express
- **Deployment:** Vercel (frontend), Render (backend)

## Run locally
```bash
# Backend (http://localhost:5000)
cd backend
npm install
npm start

# Frontend, in a second terminal
cd client/credit
npm install
npm run dev
```
To use a different backend, set `VITE_API_URL` for the frontend.

## API
| Method | Route | Purpose |
|---|---|---|
| GET | `/api/health` | Health check |
| GET | `/api/tips` | General credit tips |
| POST | `/api/analyze` | Returns band, card usage, actions and tips |

```json
{
  "score": 680,
  "cardLimit": 100000,
  "cardBalance": 45000,
  "missedPayments": 1,
  "creditAgeYears": 2,
  "recentEnquiries": 3
}
```

## Design choices
No login or database, so users' financial details are not stored. Recommendations use simple rules based on common credit guidance, not a bureau's scoring model. This is educational guidance, not financial advice.

## Next steps
Credit bureau data with user consent, then accounts and score history.
