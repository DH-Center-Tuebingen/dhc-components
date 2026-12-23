<template>
    <div class="was-validated">
        <NumberBase
            ref="inputRef"
            :id="props.name"
            :float="false"
            :disabled="props.disabled"
            :default-value="props.defaultValue"
            :hide-controls="props.hideControls"
            :name="props.name"
            @change="handleChange"
            @error="updateErrors"
        />
        <div class="invalid-feedback">
            <div
                v-for="(msg, i) in validationErrors"
                :key="`error-${props.name}-${i}`"
            >
                {{ msg }}
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
    import { ref } from 'vue';

    import NumberBase from '../NumberBase/NumberBase.vue';

    import { ChangeEvent } from '../Attribute/definitions';
    import { IntegerProps } from './definitions';

    const props = withDefaults(defineProps<IntegerProps>(), {
        name: 'Integer',
        disabled: false,
        required: false,
        defaultValue: '',
        hideControls: false,
    });

    const emit = defineEmits(['change']);

    const validationErrors = ref<string[]>([]);
    const inputRef = ref<typeof NumberBase | null>(null);

    const reset = (value: number | string) => {
        inputRef.value?.reset(value);
    };

    const undirty = (value: number | string) => {
        inputRef.value?.undirty(value);
    };

    const handleChange = (event: ChangeEvent) => {
        emit('change', event);
    };

    const updateErrors = (errors: string[]) => {
        validationErrors.value = errors.slice();
    };
</script>

<style scoped>
</style>