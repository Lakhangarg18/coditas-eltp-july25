import { useEffect } from "react";
import styles from "./Modal.module.scss"
import type { ModalProps } from "./Modal.types.ts"

const Modal = ({ children, onClose = () => { }, closeOnBackdrop = false }: ModalProps) => {
    const closeModal = () => {
        if (closeOnBackdrop) onClose();
    }

    useEffect(() => {
        document.body.style.overflow = 'hidden';

        return () => {
            document.body.style.overflow = 'unset';
        };
    }, []);

    return (
        <div onClick={closeModal} className={styles.ModalBackdrop}>
            <div onClick={(e) => e.stopPropagation()} className={styles.Modal}>
                {children}
            </div>
        </div>
    );
};

export default Modal 
