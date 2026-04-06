export function toProgressPercent(completedCount, totalCount) {
  if (totalCount <= 0) {
    return 0;
  }

  const normalized = Math.max(0, Math.min(completedCount, totalCount));
  return Math.round((normalized / totalCount) * 100);
}
