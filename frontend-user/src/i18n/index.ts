import { createI18n } from 'vue-i18n'
import zhHant from './locales/zh-Hant'
import en from './locales/en'

export type MessageSchema = typeof zhHant

const i18n = createI18n<[MessageSchema], 'zh-Hant' | 'en'>({
  legacy: false,
  locale: localStorage.getItem('locale') || 'zh-Hant',
  fallbackLocale: 'en',
  messages: {
    'zh-Hant': zhHant,
    en,
  },
})

export default i18n
