"use client";

import { useMemo, useState } from "react";
import { Activity, Search } from "lucide-react";
import { recentActivities } from "./admin-mock-data";

export function AdminActivities() {
  const [search, setSearch] = useState("");
  const items = useMemo(() => {
    const query = search.trim().toLowerCase();
    return query
      ? recentActivities.filter((item) =>
          `${item.person} ${item.action} ${item.target}`.toLowerCase().includes(query),
        )
      : recentActivities;
  }, [search]);

  return (
    <div className="space-y-7">
      <header>
        <p className="text-sm font-semibold text-[#8e6d13]">Campus administration</p>
        <h1 className="mt-2 text-2xl font-bold tracking-tight text-[#241917] sm:text-[30px]">
          Recent activities
        </h1>
        <p className="mt-2 text-sm leading-6 text-[#806d69]">
          Keep track of the latest changes across your campus.
        </p>
      </header>
      <section className="overflow-hidden rounded-2xl border border-[#ecd7d5] bg-white">
        <div className="flex flex-col gap-4 border-b border-[#f1e4e2] p-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div>
            <h2 className="font-semibold text-[#241917]">Activity log</h2>
            <p aria-live="polite" className="mt-1 text-xs text-[#947f79]">
              Showing {items.length} recent updates
            </p>
          </div>
          <label className="relative block sm:w-72">
            <span className="sr-only">Search activities</span>
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-[#a28e89]"
            />
            <input
              className="h-10 w-full rounded-xl border border-[#ecd7d5] bg-[#fffdfc] pl-9 pr-3 text-sm outline-none placeholder:text-[#a28e89] focus:border-[#a65254] focus:ring-2 focus:ring-[#570005]/10"
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search activities"
              type="search"
              value={search}
            />
          </label>
        </div>
        {items.length ? (
          <div className="divide-y divide-[#f5eeec]">
            {items.map((item) => (
              <article className="flex gap-4 px-5 py-5 sm:px-6" key={`${item.person}-${item.target}`}>
                <span className={`flex size-10 shrink-0 items-center justify-center rounded-full text-xs font-bold ${item.color}`}>
                  {item.initials}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-sm leading-6 text-[#58413f]">
                    <span className="font-semibold text-[#241917]">{item.person}</span>{" "}
                    {item.action.toLowerCase()}
                  </p>
                  <p className="mt-1 text-sm font-medium text-[#7a1214]">{item.target}</p>
                  <p className="mt-1.5 text-xs text-[#a28e89]">{item.time}</p>
                </div>
                <Activity aria-hidden="true" className="mt-1 size-4 shrink-0 text-[#c2aeaa]" />
              </article>
            ))}
          </div>
        ) : (
          <div className="px-5 py-16 text-center">
            <h3 className="text-sm font-semibold text-[#241917]">No activities found</h3>
            <p className="mt-1 text-sm text-[#947f79]">Try searching for a different name or update.</p>
          </div>
        )}
        <div className="border-t border-[#f1e4e2] px-5 py-3.5 text-xs text-[#947f79] sm:px-6">
          Sample activity data · API integration can replace this feed.
        </div>
      </section>
    </div>
  );
}
