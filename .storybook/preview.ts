import { setup, type Preview } from "@storybook/vue3";
import { fn } from "@storybook/test";
import i18n from "./i18n";
import { messages } from '@/i18n/i18n';
import { setValidationLocale } from '@/components/Form/validation/rulesets';

import 'bootstrap';
import 'bootstrap/scss/bootstrap.scss';
import '@/scss/main.scss';
import { ColorfullBackground } from "./backgrounds";

import './story.css';

setup((app) => {
    app.use(i18n);
});

setValidationLocale(i18n.global.t);

const locales = Object.keys(messages);

const preview: Preview = {
    globalTypes: {
        locale: {
            description: 'Current Language',
            defaultValue: i18n.global.locale.value,
            toolbar: {
                title: 'Language',
                icon: 'globe',
                items: locales.map(locale => ({
                    value: locale,
                    title: locale.toUpperCase(),
                })),
                dynamicTitle: true,
            },
        },
    },
    decorators: [
        (story, context) => {
            const locale = context.globals.locale;

            if(locale && i18n.global.locale.value !== locale) {
                i18n.global.locale.value = locale;
            }

            return story();
        },
    ],
  parameters: {
    backgrounds: {
      default: 'gray',
      values: [
        { name: 'gray', value: '#eeeeee' },
        { name: 'dark', value: '#000000' },
        ColorfullBackground,
      ],
    },
    args: {
      onClick: fn(),
    },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },

  tags: ["autodocs"]
};

export default preview;
