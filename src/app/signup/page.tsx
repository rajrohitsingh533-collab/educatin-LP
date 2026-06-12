import type { Metadata } from "next";
import { SignupForm } from "./SignupForm";

export const metadata: Metadata = {
  title: "Create your account",
  description:
    "Join Educatin — India's most trusted coaching institute. Free demo + scholarship test.",
};

export default function SignupPage() {
  return <SignupForm />;
}
