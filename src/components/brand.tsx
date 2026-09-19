import { Plane } from "lucide-react";
import { Link } from "@tanstack/react-router";

export function Brand() {
  return (
    <Link to="/" className="inline-flex items-center gap-3 text-foreground" aria-label="Flight Price Notifier home">
      <span className="grid size-9 place-items-center rounded-md bg-primary text-primary-foreground shadow-glow">
        <Plane className="size-4 -rotate-12" aria-hidden="true" />
      </span>
      <span className="font-display text-sm font-semibold tracking-normal sm:text-base">
        Flight Price Notifier
      </span>
    </Link>
  );
}