import { createContext } from "react";
import type { Dispatch } from "react";
import type { AppDataAction, AppDataState } from "./types";

export interface DataContextValue {
  state: AppDataState;
  dispatch: Dispatch<AppDataAction>;
}

export const DataContext = createContext<DataContextValue | undefined>(undefined);
