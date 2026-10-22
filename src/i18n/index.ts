import { createContext, useContext } from "react";
import { kk, type Dictionary, type Lang } from "./kk";
import { ru } from "./ru";
import { en } from "./en";
export { type Lang, type Dictionary };
export const dictionaries = { kk, ru, en };
export const I18n = createContext<{ lang: Lang; t: Dictionary }>({
  lang: "kk",
  t: kk,
});
export const useI18n = () => useContext(I18n);
