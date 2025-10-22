"use client";

import { useMemo, useState } from "react";
import { useData, MealType } from "./providers/DataContext";
import { Card, CardBody, CardHeader } from "./ui/Card";

const MEAL_TYPES: MealType[] = ["breakfast", "lunch", "dinner", "snacks"];

export default function CalorieTracker() {
  const { meals, addMeal } = useData();
  const [date, setDate] = useState<string>(new Date().toISOString().slice(0, 10));
  const [mealType, setMealType] = useState<MealType>("breakfast");
  const [calories, setCalories] = useState<string>("");
  const [note, setNote] = useState<string>("");

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const c = Number(calories);
    if (!c || !date || !mealType) return;
    addMeal({ date, mealType, calories: c, note: note || undefined });
    setCalories("");
    setNote("");
  }

  const byDate = useMemo(() => {
    const map = new Map<string, { total: number; items: typeof meals }>();
    for (const m of meals) {
      const v = map.get(m.date) || { total: 0, items: [] as typeof meals };
      v.total += m.calories;
      (v.items as any).push(m);
      map.set(m.date, v);
    }
    return Array.from(map.entries())
      .sort((a, b) => (a[0] < b[0] ? 1 : -1))
      .slice(0, 7);
  }, [meals]);

  return (
    <div className="space-y-6">
      <h2 className="text-lg font-semibold">Calorie Tracker</h2>

      <Card>
        <CardHeader>
          <h3 className="text-sm font-medium text-zinc-600 dark:text-zinc-300">Log Meal</h3>
        </CardHeader>
        <CardBody>
          <form onSubmit={submit} className="grid grid-cols-1 md:grid-cols-6 gap-3">
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="h-11 rounded-xl border border-black/10 dark:border-white/10 bg-white dark:bg-zinc-800 px-3 outline-none focus:ring-2 ring-rose-300 dark:ring-rose-500"
            />
            <select
              value={mealType}
              onChange={(e) => setMealType(e.target.value as MealType)}
              className="h-11 rounded-xl border border-black/10 dark:border-white/10 bg-white dark:bg-zinc-800 px-3 outline-none focus:ring-2 ring-rose-300 dark:ring-rose-500"
            >
              {MEAL_TYPES.map((t) => (
                <option key={t} value={t}>
                  {t[0].toUpperCase() + t.slice(1)}
                </option>
              ))}
            </select>
            <input
              value={calories}
              onChange={(e) => setCalories(e.target.value)}
              placeholder="Calories"
              inputMode="numeric"
              className="h-11 rounded-xl border border-black/10 dark:border-white/10 bg-white dark:bg-zinc-800 px-3 outline-none focus:ring-2 ring-rose-300 dark:ring-rose-500"
            />
            <input
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Note (optional)"
              className="h-11 rounded-xl border border-black/10 dark:border-white/10 bg-white dark:bg-zinc-800 px-3 outline-none focus:ring-2 ring-rose-300 dark:ring-rose-500 md:col-span-2"
            />
            <button
              type="submit"
              className="h-11 rounded-xl text-white bg-gradient-to-r from-rose-600 to-orange-500 shadow-sm hover:opacity-95"
            >
              Add
            </button>
          </form>
        </CardBody>
      </Card>

      <Card>
        <CardHeader>
          <h3 className="text-sm font-medium text-zinc-600 dark:text-zinc-300">Recent Days</h3>
        </CardHeader>
        <CardBody>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {byDate.map(([d, v]) => (
              <div key={d} className="p-4 rounded-xl border border-black/5 dark:border-white/10 bg-white/70 dark:bg-zinc-900/60">
                <div className="flex items-center justify-between">
                  <p className="font-medium text-zinc-800 dark:text-zinc-100">{d}</p>
                  <span className="text-sm text-zinc-600 dark:text-zinc-300">{v.total} cal</span>
                </div>
                <ul className="mt-3 space-y-2 text-sm">
                  {v.items.map((m) => (
                    <li key={m.id} className="flex items-center justify-between">
                      <span className="capitalize text-zinc-600 dark:text-zinc-300">{m.mealType}</span>
                      <span className="text-zinc-700 dark:text-zinc-200">{m.calories}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </CardBody>
      </Card>
    </div>
  );
}
