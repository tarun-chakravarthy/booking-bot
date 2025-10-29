"use client";

import Link from "next/link";
import { FormEvent, useEffect, useMemo, useState } from "react";
import { signUp } from "aws-amplify/auth";

import { Button } from "@/components/ui/Button";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { cn } from "@/lib/utils";
import { validateRegistration } from "@/lib/validation";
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

export function RegisterForm() {
  const [role, setRole] = useState<UserRole>("customer");
  const [phonePlaceholder, setPhonePlaceholder] = useState("+61 400 000 000");
  const [locationPlaceholder, setLocationPlaceholder] = useState("Sydney, NSW");
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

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

  const formatPhoneNumber = useMemo(
    () =>
      (value: FormDataEntryValue | null | undefined) => {
        const raw = value?.toString().trim();
        if (!raw) return undefined;

        if (raw.startsWith("+")) {
          return raw;
        }

        const digits = raw.replace(/\D/g, "");
        if (!digits) return undefined;

        if (digits.startsWith("61")) {
          return `+${digits}`;
        }

        if (digits.startsWith("0")) {
          return `+61${digits.slice(1)}`;
        }

        return `+${digits}`;
      },
    []
  );

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    setSuccess(null);

    const form = event.currentTarget;
    const formData = new FormData(form);
    const firstName = formData.get("firstName")?.toString().trim() ?? "";
    const lastName = formData.get("lastName")?.toString().trim() ?? "";
    const email = formData.get("email")?.toString().trim().toLowerCase() ?? "";
    const phone = formatPhoneNumber(formData.get("phone"));
    const password = formData.get("password")?.toString() ?? "";
    const confirmPassword = formData.get("confirmPassword")?.toString() ?? "";
    const businessName = formData.get("businessName")?.toString().trim();
    const location = formData.get("location")?.toString().trim();
    const vehicle = formData.get("vehicle")?.toString().trim();

    const validation = validateRegistration({
      email,
      password,
      confirmPassword,
      role,
    });

    if (!validation.valid) {
      setError(validation.message);
      return;
    }

    setIsLoading(true);

    try {
      const usernameBase = email.replace(/[^a-z0-9]/gi, "_").toLowerCase();
      const username =
        usernameBase.length >= 3 ? usernameBase : `user_${Date.now()}`;

      const userAttributes: Record<string, string> = {
        email,
        given_name: firstName,
        family_name: lastName,
        preferred_username: role,
        name: [firstName, lastName].filter(Boolean).join(" "),
      };

      if (phone) {
        userAttributes.phone_number = phone;
      }
      await signUp({
        username,
        password,
        options: {
          userAttributes,
          autoSignIn: { enabled: true },
          clientMetadata: {
            role,
            businessName: businessName ?? "",
            location: location ?? "",
            vehicle: vehicle ?? "",
          },
        },
      });

      form.reset();
      setSuccess(
        "Registration successful. Please confirm your email, then sign in to continue."
      );
    } catch (signupError: unknown) {
      const { message } = (signupError ?? {}) as { message?: string };
      setError(
        message ??
          "We couldn’t create your account. Please review your details and try again."
      );
      console.error("Amplify signUp error:", signupError);
    } finally {
      setIsLoading(false);
    }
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
        {(Object.keys(roleCopy) as UserRole[]).map((roleOption) => (
          <button
            key={roleOption}
            type="button"
            disabled={isLoading}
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
      <form className="flex flex-col gap-4" onSubmit={handleSubmit} noValidate>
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
        <Button type="submit" fullWidth disabled={isLoading}>
          {isLoading ? "Creating account…" : "Create Account"}
        </Button>
        {error ? (
          <p
            className="text-sm text-red-600 dark:text-red-400"
            role="alert"
            aria-live="polite"
          >
            {error}
          </p>
        ) : null}
        {success ? (
          <p
            className="text-sm text-green-600 dark:text-green-400"
            role="status"
            aria-live="polite"
          >
            {success}
          </p>
        ) : null}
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
