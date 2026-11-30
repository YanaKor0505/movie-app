import { useState, type SyntheticEvent } from "react";
import { authApi } from "@/entities";
import { getAuthErrorMessage } from "../getAuthErrorMessage";

export const useRegisterForm = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event: SyntheticEvent<HTMLFormElement>) => {
    event.preventDefault();

    setError(null);
    setSuccess(false);
    setIsSubmitting(true);

    try {
      const { error } = await authApi.signUp({
        name,
        email,
        password,
      });

      if (error) {
        setError(getAuthErrorMessage(error, "signUp"));
        return;
      }

      setSuccess(true);
    } catch {
      setError("Не удалось выполнить регистрацию. Попробуйте ещё раз.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return {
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
  };
};
