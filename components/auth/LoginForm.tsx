"use client";

import Link from "next/link";
import { FormEvent } from "react";

import { Button } from "@/components/ui/Button";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";

interface LoginFormProps {
  onSubmit?: (event: FormEvent<HTMLFormElement>) => void;
}

export function LoginForm({ onSubmit }: LoginFormProps) {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSubmit?.(event);
  };

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>Sign in</CardTitle>
        <CardDescription>
          Access your carwash dashboard or manage your bookings.
        </CardDescription>
      </CardHeader>
      <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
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
        <Button type="submit" fullWidth>
          Continue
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
