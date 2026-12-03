import { cookies } from "next/headers";
import { parseExperience, type ExperienceSettings } from "@/lib/experience";

export async function getExperience(): Promise<ExperienceSettings> {
  const store = await cookies();
  return parseExperience((name) => store.get(name)?.value);
}
