import { createFileRoute } from "@tanstack/react-router";
import { ProjectsView } from "@/components/yearbuilt/workspace-views";
import { pageHead } from "@/lib/meta";

export const Route = createFileRoute("/projects")({
  component: ProjectsView,
  head: () => pageHead("Projects", "Document the projects, experiments, and technologies in your archive."),
});