"use client";

import React, { createContext, useContext, useMemo, useState } from "react";

export type Goal = {
  id: string;
  title: string;
  target: string;
  targetDate: string; // ISO date
  createdAt: string; // ISO date
  completed?: boolean;
};

export type Workout = {
  id: string;
  date: string; // ISO date
  exercise: string;
  weight: number;
  reps?: number;
  notes?: string;
};

export type MealType = "breakfast" | "lunch" | "dinner" | "snacks";

export type MealEntry = {
  id: string;
  date: string; // ISO date
  mealType: MealType;
  calories: number;
  note?: string;
};

type DataContextValue = {
  goals: Goal[];
  workouts: Workout[];
  meals: MealEntry[];
  addGoal: (g: Omit<Goal, "id" | "createdAt">) => void;
  addWorkout: (w: Omit<Workout, "id">) => void;
  addMeal: (m: Omit<MealEntry, "id">) => void;
};

const DataContext = createContext<DataContextValue | null>(null);

function uid() {
  return Math.random().toString(36).slice(2, 10);
}

function todayISO(offsetDays = 0) {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  return d.toISOString().slice(0, 10);
}

const initialGoals: Goal[] = [
  {
    id: uid(),
    title: "Bench Press 200 lbs",
    target: "200 lbs",
    targetDate: todayISO(30),
    createdAt: todayISO(-7),
  },
  {
    id: uid(),
    title: "Run 5K under 25 min",
    target: "5K < 25m",
    targetDate: todayISO(45),
    createdAt: todayISO(-14),
  },
];

const initialWorkouts: Workout[] = [
  { id: uid(), date: todayISO(-3), exercise: "Bench Press", weight: 180, reps: 5 },
  { id: uid(), date: todayISO(-2), exercise: "Squat", weight: 225, reps: 5 },
  { id: uid(), date: todayISO(-1), exercise: "Deadlift", weight: 275, reps: 3 },
];

const initialMeals: MealEntry[] = [
  { id: uid(), date: todayISO(-2), mealType: "breakfast", calories: 420 },
  { id: uid(), date: todayISO(-2), mealType: "lunch", calories: 680 },
  { id: uid(), date: todayISO(-2), mealType: "dinner", calories: 760 },
  { id: uid(), date: todayISO(-1), mealType: "breakfast", calories: 380 },
  { id: uid(), date: todayISO(-1), mealType: "dinner", calories: 800 },
  { id: uid(), date: todayISO(0), mealType: "lunch", calories: 700 },
];

export function DataProvider({ children }: { children: React.ReactNode }) {
  const [goals, setGoals] = useState<Goal[]>(initialGoals);
  const [workouts, setWorkouts] = useState<Workout[]>(initialWorkouts);
  const [meals, setMeals] = useState<MealEntry[]>(initialMeals);

  const addGoal: DataContextValue["addGoal"] = (g) => {
    setGoals((prev) => [
      { id: uid(), createdAt: todayISO(), ...g },
      ...prev,
    ]);
  };

  const addWorkout: DataContextValue["addWorkout"] = (w) => {
    setWorkouts((prev) => [{ id: uid(), ...w }, ...prev]);
  };

  const addMeal: DataContextValue["addMeal"] = (m) => {
    setMeals((prev) => [{ id: uid(), ...m }, ...prev]);
  };

  const value = useMemo(
    () => ({ goals, workouts, meals, addGoal, addWorkout, addMeal }),
    [goals, workouts, meals]
  );

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
}

export function useData() {
  const ctx = useContext(DataContext);
  if (!ctx) throw new Error("useData must be used within DataProvider");
  return ctx;
}
