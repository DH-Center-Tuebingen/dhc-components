<template>
    <component
        v-for="modal in modalInstances"
        :key="modal.id"
        :is="modal.component"
        v-bind="modal.props"
        :show="modal.show"
        @close="modal.onClose"
    />
</template>

<script setup lang="ts">
    import { modalInstances } from '@/composables/modal';
</script>