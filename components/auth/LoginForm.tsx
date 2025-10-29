"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { signIn } from "aws-amplify/auth";

import { Button } from "@/components/ui/Button";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";

const errorCopy: Record<string, string> = {
  UserNotConfirmedException:
    "Please confirm your email address before signing in.",
  NotAuthorizedException: "Incorrect email or password.",
  UserNotFoundException: "No account found with that email address.",
};

export function LoginForm() {
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    setIsLoading(true);

    const form = event.currentTarget;
    const formData = new FormData(form);
    const email = formData.get("email")?.toString().trim();
    const password = formData.get("password")?.toString() ?? "";

    if (!email || !password) {
      setError("Email and password are required.");
      setIsLoading(false);
      return;
    }

    try {
      await signIn({ username: email, password });
      router.replace("/");
    } catch (authError: unknown) {
      const { name, message } = (authError ?? {}) as {
        name?: string;
        message?: string;
      };
      setError(
        (name && errorCopy[name]) ||
          message ||
          "We couldn’t sign you in. Please try again."
      );
      console.error("Amplify signIn error:", authError);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>Sign in</CardTitle>
        <CardDescription>
          Access your carwash dashboard or manage your bookings.
        </CardDescription>
      </CardHeader>
      <form className="flex flex-col gap-4" onSubmit={handleSubmit} noValidate>
        <Input
          name="email"
          type="email"
          label="Email"
          placeholder="you@example.com"
          autoComplete="email"
          required
        />
        <Input
          name="password"
          type="password"
          label="Password"
          placeholder="••••••••"
          autoComplete="current-password"
          required
        />
        {error ? (
          <p
            className="text-sm text-red-600 dark:text-red-400"
            role="alert"
            aria-live="polite"
          >
            {error}
          </p>
        ) : null}
        <Button type="submit" fullWidth disabled={isLoading}>
          {isLoading ? "Signing in…" : "Continue"}
        </Button>
      </form>
      <p className="mt-6 text-center text-sm text-zinc-600 dark:text-zinc-400">
        New here?{" "}
        <Link
          className="font-medium text-blue-600 hover:underline dark:text-blue-400"
          href="/register"
        >
          Create an account
        </Link>
      </p>
    </Card>
  );
}
