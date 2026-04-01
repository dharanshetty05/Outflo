export function isToday(date) {
  if (!date) return false;

  const d = new Date(date);
  const today = new Date();

  return (
    d.getDate() === today.getDate() &&
    d.getMonth() === today.getMonth() &&
    d.getFullYear() === today.getFullYear()
  );
}

export function isOverdue(date) {
  if (!date) return false;

  const d = new Date(date);
  const today = new Date();

  // remove time for clean comparison
  today.setHours(0, 0, 0, 0);

  return d < today;
}