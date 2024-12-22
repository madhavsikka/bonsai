import { FC, FormEventHandler } from "react";
import { FieldErrors } from "react-hook-form";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { UIButton as Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";

interface SignUpFormProps {
  onSubmit: FormEventHandler<HTMLFormElement>;
  fullNameRegister: Record<string, any>;
  emailRegister: Record<string, any>;
  passwordRegister: Record<string, any>;
  confirmPasswordRegister: Record<string, any>;
  isSubmitting: boolean;
  errors: FieldErrors;
}

export const SignUpForm: FC<SignUpFormProps> = ({
  onSubmit,
  fullNameRegister,
  emailRegister,
  passwordRegister,
  confirmPasswordRegister,
  isSubmitting,
  errors,
}) => {
  return (
    <div className="flex flex-col gap-6">
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl">Create an account</CardTitle>
          <CardDescription>
            Please fill in your details to create your account
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={onSubmit}>
            <div className="flex flex-col gap-6">
              <div className="grid gap-2">
                <Label htmlFor="full_name">Full Name</Label>
                <Input
                  id="full_name"
                  type="text"
                  placeholder="John Doe"
                  required
                  {...fullNameRegister}
                />
                {errors.full_name && (
                  <p className="text-sm text-red-500">
                    {errors.full_name.message as string}
                  </p>
                )}
              </div>

              <div className="grid gap-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="example@example.com"
                  required
                  {...emailRegister}
                />
                {errors.email && (
                  <p className="text-sm text-red-500">
                    {errors.email.message as string}
                  </p>
                )}
              </div>

              <div className="grid gap-2">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  required
                  placeholder="Password"
                  {...passwordRegister}
                />
                {errors.password && (
                  <p className="text-sm text-red-500">
                    {errors.password.message as string}
                  </p>
                )}
              </div>

              <div className="grid gap-2">
                <Label htmlFor="confirm_password">Confirm Password</Label>
                <Input
                  id="confirm_password"
                  type="password"
                  required
                  placeholder="Password"
                  {...confirmPasswordRegister}
                />
                {errors.confirm_password && (
                  <p className="text-sm text-red-500">
                    {errors.confirm_password.message as string}
                  </p>
                )}
              </div>

              <Button type="submit" className="w-full" disabled={isSubmitting}>
                {isSubmitting ? "Creating account..." : "Sign Up"}
              </Button>
            </div>
            <div className="mt-4 text-center text-sm">
              Already have an account?{" "}
              <a href="/login" className="underline underline-offset-4">
                Login
              </a>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default SignUpForm;
