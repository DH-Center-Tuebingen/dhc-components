import { baseAttributeProps } from '../Attribute/definitions';

export interface StringProps extends baseAttributeProps {
    defaultValue: string,
    pattern?: string,
    autocomplete?: 'on' | 'off',
}
