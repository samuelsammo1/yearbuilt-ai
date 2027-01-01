import { createFileRoute } from "@tanstack/react-router";
import { SettingsView } from "@/components/yearbuilt/workspace-views";
import { pageHead } from "@/lib/meta";

export const Route = createFileRoute("/settings")({
  component: SettingsView,
  head: () => pageHead("Archive Settings", "Manage your private personal account profile and review separate archive sharing controls."),
});