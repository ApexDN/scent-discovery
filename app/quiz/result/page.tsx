import type { Metadata } from "next";
import { ResultView } from "@/components/ResultView";

export const metadata: Metadata = {
  title: "Your Scent Finder Result",
  description:
    "Your three-piece fragrance sample box, with notes, match reasons, and a custom swap option.",
};

export default function QuizResultPage() {
  return <ResultView />;
}
