import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { Footer, Navbar } from "@/widgets";
import { ScrollToTop } from "@/shared";
import { AppRouter } from "./providers";
import "./styles/index.scss";

export function App() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);

  return (
    <div className="app">
      <Navbar />
      <AppRouter />
      <Footer />
      <ScrollToTop />
    </div>
  );
}
