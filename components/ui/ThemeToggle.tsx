"use client";

import { HTMLAttributes, useMemo } from "react";
import { useTheme } from "next-themes";

import { cn } from "@/lib/utils";

import { Button } from "@/components/ui/Button";

const IconWrapper = ({
  children,
  ...props
}: HTMLAttributes<HTMLSpanElement>) => (
  <span
    {...props}
    className="inline-flex h-4 w-4 items-center justify-center"
  >
    {children}
  </span>
);

function SunIcon({ className }: { className?: string }) {
  return (
    <svg
      className={cn("h-4 w-4", className)}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="5" />
      <path d="M12 1v2" />
      <path d="M12 21v2" />
      <path d="m4.22 4.22 1.42 1.42" />
      <path d="m18.36 18.36 1.42 1.42" />
      <path d="M1 12h2" />
      <path d="M21 12h2" />
      <path d="m4.22 19.78 1.42-1.42" />
      <path d="m18.36 5.64 1.42-1.42" />
    </svg>
  );
}

function MoonIcon({ className }: { className?: string }) {
  return (
    <svg
      className={cn("h-4 w-4", className)}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  );
}

export function ThemeToggle() {
  const { theme, resolvedTheme, setTheme } = useTheme();

  const safeTheme = useMemo(() => {
    const isBrowser = typeof window !== "undefined";
    const preferredTheme = theme === "system" ? resolvedTheme : theme;
    if (!isBrowser) {
      return "light";
    }
    return preferredTheme ?? "light";
  }, [theme, resolvedTheme]);

  const isDark = safeTheme === "dark";

  const handleToggle = () => {
    setTheme(isDark ? "light" : "dark");
  };

  return (
    <Button
      type="button"
      variant="outline"
      onClick={handleToggle}
      aria-label="Toggle theme"
    >
      <IconWrapper aria-hidden>
        <SunIcon className="hidden dark:block" />
        <MoonIcon className="block dark:hidden" />
      </IconWrapper>
      <span className="ml-2 text-xs font-semibold">
        <span className="hidden dark:inline">Light mode</span>
        <span className="inline dark:hidden">Dark mode</span>
      </span>
    </Button>
  );
}
