# Feedback Hub (Giva)

A small fullstack app to collect customer feedback, analyze simple rule-based sentiment, detect themes, and visualize insights on a dashboard.

## Project Structure

```
Indijewel Task/
├── backend/            # Express + MongoDB (Atlas) APIs
│   ├── server.js       # App entry
│   ├── database.js     # Mongoose connection (reads MONGODB_URI)
│   ├── models/         # Mongoose models
│   ├── controllers/    # Request handlers
│   ├── routes/         # API routes
│   └── utils/          # Sentiment & theme detection
└── frontend/           # React (Vite) dashboard & form
    ├── src/components  # UI components
    └── src/services    # API calls
```

## Backend Setup

- Create `backend/.env` based on `backend/.env.example`:

```
MONGODB_URI=<your MongoDB Atlas connection string>
CORS_ORIGIN=http://localhost:5173
PORT=4000
```

- Install deps and run:

```
cd backend
npm install
npm run start
```

### APIs

- `POST /api/feedback` body: `{ productId, rating, reviewText }` → saves with sentiment and themes.
- `GET /api/feedback/:productId` → list feedback for a product.
- `GET /api/summary/:productId` → sentiment counts + theme counts + total.
- `GET /api/insights/:productId` → simple insights based on rules.

## Frontend Setup

- Optional: create `frontend/.env` to point to a custom backend URL.

```
VITE_API_URL=http://localhost:4000/api
```

- Install and start:

```
cd frontend
npm install
npm run dev
```

## Features Implemented

- Feedback form: product dropdown, rating (1–5), review text; submits via API.
- Rule-based sentiment: counts positive/negative keywords; neutral if tie.
- Theme detection: Comfort/Durability/Appearance keywords per assignment.
- Dashboard: Pie chart for sentiment, Bar chart for theme counts; auto-refresh after submission.
- Insight generator: Button computes high-level suggestions based on data.

## Notes

- No external sentiment libraries are used; logic is transparent and adjustable in `backend/utils`.
- If backend fails to start, ensure `MONGODB_URI` is correct and whitelisted in Atlas.