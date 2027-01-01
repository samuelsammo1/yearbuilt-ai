import { createFileRoute } from "@tanstack/react-router";
import { Overview } from "@/components/yearbuilt/overview";
import { pageHead } from "@/lib/meta";

export const Route = createFileRoute("/")({
  component: Overview,
  head: () => pageHead("Overview", "Your year in code, gathered into a private developer archive."),
});
