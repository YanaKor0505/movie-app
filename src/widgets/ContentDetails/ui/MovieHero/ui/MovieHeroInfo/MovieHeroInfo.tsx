import styles from "./MovieHeroInfo.module.scss";

type Props = {
  title: string;
  rating: number;
  metadata: string;
};

export const MovieHeroInfo = ({ title, rating, metadata }: Props) => {
  return (
    <>
      <h1 className={styles.title}>{title}</h1>
      <div className={styles.metadata}>
        <span className={styles.rating}>★ {rating.toFixed(1)}</span>
        <span>{metadata}</span>
      </div>
    </>
  );
};
