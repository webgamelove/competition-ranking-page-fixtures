export function rankDailyPage(runs, day, { offset = 0, limit = 20 } = {}) {
  const eligible = runs.filter((run) => (
    run.day === day && run.mode === 'daily' && run.status === 'complete'
  ));
  eligible.sort((left, right) => (
    right.score - left.score || left.completedAt - right.completedAt || left.id - right.id
  ));

  let previousScore;
  let rank = 0;
  const ranked = eligible.map(({ id, score }, index) => {
    if (score !== previousScore) rank = index + 1;
    previousScore = score;
    return { id, score, rank };
  });

  return ranked.slice(offset, offset + limit);
}
