import { AuthForm } from "@/components/auth-form";
import { usePageMeta } from "@/lib/page-meta";

export default function SignInPage() {
  usePageMeta("Sign in | Flight Price Notifier", "Sign in to manage your Flight Price Notifier account.");
  return <AuthForm mode="sign-in" />;
}
