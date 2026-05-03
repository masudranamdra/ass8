"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import { CalendarCheck, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export function BookingForm({ animal, user }) {
  const [form, setForm] = useState({
    name: user?.name || "",
    email: user?.email || "",
    phone: "",
    address: "",
  });
  const [pending, setPending] = useState(false);

  function updateField(field, value) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();

    if (!form.name || !form.email || !form.phone || !form.address) {
      toast.error("Please complete every booking field");
      return;
    }

    setPending(true);

    await new Promise((resolve) => setTimeout(resolve, 450));

    toast.success(`${animal.name} booking request submitted`);
    setForm({
      name: user?.name || "",
      email: user?.email || "",
      phone: "",
      address: "",
    });
    setPending(false);
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-5">
      <div className="flex items-center gap-3">
        <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-emerald-100 text-emerald-800">
          <CalendarCheck className="h-5 w-5" aria-hidden="true" />
        </span>
        <div>
          <h2 className="text-2xl font-black text-slate-950">Book this animal</h2>
          <p className="text-sm text-slate-600">Submit your delivery contact details.</p>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="grid gap-2">
          <Label htmlFor="booking-name">Name</Label>
          <Input
            id="booking-name"
            value={form.name}
            onChange={(event) => updateField("name", event.target.value)}
            placeholder="Your full name"
          />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="booking-email">Email</Label>
          <Input
            id="booking-email"
            type="email"
            value={form.email}
            onChange={(event) => updateField("email", event.target.value)}
            placeholder="you@example.com"
          />
        </div>
      </div>

      <div className="grid gap-2">
        <Label htmlFor="booking-phone">Phone</Label>
        <Input
          id="booking-phone"
          value={form.phone}
          onChange={(event) => updateField("phone", event.target.value)}
          placeholder="+880 1XXX XXXXXX"
        />
      </div>

      <div className="grid gap-2">
        <Label htmlFor="booking-address">Address</Label>
        <Textarea
          id="booking-address"
          value={form.address}
          onChange={(event) => updateField("address", event.target.value)}
          placeholder="Delivery address and preferred contact time"
        />
      </div>

      <Button type="submit" disabled={pending} className="w-full">
        <Send className="h-4 w-4" aria-hidden="true" />
        {pending ? "Submitting..." : "Submit Booking"}
      </Button>
    </form>
  );
}
