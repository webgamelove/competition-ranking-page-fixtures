import assert from 'node:assert/strict';
import test from 'node:test';

import { rankDailyPage } from './leaderboard.mjs';

const day = '2028-04-15';
const completed = [
  { id: 1, day, mode: 'daily', status: 'complete', score: 80, completedAt: 120 },
  { id: 2, day, mode: 'daily', status: 'complete', score: 90, completedAt: 200 },
  { id: 3, day, mode: 'daily', status: 'complete', score: 90, completedAt: 180 },
  { id: 4, day, mode: 'daily', status: 'complete', score: 90, completedAt: 180 },
];

test('ties share a rank while completion time controls their display order', () => {
  const rows = rankDailyPage(completed, day);

  assert.deepEqual(rows.map(({ id, rank }) => [id, rank]), [
    [3, 1], [4, 1], [2, 1], [1, 4],
  ]);
  assert.deepEqual(completed.map(({ id }) => id), [1, 2, 3, 4]);
});

test('pagination keeps the global rank after a tie crosses a page boundary', () => {
  const rows = rankDailyPage(completed, day, { offset: 2, limit: 2 });

  assert.deepEqual(rows.map(({ id, rank }) => [id, rank]), [[2, 1], [1, 4]]);
});

test('practice, incomplete entries and other dates never influence daily ranks', () => {
  const runs = [
    ...completed,
    { id: 5, day, mode: 'practice', status: 'complete', score: 100, completedAt: 150 },
    { id: 6, day, mode: 'daily', status: 'active', score: 100 },
    { id: 7, day: '2028-04-14', mode: 'daily', status: 'complete', score: 100, completedAt: 130 },
  ];

  assert.deepEqual(rankDailyPage(runs, day), rankDailyPage(completed, day));
});
