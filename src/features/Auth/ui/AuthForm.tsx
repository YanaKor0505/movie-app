import { useState } from "react";
import { LoginForm } from "./LoginForm";
import { RegisterForm } from "./RegisterForm";
import styles from "./AuthForm.module.scss";

export const AuthForm = () => {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div className={styles.authPage}>
      <div className={styles.authCard}>
        <div className={styles.heading}>
          <p className={styles.subtitle}>ТВОЯ КИНОТЕКА</p>
          <h1 className={styles.title}>
            {isLogin ? "С возвращением!" : "Добро пожаловать!"}
          </h1>
          <p className={styles.description}>
            {isLogin
              ? "Войди в аккаунт и продолжай открывать мир кино."
              : "Создай аккаунт и собирай свою коллекцию любимых фильмов."}
          </p>
        </div>

        {isLogin ? <LoginForm /> : <RegisterForm />}

        <div className={styles.switch}>
          <span>{isLogin ? "Ещё нет аккаунта?" : "Уже есть аккаунт?"}</span>

          <button
            type="button"
            className={styles.switchButton}
            onClick={() => setIsLogin((prev) => !prev)}
          >
            {isLogin ? "Зарегистрироваться" : "Войти"}
          </button>
        </div>
      </div>

      <p className={styles.footer}>YOUR MOVIE WORLD STARTS HERE</p>
    </div>
  );
};
