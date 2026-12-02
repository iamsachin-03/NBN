import type { NewsCategory } from "@/lib/types";
import { ALL_COVERAGE_DISTRICTS } from "@/lib/regions";

export const DISTRICTS = ALL_COVERAGE_DISTRICTS;

export const NEWS_CATEGORIES: NewsCategory[] = [
  "Politics",
  "Business",
  "Education",
  "Agriculture",
  "Infrastructure",
  "Health",
  "Crime",
  "Culture",
  "History",
  "Development",
];

export const CATEGORY_STORY_META: Record<
  string,
  { color: "green" | "orange" | "pink" | "blue"; emoji: string }
> = {
  Agriculture: { color: "green", emoji: "🌾" },
  Business: { color: "orange", emoji: "💼" },
  Education: { color: "orange", emoji: "📚" },
  Health: { color: "pink", emoji: "🏥" },
  Politics: { color: "blue", emoji: "🗳️" },
  Infrastructure: { color: "blue", emoji: "🛣️" },
  Crime: { color: "orange", emoji: "⚠️" },
  Culture: { color: "pink", emoji: "🎨" },
  History: { color: "orange", emoji: "🏛️" },
  Development: { color: "green", emoji: "📈" },
  Jobs: { color: "orange", emoji: "💼" },
};
