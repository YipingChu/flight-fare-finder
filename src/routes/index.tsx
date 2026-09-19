import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BellRing, Eye, Plane, X } from "lucide-react";
import { Brand } from "@/components/brand";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/lib/auth-context";
import heroImage from "@/assets/taipei-night-flight.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Flight Price Notifier | 機票降價通知" },
      { name: "description", content: "設定航線與目標價，機票降價就通知你。從台北出發的熱門航線，自動追蹤最低票價。" },
      { property: "og:title", content: "Flight Price Notifier | 機票降價通知" },
      { property: "og:description", content: "Set a route and a target price — we email you when the fare drops." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const features = [
  {
    icon: Eye,
    number: "01",
    title: "盯緊熱門航線",
    english: "Always-on route watching",
    description: "從台北出發的熱門航線（東京、首爾），自動抓最低票價。",
  },
  {
    icon: BellRing,
    number: "02",
    title: "達標自動通知",
    english: "Target-price email alerts",
    description: "低於你設定的目標價，就寄 email 提醒你，附上立即訂購連結。",
  },
  {
    icon: X,
    number: "03",
    title: "隨時取消",
    english: "Cancel anytime",
    description: "月訂閱制，不想用隨時停，沒有綁約。",
  },
];

function Index() {
  const { user, loading } = useAuth();

  return (
    <main className="min-h-screen overflow-hidden bg-background">
      <section className="relative min-h-[90vh] border-b border-border">
        <img src={heroImage} alt="Night flight approaching Taipei" width={1536} height={1024} className="absolute inset-0 h-full w-full object-cover object-center" />
        <div className="hero-shade absolute inset-0" aria-hidden="true" />
        <div className="relative z-10 mx-auto flex min-h-[90vh] max-w-7xl flex-col px-5 sm:px-8 lg:px-12">
          <header className="flex items-center justify-between border-b border-foreground/10 py-5">
            <Brand />
            {!loading ? (
              <Button asChild variant={user ? "outline" : "default"}>
                <Link to={user ? "/app" : "/sign-in"}>
                  {user ? "Dashboard" : "Sign in / 登入"}
                  <ArrowRight />
                </Link>
              </Button>
            ) : <span className="h-9 w-28" />}
          </header>

          <div className="flex flex-1 items-end py-16 sm:items-center sm:py-24">
            <div className="max-w-4xl animate-rise">
              <div className="mb-6 inline-flex items-center gap-2 border-l-2 border-primary pl-3 text-xs font-semibold uppercase text-primary">
                <Plane className="size-4 -rotate-12" /> Taipei departures
              </div>
              <h1 className="font-display text-5xl font-semibold leading-[0.98] text-foreground sm:text-7xl lg:text-8xl">
                Flight Price<br />Notifier
              </h1>
              <p className="mt-8 max-w-2xl font-display text-2xl font-medium leading-snug text-foreground sm:text-4xl">
                設定航線與目標價，<br className="hidden sm:block" />機票降價就通知你
              </p>
              <p className="mt-5 max-w-xl text-base leading-7 text-muted-foreground sm:text-lg">
                Set a route and a target price — we email you when the fare drops.
              </p>
              <Button asChild size="lg" className="mt-9">
                <Link to={user ? "/app" : "/sign-up"}>
                  {user ? "Open dashboard" : "Start watching fares"}<ArrowRight />
                </Link>
              </Button>
            </div>
          </div>
          <div className="flex items-center gap-3 pb-7 text-xs text-muted-foreground">
            <span className="h-px w-10 bg-primary" /> TOKYO · SEOUL · MORE SOON
          </div>
        </div>
      </section>

      <section className="px-5 py-20 sm:px-8 sm:py-28" aria-labelledby="features-title">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 max-w-2xl">
            <p className="mb-3 text-xs font-semibold uppercase text-primary">How it works</p>
            <h2 id="features-title" className="font-display text-3xl font-semibold sm:text-5xl">別再每天重複搜尋票價。</h2>
          </div>
          <div className="grid gap-4 lg:grid-cols-3">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <article key={feature.number} className="feature-card group rounded-lg border border-border bg-card p-7 sm:p-8">
                  <div className="mb-12 flex items-start justify-between">
                    <span className="grid size-11 place-items-center rounded-md bg-accent text-primary"><Icon className="size-5" /></span>
                    <span className="font-mono text-xs text-muted-foreground">{feature.number}</span>
                  </div>
                  <h3 className="font-display text-xl font-semibold">{feature.title}</h3>
                  <p className="mt-1 text-sm font-medium text-primary">{feature.english}</p>
                  <p className="mt-5 text-sm leading-6 text-muted-foreground">{feature.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <footer className="border-t border-border px-5 py-8 sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Flight Price Notifier</p>
          <p>Built for flexible, budget-first travelers.</p>
        </div>
      </footer>
    </main>
  );
}
