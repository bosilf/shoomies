"use client";

import Link from "next/link";
import { SignUp } from "@/actions/signup-action";
import { useActionState, useState } from "react";

export default function SignUpForm() {
  const [state, formAction, pending] = useActionState(SignUp, {
    errors: {
      username: "",
      password: "",
      email: "",
      general: "",
    },
  });

  const [formValid, setFormValid] = useState(false);
  const errorMessage =
    state.errors.general ??
    state.errors.email ??
    state.errors.password ??
    state.errors.username;

  return (
    <form
      onChange={(event) => setFormValid(event.currentTarget.checkValidity())}
      action={formAction}
      className="flex min-h-full flex-1 flex-col gap-3"
    >
      <div className="relative">
        <input
          className="peer form-input border border-transparent focus:border-black focus:outline-none user-invalid:border-red-500"
          type="text"
          name="username"
          required
          minLength={4}
          id="username"
          placeholder=" "
        />
        <label htmlFor="username" className="form-label">
          Username
        </label>
      </div>
      <div className="relative">
        <input
          className="peer form-input border border-transparent focus:border-black focus:outline-none focus-target:invalid:border-red-500"
          type="email"
          name="email"
          required
          id="email"
          placeholder=" "
        />
        <label htmlFor="email" className="form-label">
          Email
        </label>
      </div>
      <div className="relative">
        <input
          className="peer form-input border border-transparent h-full focus:border-black focus:outline-none"
          type="password"
          name="password"
          required
          id="password"
          placeholder=" "
        />
        <label htmlFor="password" className="form-label">
          Password
        </label>
      </div>
      {errorMessage && (
        <p className="text-black" role="alert">
          {errorMessage}
        </p>
      )}
      <p className="text-black">
        Already have an account?
        <Link className="text-blue-600 ml-2 hover:underline" href="/auth/login">
          Log in
        </Link>
      </p>

      <button
        disabled={pending || !formValid}
        type="submit"
        className="w-full mt-auto ease-in-out transition-all duration-150 disabled:bg-[#CBCBCB] disabled:text-lg text-xl disabled:text-[#8C8C8C] drop-shadow-xl drop-shadow-green-100 disabled:drop-shadow-green-100/0 text-black rounded-xl disabled:py-2 py-4 px-3 hover:cursor-pointer bg-green-300"
      >
        Continue
      </button>
    </form>
  );
}
