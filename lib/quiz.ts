import { fragrances, sets } from "@/data/catalog";
import type {
  DiscoverySet,
  Fragrance,
  Occasion,
  Vibe,
  Weather,
} from "@/lib/types";

export type QuizAnswers = {
  weather: Weather;
  occasion: Occasion;
  preference: "sweet" | "fresh" | "woody" | "spicy";
  intensity: "subtle" | "balanced" | "loud";
  personality: Vibe;
};

export type QuestionKey = keyof QuizAnswers;

export type QuizOption = {
  value: string;
  label: string;
  description: string;
  glyph: string;
};

export type QuizQuestion = {
  key: QuestionKey;
  eyebrow: string;
  question: string;
  helper: string;
  options: QuizOption[];
};

export type RankedFragrance = {
  fragrance: Fragrance;
  score: number;
  match: number;
  reasons: string[];
};

export type Recommendation = {
  answers: QuizAnswers;
  picks: RankedFragrance[];
  set: DiscoverySet | null;
  custom: boolean;
  createdAt: string;
};

export const quizQuestions: QuizQuestion[] = [
  {
    key: "weather",
    eyebrow: "Question 01",
    question: "What kind of weather are you dressing for?",
    helper: "Think about the next six weeks, not the whole year.",
    options: [
      {
        value: "hot",
        label: "Hot & humid",
        description: "Sun, sweat, open windows.",
        glyph: "☀",
      },
      {
        value: "mild",
        label: "Mild & in-between",
        description: "Layers, breezes, unpredictable skies.",
        glyph: "◐",
      },
      {
        value: "cold",
        label: "Cold & crisp",
        description: "Wool coats and radiator evenings.",
        glyph: "❄",
      },
    ],
  },
  {
    key: "occasion",
    eyebrow: "Question 02",
    question: "Where will you wear it most?",
    helper: "Pick the setting you actually have this week.",
    options: [
      {
        value: "gym",
        label: "Gym & everyday",
        description: "Movement, errands, fresh air.",
        glyph: "↗",
      },
      {
        value: "office",
        label: "Office & close quarters",
        description: "Desks, meetings, shared lifts.",
        glyph: "□",
      },
      {
        value: "date",
        label: "Date night",
        description: "Dinner, drinks, leaning in.",
        glyph: "◇",
      },
      {
        value: "night",
        label: "Late night out",
        description: "Music, taxis, the walk home.",
        glyph: "☾",
      },
      {
        value: "formal",
        label: "Dressed up",
        description: "Weddings, dinners, occasions.",
        glyph: "✦",
      },
    ],
  },
  {
    key: "preference",
    eyebrow: "Question 03",
    question: "Which direction pulls you in?",
    helper: "There is no wrong answer. This is about appetite.",
    options: [
      {
        value: "fresh",
        label: "Fresh & clean",
        description: "Citrus, green leaves, sea air.",
        glyph: "≈",
      },
      {
        value: "sweet",
        label: "Sweet & warm",
        description: "Vanilla, caramel, honey, amber.",
        glyph: "●",
      },
      {
        value: "woody",
        label: "Woody & grounded",
        description: "Cedar, sandalwood, oud, vetiver.",
        glyph: "▥",
      },
      {
        value: "spicy",
        label: "Spicy & bold",
        description: "Pepper, saffron, leather, incense.",
        glyph: "✳",
      },
    ],
  },
  {
    key: "intensity",
    eyebrow: "Question 04",
    question: "How much space should it take up?",
    helper: "Be honest about the rooms you walk into.",
    options: [
      {
        value: "subtle",
        label: "Close to the skin",
        description: "A secret for people who lean in.",
        glyph: "·",
      },
      {
        value: "balanced",
        label: "Balanced",
        description: "Noticed, but never announced.",
        glyph: "◦",
      },
      {
        value: "loud",
        label: "Make a statement",
        description: "A scent trail that arrives first.",
        glyph: "◉",
      },
    ],
  },
  {
    key: "personality",
    eyebrow: "Question 05",
    question: "What kind of scent person are you?",
    helper: "This decides how far we push the recommendation.",
    options: [
      {
        value: "classic",
        label: "Classic crowd-pleaser",
        description: "Easy to wear, hard to offend.",
        glyph: "○",
      },
      {
        value: "adventurous",
        label: "Adventurous & unexpected",
        description: "A little strange is a good thing.",
        glyph: "✧",
      },
    ],
  },
];

