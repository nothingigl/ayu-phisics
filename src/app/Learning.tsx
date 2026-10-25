import { normalizeLearning } from "../experiments/routes";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { experiments } from "../experiments/catalog";
const valid = (id: unknown): id is number =>
  typeof id === "number" && experiments.some((e) => e.id === id);
const key = "ayu-learning-v1";
interface Saved {
  favorites: number[];
  last: number | null;
  lastMode?: string;
}
function read(): Saved {
  try {
    const value = JSON.parse(localStorage.getItem(key) || "null");
    return normalizeLearning(value);
  } catch {
    return { favorites: [], last: null };
  }
}
const Learning = createContext<
  Saved & {
    toggleFavorite: (id: number) => void;
    visit: (id: number, mode?: string) => void;
  }
>({ favorites: [], last: null, toggleFavorite: () => {}, visit: () => {} });
export function LearningProvider({ children }: { children: ReactNode }) {
  const [saved, setSaved] = useState<Saved>(read);
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(saved));
    } catch {}
  }, [saved]);
  const toggleFavorite = useCallback((id: number) => {
    if (valid(id))
      setSaved((previous) => ({
        ...previous,
        favorites: previous.favorites.includes(id)
          ? previous.favorites.filter((v) => v !== id)
          : [...previous.favorites, id],
      }));
  }, []);
  const visit = useCallback((id: number, mode?: string) => {
    if (valid(id))
      setSaved((previous) =>
        previous.last === id && previous.lastMode === mode
          ? previous
          : { ...previous, last: id, lastMode: mode },
      );
  }, []);
  return (
    <Learning.Provider value={{ ...saved, toggleFavorite, visit }}>
      {children}
    </Learning.Provider>
  );
}
export const useLearning = () => useContext(Learning);
