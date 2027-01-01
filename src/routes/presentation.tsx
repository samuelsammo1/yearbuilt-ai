import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { PresentationView } from "@/components/yearbuilt/workspace-views";
import { pageHead } from "@/lib/meta";

export const Route = createFileRoute("/presentation")({
  validateSearch: z.object({
    projects: z.boolean().default(true),
    timeline: z.boolean().default(true),
  }),
  component: PresentationRoute,
  head: () => pageHead("Archive Preview", "Preview the fields selected for a possible public archive."),
});

function PresentationRoute() {
  const { projects, timeline } = Route.useSearch();
  return <PresentationView projects={projects} timeline={timeline} />;
}