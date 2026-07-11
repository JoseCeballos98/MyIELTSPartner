/** IELTS Writing assessment criteria, in band-descriptor order. */
export const WRITING_CRITERIA = [
  "Task Achievement",
  "Coherence & Cohesion",
  "Lexical Resource",
  "Grammatical Range & Accuracy",
] as const;

export type WritingCriterion = (typeof WRITING_CRITERIA)[number];
