"use client";

import Link from "next/link";
import { FormEvent, useEffect, useState } from "react";

import { Button } from "@/components/ui/Button";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { cn } from "@/lib/utils";
import { UserRole } from "@/types/auth";

const roleCopy: Record<UserRole, { label: string; helper: string }> = {
  customer: {
    label: "Customer",
    helper: "Book appointments, track washes, and manage vehicles.",
  },
  business: {
    label: "Business Owner",
    helper: "Manage teams, slots, and schedules across locations.",
  },
};

interface RegisterFormProps {
  onSubmit?: (event: FormEvent<HTMLFormElement>, role: UserRole) => void;
}

export function RegisterForm({ onSubmit }: RegisterFormProps) {
  const [role, setRole] = useState<UserRole>("customer");
  const [phonePlaceholder, setPhonePlaceholder] = useState("+61 400 000 000");
  const [locationPlaceholder, setLocationPlaceholder] = useState("Sydney, NSW");

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone ?? "";

    const locationLookup: Record<string, string> = {
      "Australia/Sydney": "Sydney, NSW",
      "Australia/Melbourne": "Melbourne, VIC",
      "Australia/Brisbane": "Brisbane, QLD",
      "Australia/Perth": "Perth, WA",
      "Australia/Adelaide": "Adelaide, SA",
      "Australia/Hobart": "Hobart, TAS",
      "Australia/Darwin": "Darwin, NT",
      "Australia/Canberra": "Canberra, ACT",
    };

    const location =
      locationLookup[timeZone] ??
      (timeZone.startsWith("Australia/")
        ? timeZone.replace("Australia/", "").replace(/_/g, " ") + ", Australia"
        : "Sydney, NSW");

    const phone =
      timeZone.startsWith("Australia/") || timeZone === "Australia"
        ? "04XX XXX XXX"
        : "+61 2 6102 0000";

    setLocationPlaceholder(location);
    setPhonePlaceholder(phone);
  }, []);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSubmit?.(event, role);
  };

  return (
    <Card className="w-full max-w-2xl">
      <CardHeader>
        <CardTitle>Create your account</CardTitle>
        <CardDescription>
          {roleCopy[role].helper}
        </CardDescription>
      </CardHeader>
      <div className="mb-6 flex gap-3">
        {(
          Object.keys(roleCopy) as UserRole[]
        ).map((roleOption) => (
          <button
            key={roleOption}
            type="button"
            onClick={() => setRole(roleOption)}
            className={cn(
              "flex-1 rounded-xl border px-4 py-3 text-left transition",
              roleOption === role
                ? "border-blue-500 bg-blue-50 text-blue-700 dark:border-blue-400 dark:bg-blue-950/40 dark:text-blue-300"
                : "border-zinc-200 bg-white text-zinc-700 hover:border-zinc-300 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-zinc-600"
            )}
          >
            <span className="block text-sm font-semibold uppercase tracking-wide">
              {roleCopy[roleOption].label}
            </span>
            <span className="mt-1 block text-xs text-zinc-500 dark:text-zinc-400">
              {roleCopy[roleOption].helper}
            </span>
          </button>
        ))}
      </div>
      <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
        <div className="grid gap-4 md:grid-cols-2">
          <Input
            name="firstName"
            label="First name"
            placeholder="Jordan"
            autoComplete="given-name"
            required
          />
          <Input
            name="lastName"
            label="Last name"
            placeholder="Cole"
            autoComplete="family-name"
            required
          />
        </div>
        <Input
          name="email"
          type="email"
          label="Email"
          placeholder="you@example.com"
          autoComplete="email"
          required
        />
        <Input
          name="phone"
          type="tel"
          label="Phone number"
          placeholder={phonePlaceholder}
          autoComplete="tel"
        />
        {role === "customer" ? (
          <Input
            name="vehicle"
            label="Primary vehicle"
            placeholder="e.g. Honda Civic 2022"
          />
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            <Input
              name="businessName"
              label="Business name"
              placeholder="Sparkle & Shine Carwash"
              required
            />
            <Input
              name="location"
              label="Primary location"
              placeholder={locationPlaceholder}
              required
            />
          </div>
        )}
        <Input
          name="password"
          type="password"
          label="Password"
          placeholder="Create a secure password"
          autoComplete="new-password"
          required
          helperText="Use at least 8 characters with a mix of letters, numbers and symbols."
        />
        <Input
          name="confirmPassword"
          type="password"
          label="Confirm password"
          placeholder="Re-enter your password"
          autoComplete="new-password"
          required
        />
        <Button type="submit" fullWidth>
          Create Account
        </Button>
      </form>
      <p className="mt-6 text-center text-sm text-zinc-600 dark:text-zinc-400">
        Already have an account?{" "}
        <Link
          className="font-medium text-blue-600 hover:underline dark:text-blue-400"
          href="/login"
        >
          Sign in
        </Link>
      </p>
    </Card>
  );
}
