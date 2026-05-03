"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import toast from "react-hot-toast";
import { Globe2, LogIn } from "lucide-react";
import { authClient } from "@/lib/auth-client";
import { getAuthError } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function LoginForm({ callbackURL = "/" }) {
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  function updateField(field, value) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  async function handleEmailLogin(event) {
    event.preventDefault();

    if (!form.email || !form.password) {
      toast.error("Email and password are required");
      return;
    }

    setPending(true);

    try {
      const result = await authClient.signIn.email({
        email: form.email,
        password: form.password,
      });

      if (result?.error) {
        toast.error(getAuthError(result.error, "Login failed"));
        return;
      }

      toast.success("Welcome back");
      router.push(callbackURL);
      router.refresh();
    } catch (error) {
      toast.error(getAuthError(error, "Login failed"));
    } finally {
      setPending(false);
    }
  }

  async function handleGoogleLogin() {
    try {
      const result = await authClient.signIn.social({
        provider: "google",
        callbackURL,
      });

      if (result?.error) {
        toast.error(getAuthError(result.error, "Google login failed"));
      }
    } catch (error) {
      toast.error(getAuthError(error, "Google login failed"));
    }
  }

  return (
    <form onSubmit={handleEmailLogin} className="grid gap-5">
      <div className="grid gap-2">
        <Label htmlFor="email">Email</Label>
        <Input
          id="email"
          type="email"
          autoComplete="email"
          value={form.email}
          onChange={(event) => updateField("email", event.target.value)}
          placeholder="you@example.com"
        />
      </div>

      <div className="grid gap-2">
        <Label htmlFor="password">Password</Label>
        <Input
          id="password"
          type="password"
          autoComplete="current-password"
          value={form.password}
          onChange={(event) => updateField("password", event.target.value)}
          placeholder="Your password"
        />
      </div>

      <Button type="submit" disabled={pending}>
        <LogIn className="h-4 w-4" aria-hidden="true" />
        {pending ? "Logging in..." : "Login"}
      </Button>

      <div className="relative">
        <div className="absolute inset-0 flex items-center">
          <span className="w-full border-t border-slate-200" />
        </div>
        <div className="relative flex justify-center text-xs uppercase">
          <span className="bg-white px-3 font-bold text-slate-500">or</span>
        </div>
      </div>

      <Button type="button" variant="outline" onClick={handleGoogleLogin}>
        <Globe2 className="h-4 w-4" aria-hidden="true" />
        Continue with Google
      </Button>
    </form>
  );
}
