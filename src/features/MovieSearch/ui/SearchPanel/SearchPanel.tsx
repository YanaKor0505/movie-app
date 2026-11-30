import { SearchIcon } from "lucide-react";
import type { Movie } from "@/entities";
import { SearchPreview } from "./SearchPreview";
import styles from "../MovieSearch.module.scss";

type Props = {
  movies: Movie[];
  isError: boolean;
  isLoading: boolean;
  onClose: () => void;
  searchValue: string;
  searchPageUrl: string;
  setSearchValue: (value: string) => void;
  isSearchActive: boolean;
};

export const SearchPanel = ({
  movies,
  isError,
  isLoading,
  onClose,
  searchValue,
  searchPageUrl,
  setSearchValue,
  isSearchActive,
}: Props) => {
  return (
    <>
      <div className={styles.inputWrapper}>
        <SearchIcon />

        <input
          autoFocus
          type="search"
          value={searchValue}
          className={styles.input}
          placeholder="Название фильма или сериала"
          onChange={(event) => setSearchValue(event.target.value)}
        />

        <button
          type="button"
          onClick={onClose}
          aria-label="Закрыть поиск"
          className={styles.closeButton}
        >
          ×
        </button>
      </div>

      <button
        type="button"
        onClick={onClose}
        aria-label="Закрыть поиск"
        className={styles.backdrop}
      />

      <div className={styles.results}>
        <div className={styles.resultsContent}>
          <SearchPreview
            movies={movies}
            onClose={onClose}
            isError={isError}
            isLoading={isLoading}
            searchPageUrl={searchPageUrl}
            isSearchActive={isSearchActive}
          />
        </div>
      </div>
    </>
  );
};
