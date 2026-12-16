import { describe, expect, test } from "bun:test";
import { getEngagementCountdown } from "./countdown";

describe("getEngagementCountdown", () => {
  test("computes days, hours, minutes before Dec 28, 2026", () => {
    const now = new Date("2026-12-16T18:00:00+05:30");
    const result = getEngagementCountdown("2026-12-28T00:00:00+05:30", now);
    expect(result).toEqual({ days: 11, hours: 6, minutes: 0, isPast: false });
  });

  test("clamps to zero when target date has passed", () => {
    const now = new Date("2026-12-29T10:00:00+05:30");
    const result = getEngagementCountdown("2026-12-28T00:00:00+05:30", now);
    expect(result).toEqual({ days: 0, hours: 0, minutes: 0, isPast: true });
  });
});
