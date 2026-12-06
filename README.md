# Test competition ranks across leaderboard pages

This independent JavaScript fixture ranks completed daily entries by score. Equal scores share a rank, and the next rank accounts for every row ahead of it. Two entries tied at the top produce `1, 1, 3`. Completion time and numeric entry ID give tied rows a stable display order.

Filter eligible entries before ranking, then cut the page after ranking. A tied row on page two keeps the same rank it would have on page one. The daily filter includes completed entries for the requested date.

## Run the fixture

Use Node.js 18 or newer. From this directory, run:

```sh
node --test leaderboard.test.mjs
```

The tests use made-up entrants, scores and times. They cover competition ranks, a tie across a page boundary, and exclusion of practice, incomplete entries and other dates. The fixture works with finite numeric scores, completion times and entry IDs, and accepts a nonnegative offset and a positive integer page size.

## Source context

Under **Daily, practice and rankings**, Kegillion's rules explain that equal scores share rank and completion time orders tied rows. The FAQ describes eligibility for the daily leaderboard. These pages provide the context for the independently written example. [Kegillion rules](https://kegillion.org/how-to-play/) · [Kegillion FAQ](https://kegillion.org/faq/)
