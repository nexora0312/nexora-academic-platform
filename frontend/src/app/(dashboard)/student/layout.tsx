import { Suspense, type ReactNode } from "react";
import { AuthStateHydrator } from "@/features/auth/components/auth-state-hydrator";
import { requireServerAuthUser } from "@/features/auth/services/auth-server";

export default function StudentLayout({ children }: { children: ReactNode }) {
  return (
    <Suspense
      fallback={
        <main
          aria-live="polite"
          className="flex min-h-screen items-center justify-center bg-[#fff9f7] p-6 text-sm text-[#796660]"
        >
          Loading your student portal...
        </main>
      }
    >
      <StudentAccess>{children}</StudentAccess>
    </Suspense>
  );
}

async function StudentAccess({ children }: { children: ReactNode }) {
  const user = await requireServerAuthUser();
  return <AuthStateHydrator user={user}>{children}</AuthStateHydrator>;
}
