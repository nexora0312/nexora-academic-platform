"use client";

import { useState, type FormEvent } from "react";
import { Check, ShieldCheck, UserRound } from "lucide-react";
import { useAuth } from "@/features/auth/hooks/use-auth";

export function AdminProfile() {
  const { currentUser } = useAuth();
  const [saved, setSaved] = useState(false);
  const [name, setName] = useState<string | undefined>();
  const [email, setEmail] = useState<string | undefined>();
  const [campus, setCampus] = useState("ATI Nawalapitiya");

  function saveProfile(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaved(true);
  }

  return (
    <div className="mx-auto max-w-4xl space-y-7">
      <header>
        <p className="text-sm font-semibold text-[#8e6d13]">Account settings</p>
        <h1 className="mt-2 text-2xl font-bold tracking-tight text-[#241917] sm:text-[30px]">
          My profile
        </h1>
        <p className="mt-2 text-sm leading-6 text-[#806d69]">
          View and update your campus administrator profile.
        </p>
      </header>

      <section className="overflow-hidden rounded-2xl border border-[#ecd7d5] bg-white">
        <div className="flex flex-col gap-4 border-b border-[#f1e4e2] bg-gradient-to-r from-[#fff8f7] to-[#ffefd4]/50 px-6 py-6 sm:flex-row sm:items-center">
          <span className="flex size-16 items-center justify-center rounded-full border-2 border-[#d9a404] bg-[#570005] text-white">
            <UserRound aria-hidden="true" className="size-7" />
          </span>
          <div>
            <p className="text-lg font-bold text-[#241917]">
              {currentUser?.name || "Campus Administrator"}
            </p>
            <p className="mt-0.5 text-sm text-[#806d69]">
              {currentUser?.email || "admin@campus360.lk"}
            </p>
            <span className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-[#f4dfe0] px-2.5 py-1 text-[11px] font-semibold text-[#7a1214]">
              <ShieldCheck aria-hidden="true" className="size-3.5" />
              {currentUser?.role.replaceAll("_", " ") || "Administrator"}
            </span>
          </div>
        </div>

        <form className="space-y-6 p-6 sm:p-8" onSubmit={saveProfile}>
          <div>
            <h2 className="text-sm font-semibold text-[#241917]">Personal information</h2>
            <p className="mt-1 text-xs leading-5 text-[#947f79]">
              Profile changes are saved in this session until the admin profile API is connected.
            </p>
          </div>
          {saved && (
            <p className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800" role="status">
              <Check aria-hidden="true" className="size-4" />
              Profile changes saved.
            </p>
          )}
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="text-xs font-semibold text-[#58413f]">
              Full name
              <input
                autoComplete="name"
                className={inputClass}
                onChange={(event) => {
                  setName(event.target.value);
                  setSaved(false);
                }}
                name="name"
                required
                value={name ?? currentUser?.name ?? "Campus Administrator"}
              />
            </label>
            <label className="text-xs font-semibold text-[#58413f]">
              Email address
              <input
                autoComplete="email"
                className={inputClass}
                onChange={(event) => {
                  setEmail(event.target.value);
                  setSaved(false);
                }}
                name="email"
                required
                type="email"
                value={email ?? currentUser?.email ?? "admin@campus360.lk"}
              />
            </label>
            <label className="text-xs font-semibold text-[#58413f]">
              Campus
              <input
                className={inputClass}
                name="campus"
                onChange={(event) => {
                  setCampus(event.target.value);
                  setSaved(false);
                }}
                required
                value={campus}
              />
            </label>
            <label className="text-xs font-semibold text-[#58413f]">
              Role
              <input
                className={`${inputClass} cursor-not-allowed bg-[#fff8f7]`}
                disabled
                value={currentUser?.role.replaceAll("_", " ") || "Administrator"}
              />
            </label>
          </div>
          <div className="flex justify-end border-t border-[#f1e4e2] pt-5">
            <button
              className="rounded-xl bg-[#570005] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#7a1214] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#570005]"
              type="submit"
            >
              Save changes
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}

const inputClass =
  "mt-1.5 h-11 w-full rounded-xl border border-[#ecd7d5] bg-white px-3 text-sm font-normal text-[#241917] outline-none focus:border-[#a65254] focus:ring-2 focus:ring-[#570005]/10";
