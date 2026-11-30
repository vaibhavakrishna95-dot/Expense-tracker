s# Expense Tracker

A simple, dependency-free web app to log your spending, see totals, and view a chart of where your money goes.

## Features
- Add expenses with description, amount, category and date
- Totals for this month and all time
- Doughnut chart of spending by category (Chart.js)
- Delete single expenses or clear everything
- Data saved in your browser (localStorage), so it persists between visits
- Works on mobile; supports light and dark mode

## Run it
No build step. Open `index.html` in a browser, or serve the folder:

```bash
python -m http.server 8000
# then visit http://localhost:8000
```

## Deploy free with GitHub Pages
Repo **Settings → Pages → Deploy from a branch → main / (root)**. Your app goes live at
`https://YOUR-USERNAME.github.io/expense-tracker/`.

## Tech
HTML, CSS, vanilla JavaScript, [Chart.js](https://www.chartjs.org/).

## Ideas to extend
- Monthly budget with a warning
- Export to CSV
- Edit an existing expense
- Filter by month or category

## License
MIT
