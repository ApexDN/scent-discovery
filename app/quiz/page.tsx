import type { Metadata } from "next";
import { QuizExperience } from "@/components/QuizExperience";

export const metadata: Metadata = {
  title: "The Scent Finder Quiz",
  description:
    "Five quick questions about weather, occasion, and notes. Get a three-piece fragrance sample box built around how you actually live.",
};

export default function QuizPage() {
  return <QuizExperience />;
}
