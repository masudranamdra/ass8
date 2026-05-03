import { redirect } from "next/navigation";
import { AuthCard } from "@/components/auth/auth-card";
import { LoginForm } from "@/components/auth/login-form";
import { getCurrentSession } from "@/lib/session";

export const metadata = {
  title: "Login - QurbaniHat",
  description: "Log in to QurbaniHat to book livestock.",
};

function getSafeCallbackURL(value) {
  return typeof value === "string" && value.startsWith("/") && !value.startsWith("//")
    ? value
    : "/";
}

export default async function LoginPage({ searchParams }) {
  const params = await searchParams;
  const callbackURL = getSafeCallbackURL(params?.callbackURL);
  const session = await getCurrentSession();

  if (session?.user) {
    redirect(callbackURL);
  }

  return (
    <AuthCard
      title="Welcome back"
      subtitle="Log in to continue booking your preferred Qurbani livestock."
      switchText="New to QurbaniHat?"
      switchHref={`/register?callbackURL=${encodeURIComponent(callbackURL)}`}
      switchLabel="Create an account"
    >
      <LoginForm callbackURL={callbackURL} />
    </AuthCard>
  );
}
