<template>
    <Multiselect
        ref="multiselectRef"
        :name="name"
        :default-value="defaultValue"
        :options="options"
        :searchable="true"
        :metadata="metadata"
        :multiple="multiple"
        @change="handleChange"
    />
</template>

<script setup lang="ts">
    import { onMounted, ref } from 'vue';

    import Multiselect from '@/components/Multiselect/Multiselect.vue';

    import { MultiselectProps } from './definitions';
    import { MultiSelectOptions } from '@/components/Multiselect/definitions';

    onMounted(() => {
        setInitialValue();
    });

    const props = withDefaults(defineProps<MultiselectProps>(), {
        name: 'Multiselect',
        disabled: false,
        required: false,
        defaultValue: () => ({}),
        mode: 'single',
        options: () => ([]),
    });

    const emit = defineEmits(['change']);

    const multiselectRef = ref<typeof Multiselect | null>(null);

    const setInitialValue = () => {
        return props.defaultValue || {};
    };

    const reset = (value: Record<string, any>) => {
        multiselectRef.value?.reset(value);
    };

    const undirty = (value: Record<string, any>) => {
        multiselectRef.value?.undirty(value);
    };

    const handleChange = (event: Event) => {
        console.log("eventData", event)
        emit('change', event);
    };

    const metadata: MultiSelectOptions = {
        asObject: true,
        valueProp: 'id',
        label: 'label',
        hideSelected: true,
        searchable: true,
        trackBy: ['label'],
    };
    const multiple = props.mode === 'multiple';
</script>

<style src="@vueform/multiselect/themes/default.css"></style>