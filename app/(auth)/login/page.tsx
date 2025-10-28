import type { Metadata } from "next";

import { LoginForm } from "@/components/auth/LoginForm";

export const metadata: Metadata = {
  title: "Sign in | Booking Bot",
  description:
    "Sign in to manage your carwash bookings or oversee your business availability.",
};

export default function LoginPage() {
  return <LoginForm />;
}
