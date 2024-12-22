import { FC, FormEventHandler } from "react";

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

interface LoginFormProps {
  onSubmit: FormEventHandler<HTMLFormElement>;
  emailRegister: Record<string, any>;
  passwordRegister: Record<string, any>;
  isSubmitting: boolean;
  authError?: string;
  resetError: () => void;
}

export const LoginForm: FC<LoginFormProps> = ({
  onSubmit,
  emailRegister,
  passwordRegister,
  isSubmitting,
  authError,
  resetError,
}) => {
  return (
    <div className="flex flex-col gap-6">
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl">Login</CardTitle>
          <CardDescription>
            Enter your email and password to login
          </CardDescription>
        </CardHeader>
        <CardContent>
          {authError && (
            <p className="mb-2 text-sm text-red-500">{authError}</p>
          )}
          <form
            onSubmit={(event) => {
              resetError();
              onSubmit(event);
            }}
          >
            <div className="flex flex-col gap-6">
              <div className="grid gap-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="example@example.com"
                  required
                  {...emailRegister}
                />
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
              </div>
              <Button type="submit" className="w-full" disabled={isSubmitting}>
                {isSubmitting ? "Logging in..." : "Login"}
              </Button>
            </div>
            <div className="mt-4 text-center text-sm">
              Don&apos;t have an account?{" "}
              <a href="/signup" className="underline underline-offset-4">
                Sign up
              </a>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default LoginForm;
