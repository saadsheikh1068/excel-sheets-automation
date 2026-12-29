# How This Workbook Works (Sample, Fictional Data)

- **Dashboard** — totals, status counts, revenue by region (SUMIFS), INDEX/MATCH price lookup, bar chart.
- **Data** — 36 fictional orders; Revenue is a formula (=Units x Unit Price); Region/Product/Status are validated dropdowns; Pending rows highlight automatically.
- **Summary** — region x product matrix built with two-criteria SUMIFS (pivot-style, but always up to date with no manual refresh).
- **PriceList** — lookup source for INDEX/MATCH.
- **Apps Script** (`scripts/apps-script/Code.gs`) — menu with weekly auto-report and duplicate finder for Google Sheets.

Compatibility: formulas use SUMIFS/COUNTIFS/INDEX/MATCH so the file works in current and older Excel and in Google Sheets. Apps Script runs only inside Google Sheets.
