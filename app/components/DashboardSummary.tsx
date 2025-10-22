"use client";

import { useMemo } from "react";
import { useData } from "./providers/DataContext";
import { Card, CardBody, CardHeader } from "./ui/Card";

function daysArray(n: number) {
  return Array.from({ length: n }, (_, i) => i);
}

export default function DashboardSummary() {
  const { workouts, goals, meals } = useData();

  // Compute simple streak as consecutive days with workouts including today going backwards
  const streak = useMemo(() => {
    const dates = new Set(workouts.map((w) => w.date));
    let s = 0;
    for (let i = 0; i < 30; i++) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const iso = d.toISOString().slice(0, 10);
      if (dates.has(iso)) s++;
      else break;
    }
    return s;
  }, [workouts]);

  const goalsAchieved = goals.filter((g) => g.completed).length;

  // Weekly calories simple aggregation for last 7 days
  const weeklyCalories = useMemo(() => {
    const out: { day: string; total: number }[] = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const iso = d.toISOString().slice(0, 10);
      const total = meals
        .filter((m) => m.date === iso)
        .reduce((a, b) => a + b.calories, 0);
      out.push({ day: iso.slice(5), total });
    }
    return out;
  }, [meals]);

  const maxCal = Math.max(1, ...weeklyCalories.map((d) => d.total));

  return (
    <div className="space-y-6">
      {/* Summary cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <Card>
          <CardHeader>
            <div>
              <p className="text-sm text-zinc-500">Current Streak</p>
              <p className="text-2xl font-semibold">{streak} day{streak === 1 ? "" : "s"}</p>
            </div>
            <span className="h-10 w-10 rounded-xl bg-gradient-to-br from-orange-500 to-rose-500 text-white inline-flex items-center justify-center">🔥</span>
          </CardHeader>
          <CardBody>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">Keep it going! Don’t break the chain.</p>
          </CardBody>
        </Card>

        <Card>
          <CardHeader>
            <div>
              <p className="text-sm text-zinc-500">Goals Achieved</p>
              <p className="text-2xl font-semibold">{goalsAchieved}</p>
            </div>
            <span className="h-10 w-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-500 text-white inline-flex items-center justify-center">🎯</span>
          </CardHeader>
          <CardBody>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">Great progress—set a new challenge next.</p>
          </CardBody>
        </Card>

        <Card>
          <CardHeader>
            <div>
              <p className="text-sm text-zinc-500">Workouts Logged</p>
              <p className="text-2xl font-semibold">{workouts.length}</p>
            </div>
            <span className="h-10 w-10 rounded-xl bg-gradient-to-br from-sky-500 to-indigo-500 text-white inline-flex items-center justify-center">🏋️</span>
          </CardHeader>
          <CardBody>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">Strong consistency across the week.</p>
          </CardBody>
        </Card>

        <Card>
          <CardHeader>
            <div>
              <p className="text-sm text-zinc-500">This Week Calories</p>
              <p className="text-2xl font-semibold">
                {weeklyCalories.reduce((a, b) => a + b.total, 0).toLocaleString()}
              </p>
            </div>
            <span className="h-10 w-10 rounded-xl bg-gradient-to-br from-fuchsia-500 to-rose-500 text-white inline-flex items-center justify-center">🍽️</span>
          </CardHeader>
          <CardBody>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">Aim for a steady daily intake.</p>
          </CardBody>
        </Card>
      </div>

      {/* Simple bar chart */}
      <Card>
        <CardHeader>
          <h3 className="text-sm font-medium text-zinc-600 dark:text-zinc-300">Weekly Calories</h3>
        </CardHeader>
        <CardBody>
          <div className="flex items-end gap-3 h-40">
            {weeklyCalories.map((d) => {
              const h = Math.round((d.total / maxCal) * 100);
              return (
                <div key={d.day} className="flex-1 flex flex-col items-center gap-2">
                  <div
                    className="w-full rounded-t-lg bg-gradient-to-t from-rose-500 to-fuchsia-500"
                    style={{ height: `${Math.max(8, h)}%` }}
                    title={`${d.day}: ${d.total} cal`}
                  />
                  <span className="text-[11px] text-zinc-500">{d.day.slice(5)}</span>
                </div>
              );
            })}
          </div>
        </CardBody>
      </Card>

      {/* Recent items */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Card>
          <CardHeader>
            <h3 className="text-sm font-medium text-zinc-600 dark:text-zinc-300">Recent Workouts</h3>
          </CardHeader>
          <CardBody>
            <ul className="space-y-3">
              {workouts.slice(0, 5).map((w) => (
                <li key={w.id} className="flex items-center justify-between text-sm">
                  <span className="text-zinc-700 dark:text-zinc-200">
                    {w.date} — {w.exercise}
                  </span>
                  <span className="text-zinc-500">
                    {w.weight} lb{w.reps ? ` x${w.reps}` : ""}
                  </span>
                </li>
              ))}
            </ul>
          </CardBody>
        </Card>

        <Card>
          <CardHeader>
            <h3 className="text-sm font-medium text-zinc-600 dark:text-zinc-300">Active Goals</h3>
          </CardHeader>
          <CardBody>
            <ul className="space-y-3">
              {goals.slice(0, 5).map((g) => (
                <li key={g.id} className="text-sm flex items-center justify-between">
                  <span className="text-zinc-700 dark:text-zinc-200">{g.title}</span>
                  <span className="text-zinc-500">by {g.targetDate}</span>
                </li>
              ))}
            </ul>
          </CardBody>
        </Card>
      </div>
    </div>
  );
}
