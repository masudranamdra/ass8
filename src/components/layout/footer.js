import Link from "next/link";
import { Camera, Mail, MapPin, MessageCircle, Phone, Share2 } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-950 text-white">
      <div className="mx-auto grid w-full max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-[1.3fr_1fr_1fr] lg:px-8">
        <div>
          <h2 className="text-2xl font-black">QurbaniHat</h2>
          <p className="mt-4 max-w-md text-sm leading-6 text-slate-300">
            A trusted digital livestock booking platform for families who want transparent
            animal details, simple reservations, and a smoother Qurbani preparation.
          </p>
          <div className="mt-6 flex gap-3">
            <a
              href="https://facebook.com"
              aria-label="Facebook"
              className="rounded-md bg-white/10 p-2 text-slate-200 transition hover:bg-emerald-500 hover:text-white"
            >
              <Share2 className="h-4 w-4" />
            </a>
            <a
              href="https://instagram.com"
              aria-label="Instagram"
              className="rounded-md bg-white/10 p-2 text-slate-200 transition hover:bg-emerald-500 hover:text-white"
            >
              <Camera className="h-4 w-4" />
            </a>
            <a
              href="https://twitter.com"
              aria-label="Twitter"
              className="rounded-md bg-white/10 p-2 text-slate-200 transition hover:bg-emerald-500 hover:text-white"
            >
              <MessageCircle className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase text-emerald-300">Contact</h3>
          <div className="mt-5 space-y-4 text-sm text-slate-300">
            <p className="flex items-center gap-3">
              <Phone className="h-4 w-4 text-amber-300" />
              +880 1700 000 000
            </p>
            <p className="flex items-center gap-3">
              <Mail className="h-4 w-4 text-amber-300" />
              support@qurbanihat.com
            </p>
            <p className="flex items-center gap-3">
              <MapPin className="h-4 w-4 text-amber-300" />
              Dhaka, Bangladesh
            </p>
          </div>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase text-emerald-300">Explore</h3>
          <div className="mt-5 grid gap-3 text-sm text-slate-300">
            <Link href="/" className="transition hover:text-white">
              Home
            </Link>
            <Link href="/animals" className="transition hover:text-white">
              All Animals
            </Link>
            <Link href="/my-profile" className="transition hover:text-white">
              My Profile
            </Link>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 px-4 py-5 text-center text-xs text-slate-400">
        Copyright 2026 QurbaniHat. Built for reliable livestock booking.
      </div>
    </footer>
  );
}
