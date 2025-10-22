"use client";

import { useState } from "react";
import { useData } from "./providers/DataContext";
import { Card, CardBody, CardHeader } from "./ui/Card";

export default function WorkoutLogForm() {
  const { workouts, addWorkout } = useData();
  const [date, setDate] = useState<string>(new Date().toISOString().slice(0, 10));
  const [exercise, setExercise] = useState("");
  const [weight, setWeight] = useState<string>("");
  const [reps, setReps] = useState<string>("");

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const w = Number(weight);
    const r = reps ? Number(reps) : undefined;
    if (!exercise.trim() || !w || !date) return;
    addWorkout({ date, exercise, weight: w, reps: r });
    setExercise("");
    setWeight("");
    setReps("");
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold">Workout Log</h2>
      </div>

      <Card>
        <CardHeader>
          <h3 className="text-sm font-medium text-zinc-600 dark:text-zinc-300">Add Workout</h3>
        </CardHeader>
        <CardBody>
          <form onSubmit={submit} className="grid grid-cols-1 md:grid-cols-5 gap-3">
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="h-11 rounded-xl border border-black/10 dark:border-white/10 bg-white dark:bg-zinc-800 px-3 outline-none focus:ring-2 ring-sky-300 dark:ring-sky-500"
            />
            <input
              value={exercise}
              onChange={(e) => setExercise(e.target.value)}
              placeholder="Exercise"
              className="h-11 rounded-xl border border-black/10 dark:border-white/10 bg-white dark:bg-zinc-800 px-3 outline-none focus:ring-2 ring-sky-300 dark:ring-sky-500"
            />
            <input
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
              placeholder="Weight (lb)"
              inputMode="numeric"
              className="h-11 rounded-xl border border-black/10 dark:border-white/10 bg-white dark:bg-zinc-800 px-3 outline-none focus:ring-2 ring-sky-300 dark:ring-sky-500"
            />
            <input
              value={reps}
              onChange={(e) => setReps(e.target.value)}
              placeholder="Reps (optional)"
              inputMode="numeric"
              className="h-11 rounded-xl border border-black/10 dark:border-white/10 bg-white dark:bg-zinc-800 px-3 outline-none focus:ring-2 ring-sky-300 dark:ring-sky-500"
            />
            <button
              type="submit"
              className="h-11 rounded-xl text-white bg-gradient-to-r from-sky-600 to-indigo-600 shadow-sm hover:opacity-95"
            >
              Add
            </button>
          </form>
        </CardBody>
      </Card>

      <Card>
        <CardHeader>
          <h3 className="text-sm font-medium text-zinc-600 dark:text-zinc-300">Recent Workouts</h3>
        </CardHeader>
        <CardBody>
          <ul className="divide-y divide-black/5 dark:divide-white/10">
            {workouts.slice(0, 10).map((w) => (
              <li key={w.id} className="py-3 flex items-center justify-between text-sm">
                <div className="space-y-0.5">
                  <p className="font-medium text-zinc-800 dark:text-zinc-100">{w.exercise}</p>
                  <p className="text-zinc-500">{w.date}</p>
                </div>
                <span className="text-zinc-600 dark:text-zinc-300">
                  {w.weight} lb{w.reps ? ` x${w.reps}` : ""}
                </span>
              </li>
            ))}
          </ul>
        </CardBody>
      </Card>
    </div>
  );
}
