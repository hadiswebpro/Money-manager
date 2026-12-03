import { useEffect, useReducer, type ReactNode } from "react";
import { DataContext } from "./DataContext";
import { dataReducer, initialAppDataState } from "./dataReducer";
import type { AppDataState } from "./types";

const STORAGE_KEY = "moneta.app-data.v1";

function loadInitialState(): AppDataState {
  if (typeof window === "undefined") return initialAppDataState;

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return initialAppDataState;

    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return initialAppDataState;

    const data = parsed as Partial<AppDataState>;
    const requiredCollections: (keyof AppDataState)[] = [
      "transactions",
      "wallets",
      "categories",
      "transfers",
      "budgets",
      "goals",
      "goalContributions",
      "recurringTransactions",
    ];

    if (requiredCollections.some((key) => !Array.isArray(data[key]))) {
      return initialAppDataState;
    }

    return data as AppDataState;
  } catch {
    return initialAppDataState;
  }
}

export function DataProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(
    dataReducer,
    initialAppDataState,
    loadInitialState,
  );

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (error) {
      console.error("Could not save Moneta data", error);
    }
  }, [state]);

  return (
    <DataContext.Provider value={{ state, dispatch }}>
      {children}
    </DataContext.Provider>
  );
}
