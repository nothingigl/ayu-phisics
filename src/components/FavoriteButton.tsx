import { useLearning } from "../app/Learning";
import { useI18n } from "../i18n";
import { titles } from "../experiments/catalog";
import { Icon } from "./Icon";
export function FavoriteButton({ id, compact = false }: { id: number; compact?: boolean }) {
  const { favorites, toggleFavorite } = useLearning(), { t, lang } = useI18n();
  const selected = favorites.includes(id), label = selected ? t.removeFavorite : t.addFavorite;
  return <button className={`favorite-button${compact ? " compact" : ""}`} aria-pressed={selected} aria-label={`${label}: ${titles[lang][id - 1]}`} onClick={() => toggleFavorite(id)}><Icon name="favorite" />{!compact && <span>{selected ? t.savedFavorite : t.addFavorite}</span>}</button>;
}
