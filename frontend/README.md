# Dashboard build — what to check before this works

## 1. File placement
Copy these into your existing `frontend/` folder, merging (don't wholesale
overwrite `tailwind.config.js` or `index.html` if they already have other
custom changes — merge the additions in manually if so):

```
tailwind.config.js          → frontend/tailwind.config.js (merge)
index.html                  → frontend/index.html (merge, just adds JetBrains Mono)
src/lib/api.js               → frontend/src/lib/api.js (check if one already exists first)
src/pages/useDashboardData.js → frontend/src/pages/useDashboardData.js
src/pages/DashboardPage.jsx   → frontend/src/pages/DashboardPage.jsx
src/pages/ActivityPage.jsx    → frontend/src/pages/ActivityPage.jsx
src/components/dashboard/*    → frontend/src/components/dashboard/
```

## 2. Add routes
In your router (likely `App.jsx`), add:
```jsx
<Route path="/dashboard" element={<DashboardPage />} />
<Route path="/activity" element={<ActivityPage />} />
```
Adjust `/investments`, `/deposits`, `/withdrawals`, `/settings` routes if
they don't already exist — the nav links point to these paths.

## 3. Confirm real API endpoint paths — this is the biggest unknown
`useDashboardData.js` and `ActivityPage.jsx` call these placeholder paths:
- `GET /investments/me`
- `GET /activity?limit=4` (dashboard) and `?limit=20&page=N` (activity page)
- `GET /profile/me`

These were guessed based on the naming pattern in your existing
`adminRoutes.js`, but that file only showed admin-side routes. Check your
backend's client-facing route files (not adminRoutes.js) for the real
paths and update the `api.get(...)` calls in `useDashboardData.js` and
`ActivityPage.jsx` to match.

## 4. Confirm expected response shape
The code expects:
```js
// GET /investments/me
{
  currentValue: 52140,
  percentChange: 6.2,
  weeklyValues: [{ label: 'Wk1', value: 45000 }, ...],
  aiBriefing: "Growth Plan tracking 1.4pts above model target this period.",
  plans: [{ id, name, value }, ...],
  allocation: { realEstate: 30, crypto: 20, stocks: 25, renewable: 15, privateCredit: 10 }
}

// GET /activity
{ items: [{ id, description, amount, date }, ...], totalCount: 14 }

// GET /profile/me
{ name: "Jane Doe", tier: "Growth tier" }
```
If your backend returns a different shape, either adjust the backend
response or adjust the destructuring in `useDashboardData.js` — whichever
is less disruptive to other parts of the app already relying on those
endpoints.

## 5. Auth token
`src/lib/api.js` reads the JWT from `localStorage.getItem('token')`. If
your existing login flow stores it under a different key, update that
line to match — otherwise requests will go out unauthenticated and your
`authMiddleware` will reject them.

## 6. Asset allocation data source
There's currently no backend field for allocation by category (real
estate, crypto, stocks, etc.) based on what we've seen of the backend so
far. This likely needs a new field or table before it can show real data
— until then it'll need mock/hardcoded data or the section should be
hidden.
