import { createFileRoute } from "@tanstack/react-router";
import { SheikhyApp } from "@/components/sheikhy-app";

export const Route = createFileRoute("/")({
  component: Home,
});

function Home() {
  return <SheikhyApp />;
}
