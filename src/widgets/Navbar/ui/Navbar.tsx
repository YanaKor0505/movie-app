import { MovieSearch } from "@/features";
import { RouteBuilder } from "@/shared";
import { Link, NavLink } from "react-router-dom";
import { AuthButton } from "./AuthButton";
import styles from "./Navbar.module.scss";
import clsx from "clsx";
import { useAuth } from "@/app/providers";

export const Navbar = () => {
  const { user, isLoading } = useAuth();

  return (
    <header className={styles.navbar}>
      <div className={styles.container}>
        <Link
          className={styles.logo}
          to={RouteBuilder.main()}
          aria-label="КиноДом — главная"
        >
          <span>КИНО</span>
          <span className={styles.logoAccent}>ДОМ</span>
        </Link>

        <nav className={styles.navigation} aria-label="Основная навигация">
          <NavLink
            className={({ isActive }) => clsx(isActive && styles.active)}
            to={RouteBuilder.popularMovies()}
          >
            Фильмы
          </NavLink>
          <NavLink
            className={({ isActive }) => clsx(isActive && styles.active)}
            to={RouteBuilder.popularTv()}
          >
            Сериалы
          </NavLink>
          {!isLoading && user && (
            <NavLink
              className={({ isActive }) => clsx(isActive && styles.active)}
              to={RouteBuilder.favorites()}
            >
              Избранное
            </NavLink>
          )}
        </nav>

        <div className={styles.actions}>
          <MovieSearch className={styles.searchButton} />
          <AuthButton />
        </div>
      </div>
    </header>
  );
};
