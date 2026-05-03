import { redirect } from "next/navigation";
import { AuthCard } from "@/components/auth/auth-card";
import { RegisterForm } from "@/components/auth/register-form";
import { getCurrentSession } from "@/lib/session";

export const metadata = {
  title: "Register - QurbaniHat",
  description: "Create a QurbaniHat account to book livestock.",
};

function getSafeCallbackURL(value) {
  return typeof value === "string" && value.startsWith("/") && !value.startsWith("//")
    ? value
    : "/";
}

export default async function RegisterPage({ searchParams }) {
  const params = await searchParams;
  const callbackURL = getSafeCallbackURL(params?.callbackURL);
  const session = await getCurrentSession();

  if (session?.user) {
    redirect(callbackURL);
  }

  return (
    <AuthCard
      title="Create account"
      subtitle="Register once, then book animals and manage your profile securely."
      switchText="Already have an account?"
      switchHref={`/login?callbackURL=${encodeURIComponent(callbackURL)}`}
      switchLabel="Login"
    >
      <RegisterForm callbackURL={callbackURL} />
    </AuthCard>
  );
}
