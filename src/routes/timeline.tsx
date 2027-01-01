import { createFileRoute } from "@tanstack/react-router";
import { TimelineView } from "@/components/yearbuilt/workspace-views";
import { pageHead } from "@/lib/meta";

export const Route = createFileRoute("/timeline")({
  component: TimelineView,
  head: () => pageHead("Timeline", "Record the dated milestones that shaped your year in code."),
});