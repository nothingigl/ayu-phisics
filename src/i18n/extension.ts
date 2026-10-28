import { kkExtension } from "./extension-kk";
import { ruExtension } from "./extension-ru";
import { enExtension } from "./extension-en";
import { useI18n } from "./index";
export const extensionDictionaries = {
  kk: kkExtension,
  ru: ruExtension,
  en: enExtension,
};
export const useExtension = () => extensionDictionaries[useI18n().lang];
export type ExtensionMessages = typeof kkExtension.common;
export type NewExperimentId = 15 | 17 | 18 | 19 | 20 | 21 | 22;
