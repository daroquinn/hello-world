# Expense Ledger

A single-file, offline-friendly tool for tracking expenses, debt payments, savings and investments.

Open `index.html` in any modern browser. No install or server is needed.

## Features

- **Paste a receipt.** Paste receipt text, or paste/drop/upload a receipt image. Images are read on your device with OCR (Tesseract.js). The tool picks out the vendor, date, total and a likely category and fills in the form so you can review it before saving.
- **Manual entry** for the four types: Expense, Debt payment, Savings, Investment. Vendors you have used before fill in their last category automatically.
- **Payment method**: expenses are marked as paid by credit, debit or cash. A debt payment can be marked as a credit card bill: it's recorded but not added to totals, because the purchases were already counted. The summary shows a tracked card balance (credit purchases minus card-bill payments).
- **Grouping** by pay month, vendor, category or type, with filters and search. Each group shows its subtotal and a per-type breakdown.
- **Monthly summary**: totals for each type in the selected pay month. Pay is entered as rates with a start month and an optional end month (a raise is a new rate from the month it starts), and the summary shows what's left and your savings rate. Choose **All time (cumulative)** as the pay month to see cumulative cash flow and savings/investment rates over your whole history.
- **History chart**: monthly totals (grouped bars) or cumulative running totals (lines), with a table view. You can toggle each series on or off.
- **Outlier highlighting**: expense and debt entries that cost much more than usual for their category are flagged in red. Detection uses a median/MAD robust z-score and has an adjustable sensitivity.
- **Your data stays in your browser** (localStorage). Use **Back up (JSON)** / **Restore** to keep a copy or move between devices, and **Export CSV** for spreadsheets.
