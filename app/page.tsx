import Link from "next/link";

import { SiteHeader } from "@/components/layout/SiteHeader";

const features = [
  {
    title: "Aussie-grade security",
    description:
      "Role-based access built for Australian customers and operators keeps every booking compliant.",
  },
  {
    title: "Timezone-smart slot management",
    description:
      "Optimise rosters across AEDT and AEST locations with buffers, surge pricing, and team visibility.",
  },
  {
    title: "Tap-and-go customer flows",
    description:
      "Drivers pick their local site, vehicle, and available slot in moments—no phone calls required.",
  },
  {
    title: "Offline-ready operations",
    description:
      "Our PWA keeps booking data available even when forecourts drop offline, so service never stops.",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-white font-sans text-black dark:bg-black dark:text-white">
      <SiteHeader />
      <section className="mx-auto flex min-h-[calc(100vh-80px)] max-w-6xl flex-col justify-center gap-12 px-6 py-16 lg:flex-row lg:items-center lg:gap-24">
        <div className="flex-1 space-y-6">
          <span className="inline-flex items-center rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-blue-600 dark:bg-blue-950/40 dark:text-blue-300">
            Built for Australian carwashes
          </span>
          <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
            Run a high-trust carwash loved across Australia.
          </h1>
          <p className="max-w-xl text-lg leading-8 text-zinc-600 dark:text-zinc-400">
            Booking Bot delivers a secure, end-to-end booking system designed
            for Australian operators. Keep bays full, coordinate crews, and
            serve customers from Perth to Brisbane with localised tooling.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              href="/register"
              className="inline-flex items-center justify-center rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
            >
              Get started
            </Link>
            <Link
              href="/login"
              className="inline-flex items-center justify-center rounded-lg border border-zinc-300 px-5 py-3 text-sm font-semibold text-zinc-900 transition hover:bg-zinc-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-400 dark:border-zinc-700 dark:text-white dark:hover:bg-zinc-900"
            >
              Already registered?
            </Link>
          </div>
        </div>
        <div className="flex-1 space-y-4">
          <div className="grid gap-3 sm:grid-cols-2">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900"
              >
                <h2 className="text-lg font-semibold">{feature.title}</h2>
                <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
