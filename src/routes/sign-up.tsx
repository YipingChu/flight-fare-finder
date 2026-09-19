import { createFileRoute } from "@tanstack/react-router";
import { AuthForm } from "@/components/auth-form";

export const Route = createFileRoute("/sign-up")({
  head: () => ({
    meta: [
      { title: "Sign up | Flight Price Notifier" },
      { name: "description", content: "Create your Flight Price Notifier account." },
      { property: "og:title", content: "Sign up | Flight Price Notifier" },
      { property: "og:description", content: "Create an account for flight price alerts." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: () => <AuthForm mode="sign-up" />,
});