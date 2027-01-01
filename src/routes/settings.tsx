import { createFileRoute } from "@tanstack/react-router";
import { SettingsView } from "@/components/yearbuilt/workspace-views";
import { pageHead } from "@/lib/meta";

export const Route = createFileRoute("/settings")({
  component: SettingsView,
  head: () => pageHead("Archive Settings", "Edit your temporary archive profile and control its private preview."),
});