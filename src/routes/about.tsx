import { createFileRoute } from "@tanstack/react-router";
import { AboutView } from "@/components/yearbuilt/workspace-views";
import { pageHead } from "@/lib/meta";

export const Route = createFileRoute("/about")({
  component: AboutView,
  head: () => pageHead("About & Methodology", "How YearBuilt AI handles facts, GitHub data, AI reflection, and privacy."),
});