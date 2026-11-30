import { AuthInput } from "../AuthInput";
import { useLoginForm } from "../../model";
import styles from "../AuthForm.module.scss";

export const LoginForm = () => {
  const {
    error,
    email,
    setEmail,
    password,
    setPassword,
    isSubmitting,
    handleSubmit,
  } = useLoginForm();

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <AuthInput
        id="login-email"
        label="Email"
        type="email"
        placeholder="Введите email"
        autoComplete="email"
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        required
      />
      <AuthInput
        id="login-password"
        label="Пароль"
        type="password"
        placeholder="Введите пароль"
        autoComplete="current-password"
        value={password}
        onChange={(event) => setPassword(event.target.value)}
        required
      />

      {error && (
        <p className={styles.error} role="alert">
          {error}
        </p>
      )}

      <button className={styles.submit} type="submit" disabled={isSubmitting}>
        {isSubmitting ? "Входим..." : "Войти"}
      </button>
    </form>
  );
};
