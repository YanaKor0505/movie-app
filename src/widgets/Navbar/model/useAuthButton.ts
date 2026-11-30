import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { authApi } from "@/entities";
import { RouteBuilder } from "@/shared";
import { useAuth } from "@/app/providers";

export const useAuthButton = () => {
  const { user, isLoading } = useAuth();
  const navigate = useNavigate();

  const [error, setError] = useState<string | null>(null);
  const [isSigningOut, setIsSigningOut] = useState(false);

  const navigateToAuth = () => navigate(RouteBuilder.auth());

  const userName =
    typeof user?.user_metadata?.name === "string" &&
    user.user_metadata.name.trim()
      ? user.user_metadata.name
      : "Пользователь";

  const handleSignOut = async () => {
    if (isSigningOut) return;

    setError(null);
    setIsSigningOut(true);

    try {
      const { error } = await authApi.signOut();

      if (error) {
        setError("Не удалось выйти из аккаунта. Попробуйте ещё раз.");
        return;
      }

      navigateToAuth();
    } catch {
      setError("Не удалось выйти из аккаунта. Проверьте интернет-соединение.");
    } finally {
      setIsSigningOut(false);
    }
  };

  return {
    user,
    error,
    userName,
    isLoading,
    isSigningOut,
    handleSignOut,
    navigateToAuth,
  };
};
