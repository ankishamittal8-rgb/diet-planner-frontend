import type { Metadata } from "next";

import SignUpForm from "./SignUpForm";

export const metadata: Metadata = {
  title: "Sign Up — Smart Diet Planner",
  description: "Create your Smart Diet Planner account.",
};

export default function SignUpPage() {
  return <SignUpForm />;
}
