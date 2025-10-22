"use client";

import { DataProvider } from "./components/providers/DataContext";

export default function Providers({ children }: { children: React.ReactNode }) {
  return <DataProvider>{children}</DataProvider>;
}
