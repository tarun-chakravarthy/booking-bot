import type { Metadata } from "next";

import { RegisterForm } from "@/components/auth/RegisterForm";

export const metadata: Metadata = {
  title: "Create account | Booking Bot",
  description:
    "Register as a customer to schedule washes or as a business owner to manage slots and teams.",
};

export default function RegisterPage() {
  return <RegisterForm />;
}
