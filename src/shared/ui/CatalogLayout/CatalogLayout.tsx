import type { ReactNode, Ref } from "react";
import { Loader } from "../Loader";
import styles from "./CatalogLayout.module.scss";

type Props = {
  title: ReactNode;
  children: ReactNode;
  footer?: ReactNode;
  cursorRef?: Ref<HTMLDivElement>;
  isFetchingNextPage?: boolean;
};

export const CatalogLayout = ({
  title,
  children,
  footer,
  cursorRef,
  isFetchingNextPage,
}: Props) => {
  return (
    <div className={styles.wrapper}>
      <h1 className={styles.title}>{title}</h1>

      <div className={styles.container}>
        {children}

        <div ref={cursorRef} className={styles.loader}>
          {isFetchingNextPage && <Loader />}
        </div>
      </div>

      {footer}
    </div>
  );
};
