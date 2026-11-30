import { Suspense } from "react";
import { Route, Routes } from "react-router-dom";
import { QueryState, routeConfig } from "@/shared";

export function AppRouter() {
  return (
    <Suspense fallback={<QueryState status="loading" loaderSize={70} />}>
      <Routes>
        {Object.values(routeConfig).map(({ element, path }) => (
          <Route key={path} path={path} element={element} />
        ))}
      </Routes>
    </Suspense>
  );
}
