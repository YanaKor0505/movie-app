import type { ReactNode } from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../AuthProvider";
import { QueryState, RoutePath } from "@/shared";

type RequireAuthProps = {
  children: ReactNode;
};

export const RequireAuth = ({ children }: RequireAuthProps) => {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return <QueryState status="loading" loaderSize={70} />;
  }

  if (!user) {
    return <Navigate to={RoutePath.auth} replace />;
  }

  return children;
};
