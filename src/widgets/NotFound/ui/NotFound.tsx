import { RouteBuilder } from "@/shared";
import { Link } from "react-router-dom";
import styles from "./NotFound.module.scss";

export const NotFound = () => {
  return (
    <section className={styles.wrapper}>
      <div className={styles.content}>
        <span className={styles.code}>404</span>

        <h1 className={styles.title}>Страница не найдена</h1>

        <p className={styles.description}>
          Кажется, такой страницы не существует или она была перемещена.
        </p>

        <Link to={RouteBuilder.main()} className={styles.button}>
          Вернуться на главную
        </Link>
      </div>
    </section>
  );
};
