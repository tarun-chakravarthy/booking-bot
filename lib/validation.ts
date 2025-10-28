import { UserRole } from "@/types/auth";

interface RegistrationPayload {
  email: string;
  password: string;
  confirmPassword: string;
  role: UserRole;
}

export function validateRegistration({
  password,
  confirmPassword,
}: RegistrationPayload) {
  if (password !== confirmPassword) {
    return { valid: false, message: "Passwords do not match." };
  }

  if (password.length < 8) {
    return { valid: false, message: "Password must be at least 8 characters." };
  }

  return { valid: true, message: "" };
}
