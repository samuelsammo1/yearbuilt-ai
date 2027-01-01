import { createFileRoute } from "@tanstack/react-router";
import { InsightsView } from "@/components/yearbuilt/workspace-views";
import { pageHead } from "@/lib/meta";

export const Route = createFileRoute("/insights")({
  component: InsightsView,
  head: () => pageHead("Insights", "Explore summaries calculated only from your archive entries."),
});