"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const nav = [
  { href: "/dashboard", label: "Dashboard", emoji: "🏠" },
  { href: "/workouts", label: "Workouts", emoji: "🏋️" },
  { href: "/goals", label: "Goals", emoji: "🎯" },
  { href: "/meals", label: "Meals", emoji: "🍽️" },
];

export default function Sidebar() {
  const pathname = usePathname();
  return (
    <div className="h-full flex flex-col">
      <div className="h-16 border-b border-black/5 dark:border-white/10 flex items-center px-6">
        <div className="inline-flex items-center gap-2">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-rose-500 to-orange-500 text-white font-semibold shadow-sm">FT</span>
          <span className="text-base font-semibold">Fitness Tracker</span>
        </div>
      </div>
      <nav className="p-4 space-y-2">
        {nav.map((n) => {
          const active = pathname === n.href;
          return (
            <Link
              key={n.href}
              href={n.href}
              className={
                "group flex items-center gap-3 rounded-xl px-3 py-2 text-sm transition " +
                (active
                  ? "bg-gradient-to-r from-rose-500/15 to-orange-500/15 text-rose-700 dark:text-rose-200 ring-1 ring-rose-500/30"
                  : "hover:bg-black/5 dark:hover:bg-white/5 text-zinc-700 dark:text-zinc-300")
              }
            >
              <span className="text-lg" aria-hidden>
                {n.emoji}
              </span>
              <span>{n.label}</span>
            </Link>
          );
        })}
      </nav>
      <div className="mt-auto p-4 text-xs text-zinc-500 dark:text-zinc-400">
        <p>Stay consistent. You've got this! 💪</p>
      </div>
    </div>
  );
}
