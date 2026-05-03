"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import toast from "react-hot-toast";
import { Globe2, UserPlus } from "lucide-react";
import { authClient } from "@/lib/auth-client";
import { getAuthError } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function RegisterForm({ callbackURL = "/" }) {
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    image: "",
    password: "",
  });

  function updateField(field, value) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  async function handleRegister(event) {
    event.preventDefault();

    if (!form.name || !form.email || !form.password) {
      toast.error("Name, email, and password are required");
      return;
    }

    if (form.password.length < 8) {
      toast.error("Password must be at least 8 characters");
      return;
    }

    setPending(true);

    try {
      const result = await authClient.signUp.email({
        name: form.name,
        email: form.email,
        image: form.image || undefined,
        password: form.password,
      });

      if (result?.error) {
        toast.error(getAuthError(result.error, "Registration failed"));
        return;
      }

      toast.success("Account created successfully");
      router.push(callbackURL);
      router.refresh();
    } catch (error) {
      toast.error(getAuthError(error, "Registration failed"));
    } finally {
      setPending(false);
    }
  }

  async function handleGoogleSignUp() {
    try {
      const result = await authClient.signIn.social({
        provider: "google",
        callbackURL,
      });

      if (result?.error) {
        toast.error(getAuthError(result.error, "Google sign-up failed"));
      }
    } catch (error) {
      toast.error(getAuthError(error, "Google sign-up failed"));
    }
  }

  return (
    <form onSubmit={handleRegister} className="grid gap-5">
      <div className="grid gap-2">
        <Label htmlFor="name">Name</Label>
        <Input
          id="name"
          autoComplete="name"
          value={form.name}
          onChange={(event) => updateField("name", event.target.value)}
          placeholder="Your full name"
        />
      </div>

      <div className="grid gap-2">
        <Label htmlFor="register-email">Email</Label>
        <Input
          id="register-email"
          type="email"
          autoComplete="email"
          value={form.email}
          onChange={(event) => updateField("email", event.target.value)}
          placeholder="you@example.com"
        />
      </div>

      <div className="grid gap-2">
        <Label htmlFor="photo-url">Photo URL</Label>
        <Input
          id="photo-url"
          type="url"
          value={form.image}
          onChange={(event) => updateField("image", event.target.value)}
          placeholder="https://example.com/photo.jpg"
        />
      </div>

      <div className="grid gap-2">
        <Label htmlFor="register-password">Password</Label>
        <Input
          id="register-password"
          type="password"
          autoComplete="new-password"
          value={form.password}
          onChange={(event) => updateField("password", event.target.value)}
          placeholder="At least 8 characters"
        />
      </div>

      <Button type="submit" disabled={pending}>
        <UserPlus className="h-4 w-4" aria-hidden="true" />
        {pending ? "Creating account..." : "Register"}
      </Button>

      <div className="relative">
        <div className="absolute inset-0 flex items-center">
          <span className="w-full border-t border-slate-200" />
        </div>
        <div className="relative flex justify-center text-xs uppercase">
          <span className="bg-white px-3 font-bold text-slate-500">or</span>
        </div>
      </div>

      <Button type="button" variant="outline" onClick={handleGoogleSignUp}>
        <Globe2 className="h-4 w-4" aria-hidden="true" />
        Sign up with Google
      </Button>
    </form>
  );
}
