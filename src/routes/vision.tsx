import { createFileRoute } from "@tanstack/react-router";
import { VisionView } from "@/components/yearbuilt/workspace-views";
import { pageHead } from "@/lib/meta";

export const Route = createFileRoute("/vision")({
  component: VisionView,
  head: () => pageHead("2027 Vision Board", "Choose the goals and directions you want to carry into 2027."),
});