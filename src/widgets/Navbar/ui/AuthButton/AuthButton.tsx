import { AvatarIcon, LogoutIcon } from "@/shared";
import { useAuthButton } from "../../model";
import styles from "./AuthButton.module.scss";

export const AuthButton = () => {
  const {
    user,
    error,
    userName,
    isLoading,
    isSigningOut,
    handleSignOut,
    navigateToAuth,
  } = useAuthButton();

  if (isLoading) {
    return null;
  }

  return (
    <div className={styles.auth}>
      {user ? (
        <>
          <div className={styles.profile}>
            <div className={styles.avatar}>
              <AvatarIcon />
            </div>

            <span className={styles.userName}>{userName}</span>
          </div>

          <button
            className={styles.iconButton}
            type="button"
            onClick={handleSignOut}
            disabled={isSigningOut}
            aria-label="Выйти из аккаунта"
            title="Выйти"
          >
            <LogoutIcon />
          </button>
        </>
      ) : (
        <button
          className={styles.loginButton}
          type="button"
          onClick={navigateToAuth}
        >
          <AvatarIcon />
          <span>Войти</span>
        </button>
      )}

      {error && (
        <p className={styles.error} role="alert">
          {error}
        </p>
      )}
    </div>
  );
};
