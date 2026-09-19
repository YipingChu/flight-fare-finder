import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useQueryClient } from "@tanstack/react-query";
import { BellRing, LogOut, Plane, Radar } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Brand } from "@/components/brand";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/_authenticated/app")({
  head: () => ({
    meta: [
      { title: "Dashboard | Flight Price Notifier" },
      { name: "description", content: "Your Flight Price Notifier dashboard." },
      { property: "og:title", content: "Dashboard | Flight Price Notifier" },
      { property: "og:description", content: "Manage your flight price alerts." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: AppDashboard,
});

function AppDashboard() {
  const { user } = Route.useRouteContext();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  async function handleSignOut() {
    await queryClient.cancelQueries();
    queryClient.clear();
    await supabase.auth.signOut();
    await navigate({ to: "/", replace: true });
  }

  return (
    <main className="min-h-screen bg-background">
      <header className="border-b border-border bg-background/90 px-5 py-4 backdrop-blur sm:px-8">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4">
          <Brand />
          <Button variant="outline" onClick={handleSignOut}>
            <LogOut /> Sign Out
          </Button>
        </div>
      </header>
      <section className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-24">
        <div className="mb-12 max-w-3xl animate-rise">
          <p className="mb-3 text-xs font-semibold uppercase text-primary">Dashboard</p>
          <h1 className="break-words font-display text-3xl font-semibold sm:text-5xl">Hi {user.email}</h1>
        </div>
        <div className="relative overflow-hidden rounded-lg border border-border bg-card p-7 shadow-panel sm:p-12">
          <div className="absolute right-8 top-8 hidden items-center gap-3 text-primary/30 sm:flex" aria-hidden="true">
            <Radar className="size-16 animate-pulse" />
            <Plane className="size-8 -rotate-12" />
          </div>
          <BellRing className="mb-7 size-7 text-primary" aria-hidden="true" />
          <h2 className="max-w-2xl font-display text-2xl font-semibold leading-snug sm:text-3xl">
            你的航線追蹤儀表板即將上線
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-7 text-muted-foreground">
            下一個里程碑會加上訂閱航線的功能。
          </p>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">
            Your dashboard is coming soon. Route-subscription will be added in the next milestone.
          </p>
        </div>
      </section>
    </main>
  );
}