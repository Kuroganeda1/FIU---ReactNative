/** Concept → Topic → Lesson tree + unlock helpers (MVP, no backend). */

export type LessonQuestion =
  | {
      type: "multiple-choice" | "tap-correct";
      prompt: string;
      options: string[];
      answer: string;
    }
  | {
      type: "fill-blank";
      prompt: string;
      answer: string;
      placeholder: string;
    };

export type Lesson = {
  id: string;
  title: string;
  concept: string;
  example: string;
  xpReward: number;
  question: LessonQuestion;
  /** Open mission — highlighted in UI; still uses same progression rules */
  isMission?: boolean;
};

export type Topic = {
  id: string;
  title: string;
  subtitle: string;
  lessons: Lesson[];
};

export type Concept = {
  id: string;
  title: string;
  description: string;
  topics: Topic[];
};

export const concepts: Concept[] = [
  {
    id: "finance-yourself",
    title: "Finance Yourself",
    description: "Personal money, business decisions, and when debt helps or hurts.",
    topics: [
      {
        id: "fy-fundamentals",
        title: "Money fundamentals",
        subtitle: "Income, planning, and your money picture",
        lessons: [
          {
            id: "fy-income-vs-flow",
            title: "Income vs cash flow",
            concept: "Income is what comes in; cash flow is what’s left after must-pay bills each month.",
            example: "You earn $3k but rent + minimums are $2.8k — tight flow even with OK income.",
            xpReward: 20,
            isMission: true,
            question: {
              type: "multiple-choice",
              prompt: "Which matters most for affording a surprise bill?",
              options: ["Only headline salary", "Cash left after basics", "Social media flex"],
              answer: "Cash left after basics",
            },
          },
          {
            id: "fy-net-worth-mindset",
            title: "What “net worth” means",
            concept: "Net worth ≈ what you own minus what you owe — a snapshot, not a grade.",
            example: "Small positive net worth early in life is normal; growing it over time is the game.",
            xpReward: 20,
            question: {
              type: "tap-correct",
              prompt: "Tap the best description:",
              options: ["Only salary", "Assets minus debts", "Only rent"],
              answer: "Assets minus debts",
            },
          },
        ],
      },
      {
        id: "fy-credit-debt",
        title: "Credit & debt signals",
        subtitle: "Scores, payments, and high-interest traps",
        lessons: [
          {
            id: "fy-on-time-payments",
            title: "On-time payments",
            concept: "Lenders care that you pay reliably — that builds trust.",
            example: "One missed card payment can linger and make future loans pricier.",
            xpReward: 25,
            question: {
              type: "fill-blank",
              prompt: "Paying on ____ keeps credit healthier.",
              answer: "time",
              placeholder: "one word",
            },
          },
          {
            id: "fy-high-interest-first",
            title: "Attack high interest",
            concept: "High APR debt grows fastest — it often beats “investing first.”",
            example: "22% card debt vs 7% market return — pay the card first.",
            xpReward: 25,
            question: {
              type: "multiple-choice",
              prompt: "What usually grows debt fastest?",
              options: ["Low-rate mortgage", "High-interest card", "Automatic savings"],
              answer: "High-interest card",
            },
          },
        ],
      },
      {
        id: "fy-business-loans",
        title: "Business & loans",
        subtitle: "When a loan is reasonable vs rushed",
        lessons: [
          {
            id: "fy-planned-business",
            title: "What is a “planned well” business?",
            concept: "Clear offer, real customers, costs you can name, and runway if sales are slow.",
            example: "Written simple plan: who pays, how much, monthly burn, 3-month buffer.",
            xpReward: 30,
            isMission: true,
            question: {
              type: "multiple-choice",
              prompt: "Before a business loan, which is weakest if missing?",
              options: [
                "Idea how customers pay you",
                "A fancy logo only",
                "List of monthly costs",
              ],
              answer: "A fancy logo only",
            },
          },
          {
            id: "fy-when-loan-no",
            title: "When to skip the loan",
            concept: "If the model isn’t tested, debt adds pressure instead of fuel.",
            example: "No sales yet + loan = you owe whether the idea works.",
            xpReward: 30,
            question: {
              type: "tap-correct",
              prompt: "Tap the safer move when the plan is untested:",
              options: ["Max credit for inventory", "Small test + prove demand", "Ignore costs"],
              answer: "Small test + prove demand",
            },
          },
        ],
      },
    ],
  },
  {
    id: "budgeting",
    title: "Budgeting",
    description: "Plans, buffers, and spending you control.",
    topics: [
      {
        id: "bud-basics",
        title: "Budget basics",
        subtitle: "Needs first, then goals",
        lessons: [
          {
            id: "bud-needs-first",
            title: "Needs first",
            concept: "Cover housing, food, transport, minimums before fun spend.",
            example: "$900 rent due Friday — don’t spend it on a drop before that’s safe.",
            xpReward: 20,
            question: {
              type: "multiple-choice",
              prompt: "What should you protect first in a tight month?",
              options: ["Concert tickets", "Rent and minimums", "New sneakers"],
              answer: "Rent and minimums",
            },
          },
          {
            id: "bud-paycheck-buckets",
            title: "Paycheck buckets",
            concept: "Split money by purpose so you don’t accidentally spend rent.",
            example: "Checking for bills, separate pot for spending, auto-save $50.",
            xpReward: 25,
            question: {
              type: "tap-correct",
              prompt: "Tap the habit that reduces ‘accidentally broke’ weeks:",
              options: ["One account chaos", "Named buckets / transfers", "Ignore balances"],
              answer: "Named buckets / transfers",
            },
          },
        ],
      },
      {
        id: "bud-emergency",
        title: "Emergency fund",
        subtitle: "Buffer before investing hype",
        lessons: [
          {
            id: "bud-emergency-why",
            title: "Why a starter fund",
            concept: "Even $500 first stops small shocks from becoming debt.",
            example: "Flat tire + starter fund = no card swipe at 26% APR.",
            xpReward: 25,
            question: {
              type: "multiple-choice",
              prompt: "Best first emergency target for many beginners?",
              options: ["$50", "$500 starter", "$50k day one"],
              answer: "$500 starter",
            },
          },
        ],
      },
      {
        id: "bud-habits",
        title: "Tracking habits",
        subtitle: "Know where money went",
        lessons: [
          {
            id: "bud-review-weekly",
            title: "5-minute weekly review",
            concept: "Short reviews beat perfect spreadsheets for many people.",
            example: "Sunday: check subs, food spend, any bill coming — adjust once.",
            xpReward: 20,
            question: {
              type: "fill-blank",
              prompt: "A quick weekly ____ beats ignoring accounts.",
              answer: "review",
              placeholder: "one word",
            },
          },
        ],
      },
    ],
  },
  {
    id: "investing",
    title: "Investing",
    description: "Why markets exist, risk, and boring beats flashy.",
    topics: [
      {
        id: "inv-why",
        title: "Why invest",
        subtitle: "Time and growth",
        lessons: [
          {
            id: "inv-time-value",
            title: "Money can work over time",
            concept: "Investing is buying assets that may grow — not a guaranteed game.",
            example: "Starting small early often beats waiting for a “perfect” lump sum.",
            xpReward: 25,
            question: {
              type: "multiple-choice",
              prompt: "Investing always means:",
              options: [
                "Zero risk",
                "Possible upside and possible losses",
                "Free money",
              ],
              answer: "Possible upside and possible losses",
            },
          },
        ],
      },
      {
        id: "inv-risk",
        title: "Risk vs return",
        subtitle: "No reward without risk",
        lessons: [
          {
            id: "inv-risk-tradeoff",
            title: "The tradeoff",
            concept: "Higher possible return usually means bumpier ride.",
            example: "All-in one stock might moon or crater; broad funds spread company risk.",
            xpReward: 28,
            question: {
              type: "tap-correct",
              prompt: "Tap the most diversified beginner-friendly idea:",
              options: ["One meme stock only", "Broad index fund mindset", "Hide cash only forever"],
              answer: "Broad index fund mindset",
            },
          },
        ],
      },
      {
        id: "inv-start",
        title: "Getting started",
        subtitle: "Basics before tricks",
        lessons: [
          {
            id: "inv-order-operations",
            title: "Order of operations",
            concept: "High-interest debt and small emergency fund often come before heavy investing.",
            example: "22% card balance vs 8% long-term market — math usually says fix card first.",
            xpReward: 30,
            isMission: true,
            question: {
              type: "multiple-choice",
              prompt: "Usually prioritize before large investing:",
              options: [
                "High-interest debt wrecking cash flow",
                "More concert tickets",
                "A new phone yearly",
              ],
              answer: "High-interest debt wrecking cash flow",
            },
          },
        ],
      },
    ],
  },
];

