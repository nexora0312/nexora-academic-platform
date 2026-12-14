import { Suspense, type ReactNode } from "react";
import { redirect } from "next/navigation";
import { isAdminRole } from "../features/auth/permissions";
import { requireServerAuthUser } from "../features/auth/services/auth-server";

export default function Home() {
  return (
    <Suspense
      fallback={
        <main
          aria-live="polite"
          className="flex min-h-screen items-center justify-center bg-[#fff9f7] p-6 text-sm text-[#796660]"
        >
          Checking your session...
        </main>
      }
    >
      <AuthenticatedHome />
    </Suspense>
  );
}

async function AuthenticatedHome(): Promise<ReactNode> {
  const user = await requireServerAuthUser();
  if (isAdminRole(user.role)) {
    redirect("/admin/users");
  }
  redirect("/student");
}
