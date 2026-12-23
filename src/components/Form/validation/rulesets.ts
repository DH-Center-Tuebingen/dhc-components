import {
    array,
    mixed,
    number,
    object,
    string,
    setLocale,
} from 'yup';

import type { Composer } from 'vue-i18n';

export const setValidationLocale = (t: Composer['t']) => {
    setLocale({
        mixed: {
            default: '${path} is invalid',
            required: t('form.validation.field_is_required'),
            notType: ({ type }) => {
                return t(`form.validation.field_is_not_${type}`);
            }
        },
        number: {
            integer: t('form.validation.field_is_integer')
        }
    });
};

const url = () => string().url();

const integer = () => number().integer();

export {
    array,
    integer,
    mixed,
    number,
    object,
    string,
    url,
};
