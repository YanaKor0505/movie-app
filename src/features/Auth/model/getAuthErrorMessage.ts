type AuthAction = "signIn" | "signUp";

type AuthErrorLike = {
  code?: string | null;
};

export const getAuthErrorMessage = (
  error: AuthErrorLike,
  action: AuthAction,
): string => {
  switch (error.code) {
    // Ошибки входа
    case "invalid_credentials":
      return "Неверный email или пароль. Проверьте введённые данные.";

    case "email_not_confirmed":
      return "Подтвердите email, перейдя по ссылке из письма.";

    // Ошибки регистрации
    case "user_already_exists":
    case "email_exists":
      return "Аккаунт с таким email уже существует. Попробуйте войти.";

    case "weak_password":
      return "Пароль слишком простой. Придумайте более надёжный пароль.";

    case "signup_disabled":
      return "Регистрация временно недоступна.";

    case "over_email_send_rate_limit":
      return "Слишком много попыток отправки письма. Попробуйте позже.";

    case "email_address_invalid":
      return "Указан некорректный email.";

    default:
      return action === "signIn"
        ? "Не удалось выполнить вход. Попробуйте ещё раз."
        : "Не удалось создать аккаунт. Попробуйте ещё раз.";
  }
};
