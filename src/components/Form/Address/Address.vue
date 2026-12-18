<template>
    <div class="rounded-3 p-3 border bg-white">
        <div
            v-if="!props.disabled"
            class="position-relative"
        >
            <div class="input-group">
                <input
                    ref="searchRef"
                    name="search"
                    id="search"
                    class="form-control"
                    type="text"
                    :placeholder="t('type_to_search')"
                    :disabled="props.disabled"
                    @input="handleChange('search', $event)"
                />
                <span class="input-group-text" id="search-icon">
                    <FontAwesomeIcon :icon="faSearch" />
                </span>
            </div>
            <List
                v-if="geocodingResults.length > 0"
                class="position-absolute top-100 mt-1"
                :items="geocodingResults"
                @executed="geocodingResults = []"
            >
                <template #item="{item}">
                    <div>
                        <div
                            v-if="item.customData.building && item.customData.building != item.customData.house_number"
                            class="fw-medium"
                        >
                            {{ item.customData.building }}
                        </div>
                        <div
                            :class="{'small': item.customData.building && item.customData.building != item.customData.house_number}"
                            class="d-flex gap-1"
                        >
                            <span v-if="item.customData.road">
                                {{ item.customData.road }} {{ item.customData.house_number }}
                            </span>
                            <span
                                v-if="item.customData.suburb || item.customData.quarter"
                                class="d-flex flex-row"
                            >
                                <span>(</span>
                                <span>
                                    {{ item.customData.suburb || item.customData.quarter }}
                                </span>
                                <span v-if="item.customData.neighbourhood">
                                    /{{ item.customData.neighbourhood }}
                                </span>
                                <span>)</span>
                            </span>
                            <span
                                v-if="item.customData.road && item.customData.postcode"
                                class="text-secondary"
                            >
                                &bull;
                            </span>
                            <span>
                                {{ item.customData.postcode }} {{ item.customData.city || item.customData.town || item.customData.village || item.customData.political }}
                            </span>
                        </div>
                        <div class="text-secondary small">
                            {{ item.customData.state }}, {{ item.customData.country }}
                        </div>
                        <div
                            v-if="describeWithBadge(item.customData.metadata)"
                            class="small position-absolute top-0 end-0 m-1 text-primary"
                            :title="t('info.coarse_address_result')"
                        >
                            <FontAwesomeIcon :icon="faCircleExclamation" />
                        </div>
                    </div>
                </template>
            </List>
        </div>
        <div class="d-flex flex-column flex-sm-row gap-2">
            <div class="flex-grow-1">
                <label for="street">
                    {{ t('street') }}
                </label>
                <String
                    ref="streetRef"
                    name="street"
                    :autocomplete="autocompleteState"
                    :disabled="props.disabled"
                    :default-value="props.defaultValue.street || ''"
                    @change="handleChange('street', $event)"
                    @error="updateErrors"
                />
            </div>
            <div>
                <label for="housenumber">
                    {{ t('housenumber') }}
                </label>
                <String
                    ref="housenumberRef"
                    name="housenumber"
                    :autocomplete="autocompleteState"
                    :disabled="props.disabled"
                    :default-value="props.defaultValue.housenumber || ''"
                    @change="handleChange('housenumber', $event)"
                    @error="updateErrors"
                />
            </div>
        </div>
        <div class="d-flex flex-column flex-sm-row gap-2">
            <div>
                <label for="postalcode">
                    {{ t('postalcode') }}
                </label>
                <String
                    ref="postalRef"
                    name="postalcode"
                    :autocomplete="autocompleteState"
                    :disabled="props.disabled"
                    :default-value="props.defaultValue.postalcode || ''"
                    :pattern="'\\d{5}'"
                    @change="handleChange('postalcode', $event)"
                    @error="updateErrors"
                />
            </div>
            <div class="flex-grow-1">
                <label for="city">
                    {{ t('city') }}
                </label>
                <String
                    ref="cityRef"
                    name="city"
                    :autocomplete="autocompleteState"
                    :disabled="props.disabled"
                    :default-value="props.defaultValue.city || ''"
                    @change="handleChange('city', $event)"
                    @error="updateErrors"
                />
            </div>
        </div>
        <div class="d-flex flex-column flex-sm-row gap-2">
            <div class="col">
                <label for="suburb">
                    {{ t('suburb') }}
                </label>
                <String
                    ref="suburbRef"
                    name="suburb"
                    :autocomplete="autocompleteState"
                    :disabled="props.disabled"
                    :default-value="props.defaultValue.suburb || ''"
                    @change="handleChange('suburb', $event)"
                    @error="updateErrors"
                />
            </div>
            <div class="col">
                <label for="neighbourhood">
                    {{ t('neighbourhood') }}
                </label>
                <String
                    ref="neighbourRef"
                    name="neighbourhood"
                    :autocomplete="autocompleteState"
                    :disabled="props.disabled"
                    :default-value="props.defaultValue.neighbourhood || ''"
                    @change="handleChange('neighbourhood', $event)"
                    @error="updateErrors"
                />
            </div>
        </div>
        <div class="d-flex flex-column flex-sm-row gap-2">
            <div class="flex-fill">
                <label for="country">
                    {{ t('country') }}
                </label>
                <String
                    ref="countryRef"
                    name="country"
                    :autocomplete="autocompleteState"
                    :disabled="props.disabled"
                    :default-value="props.defaultValue.country || ''"
                    @change="handleChange('country', $event)"
                    @error="updateErrors"
                />
            </div>
            <div class="flex-fill">
                <label for="state">
                    {{ t('state') }}
                </label>
                <String
                    ref="stateRef"
                    name="state"
                    :autocomplete="autocompleteState"
                    :disabled="props.disabled"
                    :default-value="props.defaultValue.state || ''"
                    @change="handleChange('state', $event)"
                    @error="updateErrors"
                />
            </div>
            <div class="flex-fill">
                <label for="county">
                    {{ t('county') }}
                </label>
                <String
                    ref="countyRef"
                    name="county"
                    :autocomplete="autocompleteState"
                    :disabled="props.disabled"
                    :default-value="props.defaultValue.county || ''"
                    @change="handleChange('county', $event)"
                    @error="updateErrors"
                />
            </div>
        </div>
        <div class="d-flex flex-row justify-content-end small text-secondary mt-1">
            {{ formatCoordinates(coordinateRef) }}
        </div>
    </div>
