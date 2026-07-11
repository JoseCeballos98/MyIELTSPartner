import { describe, expect, it } from "vitest";

import { getDashboardData } from "@/app/dashboard/actions";
import { WRITING_CRITERIA } from "@/lib/ielts";

describe("getDashboardData placeholder", () => {
  it("returns null bands for every writing criterion", async () => {
    const data = await getDashboardData("00000000-0000-0000-0000-000000000000");

    expect(data.overallBand).toBeNull();
    expect(data.criterionBands.map((c) => c.criterion)).toEqual([
      ...WRITING_CRITERIA,
    ]);
    expect(data.criterionBands.every((c) => c.band === null)).toBe(true);
  });

  it("reports OCEAN incomplete and no study plan", async () => {
    const data = await getDashboardData("00000000-0000-0000-0000-000000000000");

    expect(data.oceanCompleted).toBe(false);
    expect(data.studyPlanStatus).toBe("not_created");
  });
});
