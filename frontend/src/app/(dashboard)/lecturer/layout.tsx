import { Suspense, type ReactNode } from "react";
import { AuthStateHydrator } from "@/features/auth/components/auth-state-hydrator";
import { requireLecturerUser } from "@/features/auth/services/authorization";

export default function LecturerLayout({ children }: LayoutProps<"/lecturer">) {
  return (
    <Suspense
      fallback={
        <main
          aria-live="polite"
          className="flex min-h-screen items-center justify-center bg-[#fff3f1] p-6 text-sm text-[#796660]"
        >
          Loading your lecturer dashboard...
        </main>
      }
    >
      <LecturerAccess>{children}</LecturerAccess>
    </Suspense>
  );
}

async function LecturerAccess({ children }: { children: ReactNode }) {
  const user = await requireLecturerUser();
  return <AuthStateHydrator user={user}>{children}</AuthStateHydrator>;
}