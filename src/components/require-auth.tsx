import { useEffect, useState } from "react";
import { Navigate, Outlet } from "react-router";
import type { User } from "@supabase/supabase-js";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/lib/auth-context";

export type AuthenticatedContext = { user: User };

/**
 * Client-side guard for signed-in pages. Verifies the session with Supabase
 * before rendering, redirects to /sign-in when there is no user, and passes
 * the user to child routes via the outlet context.
 */
export function RequireAuth() {
  const auth = useAuth();
  const [checked, setChecked] = useState<{ done: boolean; user: User | null }>({
    done: false,
    user: null,
  });

  useEffect(() => {
    let active = true;
    void supabase.auth.getUser().then(({ data, error }) => {
      if (active) setChecked({ done: true, user: error ? null : (data.user ?? null) });
    });
    return () => {
      active = false;
    };
  }, []);

  if (!checked.done) return null;

  // After the initial check, follow live auth changes (e.g. sign-out in another tab).
  const user = auth.loading ? checked.user : auth.user;
  if (!user) return <Navigate to="/sign-in" replace />;

  return <Outlet context={{ user } satisfies AuthenticatedContext} />;
}
