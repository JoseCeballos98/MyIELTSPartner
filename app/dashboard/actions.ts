"use server";

import type { WritingCriterion } from "@/lib/ielts";
import { WRITING_CRITERIA } from "@/lib/ielts";

export type CriterionBand = {
  criterion: WritingCriterion;
  band: number | null;
};

export type DashboardData = {
  overallBand: number | null;
  criterionBands: CriterionBand[];
  oceanCompleted: boolean;
  studyPlanStatus: "not_created" | "active" | "archived";
};

/**
 * Placeholder implementation: real band estimates arrive with the grading
 * pipeline, and OCEAN/study-plan status with their own modules. Shape is
 * final; values are not.
 */
export async function getDashboardData(userId: string): Promise<DashboardData> {
  void userId;

  return {
    overallBand: null,
    criterionBands: WRITING_CRITERIA.map((criterion) => ({
      criterion,
      band: null,
    })),
    oceanCompleted: false,
    studyPlanStatus: "not_created",
  };
}
