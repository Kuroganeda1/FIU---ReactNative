/**
 * @deprecated Prefer importing from `@/data/curriculum`.
 * Flat list kept for convenience: every lesson across all concepts.
 */
import { concepts } from "./curriculum";

export type { Concept, Lesson, LessonQuestion, Topic } from "./curriculum";
export {
  concepts,
  findLessonById,
  findLessonLocation,
  getConceptById,
  getConceptProgress,
  getOrderedLessonIdsForConcept,
  isLessonUnlocked,
  isTopicUnlocked,
} from "./curriculum";

export const lessons = concepts.flatMap((c) => c.topics.flatMap((t) => t.lessons));
