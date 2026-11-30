import { Loader } from "../Loader";
import styles from "./QueryState.module.scss";

type QueryStateProps = {
  status: "loading" | "error" | "empty";
  message?: string;
  loaderSize?: number;
  minHeight?: number | string;
};

export const QueryState = ({
  status,
  message,
  loaderSize = 70,
  minHeight = 300,
}: QueryStateProps) => {
  return (
    <div className={styles.wrapper} style={{ minHeight }} role="status">
      {status === "loading" ? (
        <Loader size={loaderSize} />
      ) : (
        <p className={styles.message}>{message}</p>
      )}
    </div>
  );
};
