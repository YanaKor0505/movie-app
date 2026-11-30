import type { InputHTMLAttributes } from "react";
import styles from "./AuthInput.module.scss";

type Props = Omit<InputHTMLAttributes<HTMLInputElement>, "id" | "className"> & {
  id: string;
  label: string;
};

export const AuthInput = ({ id, label, ...inputProps }: Props) => {
  return (
    <div className={styles.field}>
      <label className={styles.label} htmlFor={id}>
        {label}
      </label>

      <input className={styles.input} id={id} {...inputProps} />
    </div>
  );
};
