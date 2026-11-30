import { Component, type ErrorInfo, type ReactNode } from "react";
import styles from "./ErrorBoundary.module.scss";

type Props = {
  children: ReactNode;
};

type State = {
  hasError: boolean;
};

export class ErrorBoundary extends Component<Props, State> {
  state: State = {
    hasError: false,
  };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error("Application error:", error, errorInfo);
  }

  handleReload = () => {
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <section className={styles.wrapper}>
          <div className={styles.content}>
            <h1 className={styles.title}>Что-то пошло не так</h1>

            <p className={styles.description}>
              Произошла непредвиденная ошибка. Попробуйте обновить страницу.
            </p>

            <button
              type="button"
              className={styles.button}
              onClick={this.handleReload}
            >
              Обновить страницу
            </button>
          </div>
        </section>
      );
    }

    return this.props.children;
  }
}
