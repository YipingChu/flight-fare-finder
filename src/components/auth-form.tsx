import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { ArrowRight, LoaderCircle, LockKeyhole, Mail } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Brand } from "@/components/brand";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function AuthForm({ mode }: { mode: "sign-in" | "sign-up" }) {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const isSignIn = mode === "sign-in";

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setSubmitting(true);

    const result = isSignIn
      ? await supabase.auth.signInWithPassword({ email, password })
      : await supabase.auth.signUp({ email, password });

    setSubmitting(false);
    if (result.error) {
      setError(result.error.message);
      return;
    }
    await navigate({ to: "/app" });
  }

  return (
    <main className="auth-surface min-h-screen px-5 py-8 sm:px-8">
      <div className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-6xl flex-col">
        <header className="flex items-center justify-between">
          <Brand />
          <Link to="/" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
            Back to home
          </Link>
        </header>

        <div className="grid flex-1 place-items-center py-16">
          <section className="w-full max-w-md animate-rise" aria-labelledby="auth-title">
            <div className="mb-8">
              <p className="mb-3 text-xs font-semibold uppercase text-primary">機票降價通知</p>
              <h1 id="auth-title" className="font-display text-4xl font-semibold text-foreground">
                {isSignIn ? "Welcome back" : "Create your account"}
              </h1>
              <p className="mt-3 text-muted-foreground">
                {isSignIn ? "登入後查看你的航線追蹤。" : "開始準備你的第一個降價通知。"}
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5 rounded-lg border border-border bg-card p-6 shadow-panel sm:p-8">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <div className="relative">
                  <Mail className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                  <Input id="email" type="email" autoComplete="email" required value={email} onChange={(event) => setEmail(event.target.value)} className="h-11 pl-10" placeholder="you@example.com" />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <div className="relative">
                  <LockKeyhole className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                  <Input id="password" type="password" minLength={6} autoComplete={isSignIn ? "current-password" : "new-password"} required value={password} onChange={(event) => setPassword(event.target.value)} className="h-11 pl-10" placeholder="At least 6 characters" />
                </div>
              </div>
              {error ? <p role="alert" className="rounded-md border border-destructive/40 bg-destructive/10 px-3 py-2 text-sm text-destructive">{error}</p> : null}
              <Button type="submit" size="lg" className="w-full" disabled={submitting}>
                {submitting ? <LoaderCircle className="animate-spin" /> : null}
                {isSignIn ? "Sign in / 登入" : "Sign up / 註冊"}
                {!submitting ? <ArrowRight /> : null}
              </Button>
            </form>

            <p className="mt-6 text-center text-sm text-muted-foreground">
              {isSignIn ? "New here?" : "Already have an account?"}{" "}
              <Link to={isSignIn ? "/sign-up" : "/sign-in"} className="font-medium text-primary hover:underline">
                {isSignIn ? "Create an account" : "Sign in"}
              </Link>
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}