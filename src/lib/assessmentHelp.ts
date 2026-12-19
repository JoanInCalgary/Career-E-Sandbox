export interface AssessmentHelp {
  description: string;
  providerUrl: string;
  providerLabel: string;
  goodToKnow: string[];
}

export const ASSESSMENT_HELP: Record<string, AssessmentHelp> = {
  mbti: {
    description:
      "The Myers-Briggs Type Indicator maps how you perceive information and make decisions across four dichotomies: Introversion/Extraversion, Sensing/Intuition, Thinking/Feeling, and Judging/Perceiving.",
    providerUrl: "https://www.myersbriggs.org/my-mbti-personality-type/mbti-basics/",
    providerLabel: "Myers & Briggs Foundation",
    goodToKnow: [
      "Assertive (-A) types tend to be more calm and self-assured; Turbulent (-T) types are more self-conscious and perfection-driven.",
      "INTJ profiles often align with analytical, systems-oriented careers requiring deep focus.",
    ],
  },
  strengths: {
    description:
      "Pick every strength that describes how you like to work. There's no limit, so choose as many as feel true for you. Your picks help match you with careers that use what you're good at.",
    providerUrl: "",
    providerLabel: "",
    goodToKnow: [
      "Choose strengths you enjoy using, not just ones you're capable of.",
      "Selecting a handful of strengths usually gives sharper matches than selecting all of them.",
    ],
  },

  marketer: {
    description:
      "Conscious Marketer Archetypes draw from Jungian brand archetypes to reveal how you naturally communicate values and connect with audiences.",
    providerUrl: "https://yukaichou.com/gamification-analysis/brand-archetypes-jung-mark-pearson-twelve-personas/",
    providerLabel: "Jungian Brand Archetypes (Mark & Pearson)",
    goodToKnow: [
      "Sage archetypes excel in education, research, and advisory roles.",
      "Creator archetypes align with design, innovation, and product development paths.",
    ],
  },

  zodiac: {
    description:
      "The Chinese Zodiac assigns an animal and element based on birth year, used here as a supplementary cultural lens on personality tendencies.",
    providerUrl: "https://www.britannica.com/topic/Chinese-zodiac",
    providerLabel: "Chinese Zodiac Reference",
    goodToKnow: [
      "Used as a supplementary signal — weighted lower than validated psychometric frameworks.",
      "Dragon and Tiger signs are culturally associated with leadership and boldness.",
    ],
  },
  astro: {
    description:
      "Sun sign astrology provides a broad archetypal lens based on birth date.",
    providerUrl: "https://www.astro.com/astrology/in_sun_e.htm",
    providerLabel: "Astro.com",
    goodToKnow: [
      "Treated as a minor modifier in the matching engine, not a primary driver.",
      "Capricorn and Virgo signs often correlate with structured, detail-oriented preferences.",
    ],
  },
  additional: {
    description:
      "Optional inputs that enhance career path results. Enable only the fields relevant to you.",
    providerUrl: "https://www.onetonline.org/explore/interests/",
    providerLabel: "O*NET Interest Profiler",
    goodToKnow: [
      "Work Environment and Organizational Structure are single-select — pick one option each.",
      "Task Dislikes are multi-select — check all that apply to filter out incompatible roles.",
      "Demographic fields are optional and used only to refine recommendations.",
    ],
  },
};
