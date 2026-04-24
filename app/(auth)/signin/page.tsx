import type { Metadata } from "next";

import SignInForm from "./SignInForm";

export const metadata: Metadata = {
  title: "Sign In — Smart Diet Planner",
  description: "Sign in to your Smart Diet Planner account.",
};

export default function SignInPage() {
  return <SignInForm />;
}
