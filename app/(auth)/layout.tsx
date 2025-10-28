import { ThemeToggle } from "@/components/ui/ThemeToggle";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-zinc-50 via-white to-zinc-100 px-6 py-12 dark:from-zinc-950 dark:via-zinc-900 dark:to-zinc-950">
      <div className="w-full max-w-5xl">
        <div className="mb-6 flex items-center justify-end">
          <ThemeToggle />
        </div>
        <div className="mb-10 text-center">
          <h1 className="text-2xl font-semibold text-zinc-900 dark:text-white">
            Booking Bot Australia
          </h1>
          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
            Secure carwash scheduling for local customers and business owners.
          </p>
        </div>
        <div className="flex justify-center">{children}</div>
      </div>
    </div>
  );
}
