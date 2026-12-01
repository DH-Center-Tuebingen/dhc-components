import axios, { AxiosRequestConfig } from 'axios';

import { NominatimObject } from '@/types/Geocoding';

export const http = axios.create({
    headers: {
        common: {},
    },
});

export async function get(url: string, config?: AxiosRequestConfig<any, any> | undefined) {
    return http.get(url, config)
        .then(response => response.data)
        .catch(e => e);
}

export async function getIconClassInfo(iconClass: string) {
    return get(`https://iconclass.org/${iconClass}.json`, {});
}

export async function getRismInfo(rismId: string) {
    return get(`https://rism.online/sources/${rismId}`, {});
}

export async function geocodingSearch(query: string, structured: boolean = true): Promise<NominatimObject[]> {
    const params = structured ? query : `q=${query}`;
    return get(`http://localhost:8080/search?${params}&addressdetails=1`);
}