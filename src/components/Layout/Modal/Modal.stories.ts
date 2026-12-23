import type { Meta, StoryObj } from '@storybook/vue3';

import Modal from './ModalPlayground.vue';

const meta: Meta<typeof Modal> = {
    component: Modal,
};

export default meta;

type Story = StoryObj<typeof Modal>;

export const Default: Story = {
};