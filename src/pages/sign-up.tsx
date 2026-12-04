import { AuthForm } from "@/components/auth-form";
import { usePageMeta } from "@/lib/page-meta";

export default function SignUpPage() {
  usePageMeta("Sign up | Flight Price Notifier", "Create your Flight Price Notifier account.");
  return <AuthForm mode="sign-up" />;
}