export type LessonLocation = {
  concept: Concept;
  topicIndex: number;
  lessonIndex: number;
};

export function getConceptById(id: string): Concept | undefined {
  return concepts.find((c) => c.id === id);
}

export function getOrderedLessonIdsForConcept(conceptId: string): string[] {
  const c = getConceptById(conceptId);
  if (!c) return [];
  return c.topics.flatMap((t) => t.lessons.map((l) => l.id));
}

export function findLessonLocation(lessonId: string): LessonLocation | undefined {
  for (const concept of concepts) {
    for (let ti = 0; ti < concept.topics.length; ti++) {
      const topic = concept.topics[ti];
      for (let li = 0; li < topic.lessons.length; li++) {
        if (topic.lessons[li].id === lessonId) {
          return { concept, topicIndex: ti, lessonIndex: li };
        }
      }
    }
  }
  return undefined;
}

export function findLessonById(lessonId: string): Lesson | undefined {
  const loc = findLessonLocation(lessonId);
  if (!loc) return undefined;
  return loc.concept.topics[loc.topicIndex].lessons[loc.lessonIndex];
}

/** First lesson of each concept’s first topic is always open; rest sequential within concept. */
export function isLessonUnlocked(lessonId: string, completedLessonIds: string[]): boolean {
  const loc = findLessonLocation(lessonId);
  if (!loc) return false;
  if (loc.topicIndex === 0 && loc.lessonIndex === 0) return true;
  const ordered = getOrderedLessonIdsForConcept(loc.concept.id);
  const idx = ordered.indexOf(lessonId);
  if (idx <= 0) return true;
  return completedLessonIds.includes(ordered[idx - 1]);
}

export function isTopicUnlocked(
  conceptId: string,
  topicIndex: number,
  completedLessonIds: string[]
): boolean {
  if (topicIndex === 0) return true;
  const c = getConceptById(conceptId);
  if (!c) return false;
  const prev = c.topics[topicIndex - 1];
  return prev.lessons.every((l) => completedLessonIds.includes(l.id));
}

export function getConceptProgress(
  conceptId: string,
  completedLessonIds: string[]
): { completed: number; total: number; ratio: number } {
  const ids = getOrderedLessonIdsForConcept(conceptId);
  const completed = ids.filter((id) => completedLessonIds.includes(id)).length;
  const total = ids.length;
  return {
    completed,
    total,
    ratio: total > 0 ? completed / total : 0,
  };
}
