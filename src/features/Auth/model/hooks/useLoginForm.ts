import { useState, type SyntheticEvent } from "react";
import { authApi } from "@/entities";
import { getAuthErrorMessage } from "../getAuthErrorMessage";
import { useNavigate } from "react-router-dom";
import { RouteBuilder } from "@/shared";

export const useLoginForm = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = async (event: SyntheticEvent<HTMLFormElement>) => {
    event.preventDefault();

    setError(null);
    setIsSubmitting(true);

    try {
      const { error } = await authApi.signIn({
        email,
        password,
      });

      if (error) {
        setError(getAuthErrorMessage(error, "signIn"));
        return;
      }

      navigate(RouteBuilder.main());
    } catch {
      setError("Не удалось выполнить вход. Попробуйте ещё раз.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return {
    error,
    email,
    setEmail,
    password,
    setPassword,
    isSubmitting,
    handleSubmit,
  };
};
