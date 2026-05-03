import Link from "next/link";
import { Mail, Pencil, UserRound } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { getInitials } from "@/lib/utils";
import { requireUser } from "@/lib/session";

export const metadata = {
  title: "My Profile - QurbaniHat",
  description: "View your QurbaniHat profile information.",
};

export default async function MyProfilePage() {
  const session = await requireUser("/my-profile");
  const user = session.user;

  return (
    <div className="soft-grid">
      <section className="page-shell py-12 sm:py-16">
        <div className="mx-auto max-w-3xl">
          <div className="mb-8 text-center">
            <Badge>Private Profile</Badge>
            <h1 className="mt-4 text-4xl font-black text-slate-950">My Profile</h1>
          </div>

          <Card className="overflow-hidden">
            <div className="bg-slate-950 p-8 text-white">
              <div className="flex flex-col items-center gap-5 text-center sm:flex-row sm:text-left">
                {user.image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={user.image}
                    alt={user.name || "User profile"}
                    className="h-24 w-24 rounded-full border-4 border-white/20 object-cover"
                  />
                ) : (
                  <div className="flex h-24 w-24 items-center justify-center rounded-full border-4 border-white/20 bg-amber-100 text-3xl font-black text-amber-950">
                    {getInitials(user.name)}
                  </div>
                )}
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-bold uppercase text-emerald-300">Signed in as</p>
                  <h2 className="mt-2 truncate text-3xl font-black">{user.name || "QurbaniHat User"}</h2>
                  <p className="mt-2 flex items-center justify-center gap-2 text-sm text-slate-300 sm:justify-start">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    {user.email}
                  </p>
                </div>
              </div>
            </div>

            <div className="grid gap-4 p-6 sm:grid-cols-2">
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-5">
                <div className="flex items-center gap-3">
                  <UserRound className="h-5 w-5 text-emerald-700" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-bold uppercase text-slate-500">Name</p>
                    <p className="font-bold text-slate-950">{user.name || "Not provided"}</p>
                  </div>
                </div>
              </div>
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-5">
                <div className="flex items-center gap-3">
                  <Mail className="h-5 w-5 text-emerald-700" aria-hidden="true" />
                  <div className="min-w-0">
                    <p className="text-xs font-bold uppercase text-slate-500">Email</p>
                    <p className="truncate font-bold text-slate-950">{user.email}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="border-t border-slate-100 p-6">
              <Button asChild>
                <Link href="/update-profile">
                  <Pencil className="h-4 w-4" aria-hidden="true" />
                  Update Profile
                </Link>
              </Button>
            </div>
          </Card>
        </div>
      </section>
    </div>
  );
}
