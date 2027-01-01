import { createFileRoute } from "@tanstack/react-router";
import { ChallengeView } from "@/components/yearbuilt/workspace-views";
import { pageHead } from "@/lib/meta";

export const Route = createFileRoute("/challenge")({
  component: ChallengeView,
  head: () => pageHead("Challenge Submission", "YearBuilt AI's preparation for the DEV Community New Year Challenge 2026."),
});