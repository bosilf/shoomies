"use client";

import LoginForm from "@/components/auth/LoginForm";

export default function LoginPage() {
  return (
    <main className="page-size flex-1 bg-amber-500 p-6 text-black">
      <h1 className="heading mb-4 text-center">Log in</h1>
      <LoginForm />
    </main>
  );
}