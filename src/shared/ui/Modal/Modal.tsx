import { useModal } from "./model";
import styles from "./Modal.module.scss";
import clsx from "clsx";

type Props = {
  children: React.ReactNode;
  onClose: () => void;
  titleId?: string;
  ariaLabel: string;
  className?: string;
  overlayClassName?: string;
};

export const Modal = ({
  children,
  onClose,
  titleId,
  ariaLabel,
  className,
  overlayClassName,
}: Props) => {
  useModal({ onClose });

  return (
    <div
      className={clsx(styles.overlay, overlayClassName)}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-label={titleId ? undefined : ariaLabel}
        className={clsx(styles.modal, className)}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Закрыть"
          className={styles.closeButton}
        >
          ×
        </button>

        {children}
      </div>
    </div>
  );
};
