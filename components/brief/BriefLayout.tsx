import type { ReactNode } from "react";

import { signOut } from "@/auth";

type BriefLayoutProps = {
  greeting: string;
  subtitle: string;
  children: ReactNode;
};

export function BriefLayout({ greeting, subtitle, children }: BriefLayoutProps) {
  return (
    <div className="min-h-screen bg-[#f7f7f4] text-[#111111]">
      <div className="mx-auto flex w-full max-w-3xl flex-col gap-8 px-6 py-10 sm:px-8 sm:py-12">
        <header className="flex items-start justify-between gap-6">
          <div className="space-y-2">
            <h1 className="text-balance text-3xl font-semibold tracking-[-0.02em] sm:text-4xl">
              {greeting}
            </h1>
            <p className="text-sm text-[#525252] sm:text-base">{subtitle}</p>
          </div>
          <form
            action={async () => {
              "use server";
              await signOut({ redirectTo: "/" });
            }}
          >
            <button
              type="submit"
              className="rounded-md border border-[#e2e2dc] bg-white px-3 py-1.5 text-xs font-medium text-[#555] transition hover:bg-[#f2f2ed]"
            >
              Sign out
            </button>
          </form>
        </header>

        <main className="space-y-8">{children}</main>
      </div>
    </div>
  );
}
