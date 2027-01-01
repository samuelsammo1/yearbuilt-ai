import { createFileRoute } from "@tanstack/react-router";
import { GithubView } from "@/components/yearbuilt/workspace-views";
import { pageHead } from "@/lib/meta";

export const Route = createFileRoute("/github")({
  component: GithubView,
  head: () => pageHead("GitHub Import", "Preview and selectively import public GitHub repository metadata."),
});