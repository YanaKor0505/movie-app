import { AuthInput } from "../AuthInput";
import { useRegisterForm } from "../../model";
import styles from "../AuthForm.module.scss";

export const RegisterForm = () => {
  const {
    name,
    email,
    error,
    success,
    setName,
    setEmail,
    password,
    setPassword,
    isSubmitting,
    handleSubmit,
  } = useRegisterForm();

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <AuthInput
        id="register-name"
        label="Имя"
        type="text"
        placeholder="Как к тебе обращаться?"
        autoComplete="name"
        value={name}
        onChange={(event) => setName(event.target.value)}
        minLength={2}
        maxLength={40}
        required
      />

      <AuthInput
        id="register-email"
        label="Email"
        type="email"
        placeholder="Введите email"
        autoComplete="email"
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        required
      />

      <AuthInput
        id="register-password"
        label="Пароль"
        type="password"
        placeholder="Минимум 6 символов"
        autoComplete="new-password"
        value={password}
        onChange={(event) => setPassword(event.target.value)}
        minLength={6}
        required
      />

      {error && (
        <p className={styles.error} role="alert">
          {error}
        </p>
      )}

      {success && (
        <p className={styles.success} role="status">
          Регистрация выполнена. Проверьте почту для подтверждения аккаунта.
        </p>
      )}

      <button className={styles.submit} type="submit" disabled={isSubmitting}>
        {isSubmitting ? "Регистрация..." : "Создать аккаунт"}
      </button>
    </form>
  );
};
