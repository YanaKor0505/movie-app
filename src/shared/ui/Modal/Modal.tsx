import { useEffect } from "react";
import clsx from "clsx";
import styles from "./Modal.module.scss";

type Props = {
  children: React.ReactNode;
  onClose: () => void;
  ariaLabel: string;
  titleId?: string;
  className?: string;
  overlayClassName?: string;
};

export const Modal = ({
  children,
  onClose,
  ariaLabel,
  titleId,
  className,
  overlayClassName,
}: Props) => {
  // Блокировка прокрутки страницы
  useEffect(() => {
    const scrollY = window.scrollY;

    const previousHtmlOverflow = document.documentElement.style.overflow;
    const previousBodyStyles = {
      position: document.body.style.position,
      top: document.body.style.top,
      width: document.body.style.width,
      overflow: document.body.style.overflow,
    };

    document.documentElement.style.overflow = "hidden";

    document.body.style.position = "fixed";
    document.body.style.top = `-${scrollY}px`;
    document.body.style.width = "100%";
    document.body.style.overflow = "hidden";

    return () => {
      document.documentElement.style.overflow = previousHtmlOverflow;

      document.body.style.position = previousBodyStyles.position;
      document.body.style.top = previousBodyStyles.top;
      document.body.style.width = previousBodyStyles.width;
      document.body.style.overflow = previousBodyStyles.overflow;

      window.scrollTo(0, scrollY);
    };
  }, []);

  // Закрытие по Escape
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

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
        aria-label={titleId ? undefined : ariaLabel}
        aria-labelledby={titleId}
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
