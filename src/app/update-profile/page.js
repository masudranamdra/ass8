import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { UpdateProfileForm } from "@/components/profile/update-profile-form";
import { requireUser } from "@/lib/session";

export const metadata = {
  title: "Update Profile - QurbaniHat",
  description: "Update your QurbaniHat profile name and image.",
};

export default async function UpdateProfilePage() {
  const session = await requireUser("/update-profile");

  return (
    <div className="soft-grid">
      <section className="page-shell py-12 sm:py-16">
        <div className="mx-auto max-w-xl">
          <div className="mb-8 text-center">
            <Badge>Account Settings</Badge>
            <h1 className="mt-4 text-4xl font-black text-slate-950">Update Profile</h1>
            <p className="mt-3 text-sm leading-6 text-slate-600">
              Change your display name and profile image URL.
            </p>
          </div>

          <Card className="p-6">
            <UpdateProfileForm user={session.user} />
          </Card>
        </div>
      </section>
    </div>
  );
}
