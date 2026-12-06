"use client";

import { SignIn } from "@/actions/signin-action";
import { useActionState } from "react";
import Link from "next/link";

export default function LoginForm() {
  const [state, formAction, isPending] = useActionState(SignIn, {
    error: "",
  });

  return (
    <form action={formAction} className="flex flex-col gap-4">
      <label htmlFor="email">Email</label>
      <input
        className="bg-amber-200 px-2 py-1 text-black"
        id="email"
        name="email"
        type="email"
        autoComplete="email"
        required
      />

      <label htmlFor="password">Password</label>
      <input
        className="bg-amber-200 px-2 py-1 text-black"
        id="password"
        name="password"
        type="password"
        autoComplete="current-password"
        required
      />

      {state.error && <p role="alert">{state.error}</p>}

      <button type="submit" disabled={isPending}>
        {isPending ? "Logging in..." : "Log in"}
      </button>
      <p>
        Need an account?{" "}
        <Link className="text-blue-700 hover:underline" href="/auth/signup">
          Sign up
        </Link>
      </p>
    </form>
  );
}
