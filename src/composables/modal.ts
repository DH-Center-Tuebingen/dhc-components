import {
    Component,
    markRaw,
    reactive,
} from 'vue';

// Definition to dynamically allow all defined props of a (modal) component in
// useModal() options parameter
type ComponentProps<C> =
  C extends new (...args: any) => { $props: infer P }
    ? P
    : never;

// List of all possible modal option parameters
// They are passed down to a modal instance as props and should be passed to
// Modal base class (Modal.vue) using `v-bind="props"`
export type ModalOptions = {
    show?: boolean;
    closeOnOutsideClick?: boolean;
    closeOnEsc?: boolean;
};

type ModalEmits = {
    onClose?: Function;
    // onCancel?: Function;
    // onSubmit?: Function;
};

// This is a "collection" of all supported modal options
// and a predefined set of events that might have a default action defined here
type ModalArgs = ModalOptions & ModalEmits;

export const modalInstances = reactive<any[]>([]);

let modalId = 0;

export const useModal = <C extends Component,>(component: C, options: Partial<ComponentProps<C>>) => {
    const optionsAsArgs = (options || {}) as ModalArgs;
    const {
        onClose,
        ...props
    } = optionsAsArgs;
    const modal = reactive({
        id: modalId++,
        component: markRaw(component),
        props,
        show: optionsAsArgs?.show || false,
        onClose: onClose,
    });

    const show = () => {
        modal.show = true;
    };

    const hide = (destroy: boolean = false) => {
        modal.show = false;
        if(destroy) {
            const index = modalInstances.indexOf(modal);

            if(index != -1) {
                modalInstances.splice(index, 1);
            }
        }
    };

    if(!modal.onClose) {
        modal.onClose = hide;
    }

    modalInstances.push(modal);

    return {
        show,
        hide,
    };
};

export default useModal;