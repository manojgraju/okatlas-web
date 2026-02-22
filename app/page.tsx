import { redirect } from "next/navigation";

import { auth, signIn } from "@/auth";

export default async function LoginPage() {
  const session = await auth();
  if (session) {
    redirect("/brief");
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#f7f7f4] px-6">
      <div className="w-full max-w-md rounded-2xl border border-[#e7e7df] bg-white p-8 shadow-[0_10px_40px_rgba(0,0,0,0.04)]">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#7e7e75]">Okatlas</p>
        <h1 className="mt-3 text-2xl font-semibold tracking-[-0.02em] text-[#111111]">
          Executive Morning Brief
        </h1>
        <p className="mt-2 text-sm leading-6 text-[#55554f]">
          Sign in with Google to open your private daily decision brief.
        </p>

        <form
          className="mt-7"
          action={async () => {
            "use server";
            await signIn("google", { redirectTo: "/brief" });
          }}
        >
          <button
            type="submit"
            className="w-full rounded-md bg-[#111111] px-4 py-2.5 text-sm font-medium text-white transition hover:bg-[#242424]"
          >
            Continue with Google
          </button>
        </form>
      </div>
    </div>
  );
}
