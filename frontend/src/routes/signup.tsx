import {
  createFileRoute,
  redirect,
} from "@tanstack/react-router";
import { type SubmitHandler, useForm } from "react-hook-form";

import type { UserRegister } from "../client";
import useAuth, { isLoggedIn } from "../hooks/useAuth";
import { confirmPasswordRules, emailPattern, passwordRules } from "../utils";
import { useDarkmode } from "@/hooks/useDarkMode";
import SignUpForm from "@/components/signup/signup-form";

export const Route = createFileRoute("/signup")({
  component: SignUp,
  beforeLoad: async () => {
    if (isLoggedIn()) {
      throw redirect({
        to: "/",
      });
    }
  },
});

interface UserRegisterForm extends UserRegister {
  confirm_password: string;
}

function SignUp() {
  useDarkmode();
  const { signUpMutation } = useAuth();
  const {
    register,
    handleSubmit,
    getValues,
    formState: { errors, isSubmitting },
  } = useForm<UserRegisterForm>({
    mode: "onBlur",
    criteriaMode: "all",
    defaultValues: {
      email: "",
      full_name: "",
      password: "",
      confirm_password: "",
    },
  });

  const onSubmit: SubmitHandler<UserRegisterForm> = (data) => {
    signUpMutation.mutate(data);
  };

  return (
    <div className="flex min-h-svh w-full items-center justify-center p-6 md:p-10">
      <div className="w-full max-w-sm">
        <SignUpForm
          onSubmit={handleSubmit(onSubmit)}
          isSubmitting={isSubmitting}
          fullNameRegister={register("full_name", {
            required: "Full Name is required",
          })}
          emailRegister={register("email", {
            required: "Email is required",
            pattern: emailPattern,
          })}
          passwordRegister={register("password", passwordRules())}
          confirmPasswordRegister={register(
            "confirm_password",
            confirmPasswordRules(getValues)
          )}
          errors={errors}
        />
      </div>
    </div>
  );
}

export default SignUp;
