import { createFileRoute } from "@tanstack/react-router";
import { LandingPage } from "@/components/landing/landing";
import { preloadFont } from "@/lib/fonts";
import { siteUrl } from "@/lib/shared";

const title = "llama-dash — self-hosted inference gateway";
const description =
  "One UI for model state, request history, API keys, routing rules, and proxy metrics — fronting llama-swap and any OpenAI- or Anthropic-compatible upstream.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: `${siteUrl}/` },
    ],
    links: [preloadFont("geist.woff2")],
  }),
  component: Home,
});

function Home() {
  return <LandingPage />;
}
