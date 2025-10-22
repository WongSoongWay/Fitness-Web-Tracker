"use client";

import { usePathname } from "next/navigation";

const titles: Record<string, string> = {
  "/dashboard": "Dashboard",
  "/workouts": "Workouts",
  "/goals": "Goals",
  "/meals": "Meals",
};

export default function Navbar() {
  const pathname = usePathname() || "/dashboard";
  const title = titles[pathname] ?? "Fitness Tracker";

  return (
    <header className="sticky top-0 z-30 backdrop-blur border-b border-black/5 dark:border-white/10 bg-white/70 dark:bg-zinc-900/60 supports-[backdrop-filter]:bg-white/50 supports-[backdrop-filter]:dark:bg-zinc-900/50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center gap-4">
        <div className="md:hidden">
          {/* Placeholder for mobile menu button (future) */}
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-rose-500 to-orange-500 text-white font-semibold shadow-sm">FT</span>
        </div>
        <h1 className="text-lg sm:text-xl font-semibold bg-gradient-to-r from-rose-600 via-fuchsia-600 to-sky-600 bg-clip-text text-transparent">
          {title}
        </h1>
        <div className="ml-auto flex items-center gap-3">
          <div className="hidden md:flex items-center">
            <input
              className="h-10 w-56 rounded-xl border border-black/10 dark:border-white/10 bg-white/80 dark:bg-zinc-800/70 px-3 text-sm outline-none focus:ring-2 ring-rose-300 dark:ring-rose-500"
              placeholder="Search…"
            />
          </div>
          <div className="h-9 w-9 rounded-full bg-gradient-to-br from-sky-500 to-indigo-500 flex items-center justify-center text-white text-sm font-semibold">U</div>
        </div>
      </div>
    </header>
  );
}
