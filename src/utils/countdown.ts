export interface CountdownResult {
  days: number;
  hours: number;
  minutes: number;
  isPast: boolean;
}

/**
 * Computes remaining days, hours, and minutes until `targetIso`.
 * Clamps all fields to 0 and sets `isPast: true` once the target is reached or passed.
 */
export function getEngagementCountdown(
  targetIso: string,
  now: Date = new Date()
): CountdownResult {
  const targetMs = new Date(targetIso).getTime();
  const diffMs = targetMs - now.getTime();

  if (Number.isNaN(targetMs) || diffMs <= 0) {
    return { days: 0, hours: 0, minutes: 0, isPast: true };
  }

  const totalMinutes = Math.floor(diffMs / 60_000);
  const days = Math.floor(totalMinutes / (60 * 24));
  const hours = Math.floor((totalMinutes % (60 * 24)) / 60);
  const minutes = totalMinutes % 60;

  return { days, hours, minutes, isPast: false };
}
