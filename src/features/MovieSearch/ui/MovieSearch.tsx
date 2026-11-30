import { SearchTrigger } from "./SearchTrigger";
import { SearchPanel } from "./SearchPanel";
import { useMovieSearchPreview } from "../model";
import styles from "./MovieSearch.module.scss";

type Props = {
  className?: string;
};

export const MovieSearch = ({ className }: Props) => {
  const {
    isOpen,
    movies,
    isError,
    isLoading,
    handleOpen,
    handleClose,
    searchValue,
    searchPageUrl,
    setSearchValue,
    isSearchActive,
  } = useMovieSearchPreview();

  return (
    <div className={styles.search}>
      {!isOpen ? (
        <SearchTrigger className={className} onClick={handleOpen} />
      ) : (
        <SearchPanel
          movies={movies}
          isError={isError}
          isLoading={isLoading}
          onClose={handleClose}
          searchValue={searchValue}
          searchPageUrl={searchPageUrl}
          setSearchValue={setSearchValue}
          isSearchActive={isSearchActive}
        />
      )}
    </div>
  );
};