const weatherReasons: Record<Weather, string> = {
  hot: "Built for warm, humid days.",
  mild: "Made for in-between weather.",
  cold: "Warm enough for cold air.",
};

const occasionReasons: Record<Occasion, string> = {
  gym: "Fresh enough for movement and close quarters.",
  office: "Polished without filling the room.",
  date: "Designed to be noticed when someone leans in.",
  night: "Has the weight and trail for after dark.",
  formal: "Dressed-up enough for the occasion.",
};

const preferenceReasons = {
  fresh: "Leads with the clean, fresh notes you asked for.",
  sweet: "Brings the warm, sweet side you gravitate toward.",
  woody: "Centres the dry, woody profile you chose.",
  spicy: "Delivers the spice and heat you asked for.",
} as const;

const intensityReasons = {
  subtle: "Stays close to the skin.",
  balanced: "Projects just enough.",
  loud: "Makes a statement without apology.",
} as const;

const vibeReasons = {
  classic: "An easy, crowd-pleasing wear.",
  adventurous: "A slightly unexpected choice.",
} as const;

const intensityTargets = {
  subtle: 2,
  balanced: 3,
  loud: 5,
} as const;

function unique(values: string[]): string[] {
  return Array.from(new Set(values));
}

export function scoreFragrance(
  fragrance: Fragrance,
  answers: QuizAnswers,
): RankedFragrance {
  let score = 0;
  const reasons: string[] = [];

  if (fragrance.weather.includes(answers.weather)) {
    score += 5;
    reasons.push(weatherReasons[answers.weather]);
  }

  if (fragrance.occasions.includes(answers.occasion)) {
    score += 6;
    reasons.push(occasionReasons[answers.occasion]);
  }

  score += fragrance.traits[answers.preference] * 3;
  if (fragrance.traits[answers.preference] >= 4) {
    reasons.push(preferenceReasons[answers.preference]);
  }

  const intensityTarget = intensityTargets[answers.intensity];
  const intensityGap = Math.abs(fragrance.traits.intensity - intensityTarget);
  score += Math.max(0, 4 - intensityGap * 2);
  if (intensityGap <= 1) {
    reasons.push(intensityReasons[answers.intensity]);
  }

  if (fragrance.vibe.includes(answers.personality)) {
    score += 3;
    reasons.push(vibeReasons[answers.personality]);
  }

  score += fragrance.traits.longevity * 0.3;

  return {
    fragrance,
    score,
    match: Math.min(99, Math.round(68 + (score / 35) * 31)),
    reasons: unique(reasons).slice(0, 3),
  };
}

export function recommend(
  answers: QuizAnswers,
  catalog: Fragrance[] = fragrances,
  discoverySets: DiscoverySet[] = sets,
): Recommendation {
  const ranked = catalog
    .map((fragrance) => scoreFragrance(fragrance, answers))
    .sort((a, b) => b.score - a.score);

  const picks: RankedFragrance[] = [];
  const usedFamilies = new Set<string>();

  for (const item of ranked) {
    if (!usedFamilies.has(item.fragrance.family)) {
      picks.push(item);
      usedFamilies.add(item.fragrance.family);
    }
    if (picks.length === 3) break;
  }

  if (picks.length < 3) {
    for (const item of ranked) {
      if (!picks.some((pick) => pick.fragrance.id === item.fragrance.id)) {
        picks.push(item);
      }
      if (picks.length === 3) break;
    }
  }

  const pickIds = new Set(picks.map((pick) => pick.fragrance.id));
  const bestSet = discoverySets
    .map((set) => ({
      set,
      overlap: set.fragranceIds.filter((id) => pickIds.has(id)).length,
    }))
    .sort((a, b) => b.overlap - a.overlap)[0];

  const matchedSet = bestSet && bestSet.overlap >= 2 ? bestSet.set : null;

  return {
    answers,
    picks,
    set: matchedSet,
    custom: matchedSet === null,
    createdAt: new Date().toISOString(),
  };
}

export const quizStorageKey = "scent-scout-quiz-result";
