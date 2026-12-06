"use server";

import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";

type SignupState = {
  errors: {
    username?: string;
    email?: string;
    password?: string;
    general?: string;
  };
};

export async function SignUp(
  _previousState: SignupState,
  formdata: FormData,
): Promise<SignupState> {
  const usernameValue = formdata.get("username");
  const emailValue = formdata.get("email");
  const passwordValue = formdata.get("password");

  if (
    typeof usernameValue !== "string" ||
    !usernameValue.trim() ||
    typeof emailValue !== "string" ||
    typeof passwordValue !== "string"
  ) {
    return {
      errors: { general: "Please fill in all required fields." },
    };
  }

  try {
    const supabase = await createClient();

    const { data, error } = await supabase.auth.signUp({
      email: emailValue,
      password: passwordValue,
      options: {
        data: { username: usernameValue.trim() },
      },
    });
    if (error) {
      console.error("Signup failed:", error);
      if (
        error.code === "email_exists" ||
        error.code === "user_already_exists"
      ) {
        return {
          errors: { email: "Invalid email" },
        };
      }
      if (error.code === "weak_password") {
        return {
          errors: { password: "Weak password" },
        };
      }
      return {
        errors: { general: "Could not create the account" },
      };
    }

    if (!data.session) {
      const { error: signInError } = await supabase.auth.signInWithPassword({
        email: emailValue,
        password: passwordValue,
      });

      if (signInError) {
        console.error("Could not sign in after signup:", signInError.message);
        return {
          errors: {
            general:
              signInError.code === "email_not_confirmed"
                ? "Check your email to confirm your account before logging in."
                : "Your account was created, but automatic login failed. Please log in.",
          },
        };
      }
    }
  } catch (error) {
    console.error("signup failed:", error);
    return {
      errors: { general: "Could not create account" },
    };
  }

  redirect("/");
}
