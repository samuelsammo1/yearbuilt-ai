import { createFileRoute } from "@tanstack/react-router";
import { StudioView } from "@/components/yearbuilt/workspace-views";
import { pageHead } from "@/lib/meta";

export const Route = createFileRoute("/studio")({
  component: StudioView,
  head: () => pageHead("AI Story Studio", "Reflect on selected archive facts with YearBuilt AI's Gemini story studio."),
});