import { useId } from "react";
import { Modal } from "@/shared";
import styles from "./TrailerModal.module.scss";

type Props = {
  title: string;
  trailerKey: string;
  onClose: () => void;
};

export const TrailerModal = ({ title, trailerKey, onClose }: Props) => {
  const titleId = useId();

  return (
    <Modal
      onClose={onClose}
      titleId={titleId}
      ariaLabel={`Трейлер: ${title}`}
      className={styles.trailerModal}
    >
      <h2 id={titleId} className={styles.visuallyHidden}>
        Трейлер: {title}
      </h2>

      <iframe
        allowFullScreen
        title={`Трейлер: ${title}`}
        allow="autoplay; encrypted-media; picture-in-picture"
        src={`https://www.youtube.com/embed/${trailerKey}?autoplay=1`}
      />
    </Modal>
  );
};
