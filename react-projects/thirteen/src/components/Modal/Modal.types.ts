import type { PropsWithChildren } from "react";

export interface ModalProps extends PropsWithChildren {
    onClose?: () => void
    closeOnBackdrop?: boolean;
} 
