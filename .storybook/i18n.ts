import { createI18n } from 'vue-i18n';

import { messages } from '../src/i18n/i18n';

const i18n = createI18n({
    legacy: false,
    locale: 'en',
    fallbackLocale: 'en',
    messages,
});

export default i18n;