import { useI18n } from 'vue-i18n';

export type Messages = Record<string, Record<string, any>>;

export const globalI18n = () => {
    return useI18n({
        useScope: 'global',
    });
};

const messages: Messages = {};

export const getSupportedLanguages = () => {
    return Object.keys(messages);
};

export const getLocale = () => {
    return globalI18n().locale.value;
};

const mergeTranslations = (target: Record<string, any>, source: Record<string, any>) => {
    for(const key of Object.keys(source)) {
        const keyExistsInSource = source[key] !== null &&
        typeof source[key] === 'object' &&
        !Array.isArray(source[key]);
        if(keyExistsInSource) {
            target[key] ??= {};
            mergeTranslations(target[key], source[key]);
        } else {
            target[key] = source[key];
        }
    }

    return target;
}

const globalMessages = import.meta.glob('./*.json', {
    eager: true,
    import: 'default'
}) as Messages;

for(const [path, translations] of Object.entries(globalMessages)) {
    const locale = path.match(/\/([^/]+)\.json$/)?.[1];

    if (!locale) continue;

    messages[locale] ??= {};

    Object.assign(messages[locale], translations);
}

const componentMessages = import.meta.glob('../components/**/i18n/*.json', {
    eager: true,
    import: 'default'
}) as Messages;

for(const [path, translations] of Object.entries(componentMessages)) {
    const match = path.match(
        /^\.\.\/components\/(.+)\/i18n\/([^/]+)\.json$/
    );

    if(!match) continue;

    const [, componentPath, locale] = match;

    messages[locale] ??= {};

    const namespace = componentPath
        .split('/')
        .map(part => part.toLowerCase())
        .join('.');

    const keys = namespace.split('.');
    let target = messages[locale];

    for(const key of keys.slice(0, -1)) {
        target[key] ??= {};
        target = target[key];
    }

    target[keys[keys.length - 1]] ??= {};

    mergeTranslations(
        target[keys[keys.length - 1]],
        translations,
    );
}

export { messages };