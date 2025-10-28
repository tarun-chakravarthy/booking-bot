import Link from "next/link";

import { ThemeToggle } from "@/components/ui/ThemeToggle";

export function SiteHeader() {
  return (
    <header className="w-full border-b border-zinc-200 bg-white/80 backdrop-blur dark:border-zinc-800 dark:bg-black/60">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <div className="space-y-1">
          <Link
            href="/"
            className="text-lg font-semibold tracking-tight text-blue-900 dark:text-blue-200"
          >
            Booking Bot Australia
          </Link>
          <p className="text-xs text-zinc-600 dark:text-zinc-400">
            Trusted digital bookings for Aussie carwash operators.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <ThemeToggle />
          <Link
            href="/login"
            className="hidden rounded-lg border border-zinc-300 px-3 py-1.5 text-sm font-medium text-zinc-900 transition hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-100 dark:hover:bg-zinc-900 sm:inline-flex"
          >
            Sign in
          </Link>
          <Link
            href="/register"
            className="hidden rounded-lg bg-blue-600 px-3 py-1.5 text-sm font-semibold text-white transition hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-400 sm:inline-flex"
          >
            Join now
          </Link>
        </div>
      </div>
    </header>
  );
}
