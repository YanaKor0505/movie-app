import { supabase } from "@/shared";
import type { AuthCredentials } from "../model";

export const authApi = {
  // Регистрация
  signUp: ({ email, password, name }: AuthCredentials) => {
    return supabase.auth.signUp({
      email,
      password,
      options: {
        emailRedirectTo: window.location.origin,
        data: {
          name,
        },
      },
    });
  },

  // Вход
  signIn: ({ email, password }: AuthCredentials) => {
    return supabase.auth.signInWithPassword({
      email,
      password,
    });
  },

  // Выход
  signOut: () => {
    return supabase.auth.signOut();
  },
};
