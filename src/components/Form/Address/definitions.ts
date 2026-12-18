import { baseAttributeProps } from '../Attribute/definitions';

export type AddressValueKeys = 'street' | 'housenumber' | 'postalcode' | 'city' | 'state' | 'country' | 'coordinates' | 'county' | 'suburb' | 'borough' | 'neighbourhood';
export type AddressValue = {
    street?: string,
    housenumber?: string,
    postalcode?: string,
    city?: string,
    state?: string,
    country?: string,
    coordinates?: Array<number|string>,
    county?: string,
    suburb?: string,
    borough?: string,
    neighbourhood?: string,
};

export interface AddressProps extends baseAttributeProps {
    defaultValue: AddressValue,
    endpoint?: string | Function,
    enableAutocomplete?: boolean,
}
