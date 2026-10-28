import kk from './compact-kk';
import ru from './compact-ru';
import en from './compact-en';
import {useI18n} from './index';
export const compactDictionaries={kk,ru,en};
export const useCompact=()=>compactDictionaries[useI18n().lang];
