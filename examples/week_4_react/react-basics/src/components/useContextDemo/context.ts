import { createContext } from "react";
import type { User } from "./useContextDemo";

export const DashboardContext = createContext<User | undefined>(undefined);