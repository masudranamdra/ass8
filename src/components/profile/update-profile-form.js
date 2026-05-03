"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import toast from "react-hot-toast";
import { Save } from "lucide-react";
import { authClient } from "@/lib/auth-client";
import { getAuthError } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function UpdateProfileForm({ user }) {
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const [form, setForm] = useState({
    name: user?.name || "",
    image: user?.image || "",
  });

  function updateField(field, value) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();

    if (!form.name.trim()) {
      toast.error("Name is required");
      return;
    }

    setPending(true);

    try {
      const result = await authClient.updateUser({
        name: form.name.trim(),
        image: form.image.trim() || null,
      });

      if (result?.error) {
        toast.error(getAuthError(result.error, "Profile update failed"));
        return;
      }

      toast.success("Profile updated successfully");
      router.push("/my-profile");
      router.refresh();
    } catch (error) {
      toast.error(getAuthError(error, "Profile update failed"));
    } finally {
      setPending(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-5">
      <div className="grid gap-2">
        <Label htmlFor="profile-name">Name</Label>
        <Input
          id="profile-name"
          value={form.name}
          onChange={(event) => updateField("name", event.target.value)}
          placeholder="Your name"
        />
      </div>

      <div className="grid gap-2">
        <Label htmlFor="profile-image">Image URL</Label>
        <Input
          id="profile-image"
          type="url"
          value={form.image}
          onChange={(event) => updateField("image", event.target.value)}
          placeholder="https://example.com/photo.jpg"
        />
      </div>

      {form.image ? (
        <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
          <p className="mb-3 text-xs font-bold uppercase text-slate-500">Preview</p>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={form.image}
            alt="Profile preview"
            className="h-24 w-24 rounded-full object-cover shadow-md"
          />
        </div>
      ) : null}

      <Button type="submit" disabled={pending}>
        <Save className="h-4 w-4" aria-hidden="true" />
        {pending ? "Updating..." : "Update Profile"}
      </Button>
    </form>
  );
}
