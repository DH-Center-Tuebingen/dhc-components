<template>
    <div class="d-flex flex-row align-items-center gap-2 form-control">
        <div
            class="bg-secondary flex-grow-1 rounded-5"
            style="height: 3px;"
        />
        <span class="fw-bold">
            {{ title }}
        </span>
        <div
            class="bg-secondary flex-grow-1 rounded-5"
            style="height: 3px;"
        />
    </div>
</template>

<script setup lang="ts">
    import { computed } from 'vue';

    import { globalI18n } from '@/i18n/i18n';

    import { SeparatorProps } from './definitions';

    const props = withDefaults(defineProps<SeparatorProps>(), {
        name: 'Separator',
        disabled: false,
        required: false,
        defaultValue: undefined,
    });

    const { t } = globalI18n();

    const title = computed(() => props.defaultValue?.label ? props.defaultValue.label : t('form.separator.default_title'));
</script>

<style scoped>
</style>