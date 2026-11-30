import type { User } from "@supabase/supabase-js";

export type AuthCredentials = {
  email: string;
  password: string;
  name?: string;
};

export type AuthUser = User | null;
