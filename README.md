# Family calendar

Printable A3 planner for next year: one landscape page per month, a row per family member in every day.

```sh
npm install
npm run dev
```

Open the page and press "Print / Save as PDF" (or ⌘P). Chrome picks up A3 landscape with no margins on its own.

Dates are edited in the four fields above the calendar (holidays, ours, relatives, extra), one per line: `dd.mm label`, or `dd.mm.yyyy label` to show years. Moving dates such as Easter are typed for the year being printed. Edits stay in the browser; the first-run lists are in `src/constants.ts`.
