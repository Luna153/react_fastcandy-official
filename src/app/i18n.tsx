import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

import tw from './locales/tw.json';
import cn from './locales/cn.json';
import en from './locales/en.json';

// const savedLang = typeof window !== 'undefined'
//     ? sessionStorage.getItem('lan') : null;
export function initI18n() {
    // if (typeof window === 'undefined') return Promise.resolve(); // SSR 不初始化

    if (!i18n.isInitialized) {
        return i18n
            .use(LanguageDetector) // 加入語言偵測
            .use(initReactI18next)
            .init({
                resources: {
                    tw: { translation: tw },
                    cn: { translation: cn },
                    en: { translation: en },
                },
                // lng: savedLang || 'tw', // 用 sessionStorage 儲存語言
                // lng: 'tw',
                lng: typeof window !== 'undefined' ? sessionStorage.getItem('i18nextLng') || 'tw' : 'tw', // 預設值
                fallbackLng: 'tw',
                interpolation: { escapeValue: false },
                detection: {
                    // 這裡改成使用 sessionStorage
                    order: ['sessionStorage', 'navigator'],
                    caches: ['sessionStorage'],
                },
            });
    }
    return Promise.resolve();
}


export default i18n;
