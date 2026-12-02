import {
  FEATURED_GENRES,
  MessageIcon,
  PhoneIcon,
  RouteBuilder,
} from "@/shared";
import { Link } from "react-router-dom";
import { useAuth } from "@/app/providers";
import styles from "./Footer.module.scss";

export const Footer = () => {
  const { user, isLoading } = useAuth();

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <Link
          className={styles.logo}
          to={RouteBuilder.main()}
          aria-label="КиноДом — главная"
        >
          <span>КИНО</span>
          <span className={styles.logoAccent}>ДОМ</span>
        </Link>

        <div className={styles.navBlock}>
          <nav
            className={styles.navigation}
            aria-label="Дополнительная навигация"
          >
            <h3 className={styles.title}>Меню</h3>
            <Link to={RouteBuilder.popularMovies()}>Фильмы</Link>
            <Link to={RouteBuilder.popularTv()}>Сериалы</Link>
            {!isLoading && user && (
              <Link to={RouteBuilder.favorites()}>Избранное</Link>
            )}
          </nav>

          <nav
            className={styles.navigation}
            aria-label="Каталог фильмов по жанрам"
          >
            <h3 className={styles.title}>Кино и сериалы</h3>
            <Link to={RouteBuilder.main()}>Весь каталог</Link>
            {FEATURED_GENRES.map(({ id, name }) => (
              <Link key={id} to={`${RouteBuilder.main()}#genre-${id}`}>
                {name}
              </Link>
            ))}
          </nav>
        </div>

        <address className={styles.contacts}>
          <h3 className={styles.title}>Техническая поддержка</h3>
          <a href="tel:+78008008080">
            <PhoneIcon /> +7 (800) 800-80-80
          </a>
          <a href="mailto:support@mail.ru">
            <MessageIcon /> support@mail.ru
          </a>
        </address>
      </div>

      <p className={styles.copyright}>© КиноДом 2020</p>
    </footer>
  );
};