</template>

<script setup lang="ts">
    import {
        computed,
        ref,
    } from 'vue';

    import { initI18n } from '@/i18n/i18n';

    import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome';
    import {
        faSearch,
        faCircleExclamation,
    } from '@fortawesome/free-solid-svg-icons';

    import {
            geocodingSearch,
            get as getUrl,
    } from '@/utils/fetch';
    import { debounce } from '@/utils/timing';

    import { NominatimObject } from '@/types/Geocoding';

    import * as de from './i18n/de.json';
    import * as en from './i18n/en.json';

    import String from '../String/String.vue';
    import List from '@/components/Layout/List/List.vue';
    import type {
        ListItem,
    } from '@/types/List';

    import { ChangeEvent } from '../Attribute/definitions';
    import { AddressProps, AddressValue, AddressValueKeys } from './definitions';
    import { toSearchString } from '@/utils/geocoding';

    const props = withDefaults(defineProps<AddressProps>(), {
        name: 'Address',
        disabled: false,
        required: false,
        defaultValue: () => ({}),
        endpoint: undefined,
        enableAutocomplete: false,
    });

    const autocompleteState = computed(() => props.enableAutocomplete ? 'on' : 'off');

    const geocodingResults = ref<ListItem[]>([]);

    const emit = defineEmits(['change']);

    const messages = {
        de,
        en,
    };
    const i18n = initI18n(messages);
    // @ts-ignore
    const t = i18n.global.t;

    const isValid = ref<boolean>(false);
    const isDirty = ref<boolean>(false);
    const data = ref<AddressValue>(props.defaultValue || {});

    const validationErrors = ref<Partial<Record<AddressValueKeys, string[]>>>({});
    const searchRef = ref<typeof String | null>(null);
    const streetRef = ref<typeof String | null>(null);
    const housenumberRef = ref<typeof String | null>(null);
    const postalRef = ref<typeof String | null>(null);
    const cityRef = ref<typeof String | null>(null);
    const countryRef = ref<typeof String | null>(null);
    const suburbRef = ref<typeof String | null>(null);
    const neighbourRef = ref<typeof String | null>(null);
    const countyRef = ref<typeof String | null>(null);
    const stateRef = ref<typeof String | null>(null);
    const coordinateRef = ref<Array<number|string>>([]);

    if(props.defaultValue.coordinates) {
        coordinateRef.value = props.defaultValue.coordinates;
    }

    const formatCoordinates = (coordinates: Array<number|string>) => {
        return coordinates.map(coordinate => `${coordinate}°`).join(', ');
    };

    const describeWithBadge = (value: NominatimObject) => {
        switch(value.addresstype) {
            case 'political':
            case 'country':
            case 'state':
            case 'region':
            case 'county':
            case 'city':
            case 'town':
            case 'village':
                return true;
            default:
                return false;
        }
    };

    const reset = (value: AddressValue) => {
        value = value || props.defaultValue;
        if(searchRef.value) searchRef.value.value = '';
        streetRef.value?.reset(value.street);
        housenumberRef.value?.reset(value.housenumber);
        postalRef.value?.reset(value.postalcode);
        cityRef.value?.reset(value.city);
        countryRef.value?.reset(value.country);
        suburbRef.value?.undirty(value.suburb);
        neighbourRef.value?.undirty(value.neighbourhood);
        countyRef.value?.reset(value.county);
        stateRef.value?.reset(value.state);
        coordinateRef.value = value.coordinates || [];
    };

    const undirty = (value: AddressValue) => {
        value = value || {};
        if(searchRef.value) searchRef.value.value = '';
        streetRef.value?.undirty(value.street);
        housenumberRef.value?.undirty(value.housenumber);
        postalRef.value?.undirty(value.postalcode);
        cityRef.value?.undirty(value.city);
        countryRef.value?.undirty(value.country);
        suburbRef.value?.undirty(value.suburb);
        neighbourRef.value?.undirty(value.neighbourhood);
        countyRef.value?.undirty(value.county);
        stateRef.value?.undirty(value.state);
        coordinateRef.value = value.coordinates || [];
    };

    const handleChange = debounce(async (from: AddressValueKeys | 'search', event: ChangeEvent|InputEvent) => {
        if(from === 'search') {
            const elem = (event as InputEvent)?.target as HTMLInputElement;
            if(!elem) return;
            let results: NominatimObject[] = [];
            const queryString = encodeURIComponent(elem.value);
            if(props.endpoint) {
                if(typeof props.endpoint === 'function') {
                    results = await props.endpoint(queryString, false);
                } else {
                    results = await getUrl(props.endpoint + queryString);
                }
            } else {
                results = await geocodingSearch(queryString, false);
            }
            geocodingResults.value = results.slice(0, 10).map(result => {
                return {
                    name: result.name,
                    customData: {
                        ...result.address,
                        metadata: {
                            addresstype: result.addresstype,
                        },
                    },
                    action: () => {
                        if(result.address) {
                            const street = result.address.road || '';
                            data.value.street = street;
                            streetRef.value?.externalChange(street);

                            const houseNumber = (result.address.house_number || '').toString();
                            data.value.housenumber = houseNumber;
                            housenumberRef.value?.externalChange(houseNumber);

                            const postcode = result.address.postcode || '';
                            data.value.postalcode = postcode;
                            postalRef.value?.externalChange(postcode);

                            let city = '';
                            if(result.address.city) {
                                city = result.address.city;
                            } else if(result.address.town) {
                                city = result.address.town;
                            } else if(result.address.village) {
                                city = result.address.village;
                            }
                            data.value.city = city;
                            cityRef.value?.externalChange(city);

                            let suburb = '';
                            if(result.address.suburb) {
                                suburb = result.address.suburb;
                            } else if(result.address.quarter) {
                                suburb = result.address.quarter;
                            } else if(result.address.borough) {
                                suburb = result.address.borough;
                            }
                            data.value.suburb = suburb;
                            suburbRef.value?.externalChange(suburb);

                            const neighbourhood = result.address.neighbourhood || '';
                            data.value.neighbourhood = neighbourhood;
                            neighbourRef.value?.externalChange(neighbourhood);

                            const state = result.address.state || '';
                            data.value.state = state;
                            stateRef.value?.externalChange(state);

                            const country = result.address.country || '';
                            data.value.country = country;
                            countryRef.value?.externalChange(country);

                            const county = result.address.county || '';
                            data.value.county = county;
                            countyRef.value?.externalChange(county);
                            if(result.lat && result.lon) {
                                coordinateRef.value = [
                                    result.lat,
                                    result.lon,
                                ];
                                data.value.coordinates = coordinateRef.value;
                            } else {
                                coordinateRef.value = [];
                            }
                        }
                        if(searchRef.value) searchRef.value.value = '';
                    }
                }
            });
        } else {
            const changeEvent = (event as ChangeEvent);
            data.value[from] = changeEvent.value;

            // TODO set correct dirty/valid state
            isValid.value = true;
            isDirty.value = true;
            emit('change', {
                valid: isValid.value,
                dirty: isDirty.value,
                value: data.value,
            });
        }
    });

    const updateErrors = (from: AddressValueKeys, errors: string[]) => {
        validationErrors.value[from] = errors.slice();
    };

    defineExpose({
        data,
        undirty,
        reset,
        isValid,
        isDirty,
    });
</script>

<style scoped>
</style>