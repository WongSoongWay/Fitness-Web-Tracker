"use client";

import { useState } from "react";
import { useData } from "./providers/DataContext";
import { Card, CardBody, CardHeader } from "./ui/Card";

export default function GoalForm() {
  const { goals, addGoal } = useData();
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [target, setTarget] = useState("");
  const [targetDate, setTargetDate] = useState<string>(new Date().toISOString().slice(0, 10));

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim() || !target.trim()) return;
    addGoal({ title, target, targetDate, completed: false });
    setTitle("");
    setTarget("");
    setTargetDate(new Date().toISOString().slice(0, 10));
    setOpen(false);
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold">Your Goals</h2>
        <button
          onClick={() => setOpen(true)}
          className="inline-flex items-center gap-2 h-10 px-4 rounded-xl text-white bg-gradient-to-r from-rose-600 to-orange-500 shadow-sm hover:opacity-95"
        >
          + Add Goal
        </button>
      </div>

      <Card>
        <CardHeader>
          <h3 className="text-sm font-medium text-zinc-600 dark:text-zinc-300">Active Goals</h3>
        </CardHeader>
        <CardBody>
          <ul className="space-y-3">
            {goals.map((g) => (
              <li key={g.id} className="flex items-center justify-between text-sm">
                <div className="space-y-0.5">
                  <p className="font-medium text-zinc-800 dark:text-zinc-100">{g.title}</p>
                  <p className="text-zinc-500">Target: {g.target}</p>
                </div>
                <span className="text-zinc-500">by {g.targetDate}</span>
              </li>
            ))}
          </ul>
        </CardBody>
      </Card>

      {/* Modal */}
      {open && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/30 p-4" role="dialog" aria-modal>
          <div className="w-full max-w-md rounded-2xl border border-black/10 dark:border-white/10 bg-white dark:bg-zinc-900 shadow-xl">
            <div className="px-5 py-4 border-b border-black/5 dark:border-white/10 flex items-center justify-between">
              <h3 className="font-semibold">Add Workout Goal</h3>
              <button onClick={() => setOpen(false)} className="text-zinc-500 hover:text-zinc-700">✕</button>
            </div>
            <form onSubmit={submit} className="p-5 space-y-4">
              <div className="space-y-2">
                <label className="text-sm text-zinc-600">Goal</label>
                <input
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Bench Press 200 lbs"
                  className="w-full h-11 rounded-xl border border-black/10 dark:border-white/10 bg-white dark:bg-zinc-800 px-3 outline-none focus:ring-2 ring-rose-300 dark:ring-rose-500"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm text-zinc-600">Target</label>
                <input
                  value={target}
                  onChange={(e) => setTarget(e.target.value)}
                  placeholder="200 lbs"
                  className="w-full h-11 rounded-xl border border-black/10 dark:border-white/10 bg-white dark:bg-zinc-800 px-3 outline-none focus:ring-2 ring-rose-300 dark:ring-rose-500"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm text-zinc-600">Target date</label>
                <input
                  type="date"
                  value={targetDate}
                  onChange={(e) => setTargetDate(e.target.value)}
                  className="w-full h-11 rounded-xl border border-black/10 dark:border-white/10 bg-white dark:bg-zinc-800 px-3 outline-none focus:ring-2 ring-rose-300 dark:ring-rose-500"
                />
              </div>
              <div className="flex items-center justify-end gap-2 pt-2">
                <button type="button" onClick={() => setOpen(false)} className="h-10 px-4 rounded-xl border border-black/10 dark:border-white/10">Cancel</button>
                <button type="submit" className="h-10 px-4 rounded-xl text-white bg-gradient-to-r from-rose-600 to-orange-500 shadow-sm">Save Goal</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
