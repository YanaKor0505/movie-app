import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { moviesApi, useMoviesSearch } from "@/entities";
import { RouteBuilder, useDebounce } from "@/shared";

export const useMovieSearchPreview = () => {
  const [searchValue, setSearchValue] = useState("");
  const [isOpen, setIsOpen] = useState(false);

  const debouncedQuery = useDebounce(searchValue, 300);
  const isSearchActive = debouncedQuery.trim().length >= 2;

  const {
    movies: searchMovies,
    isLoading: isSearchLoading,
    isError: isSearchError,
  } = useMoviesSearch({
    query: debouncedQuery,
  });

  const searchPageUrl = RouteBuilder.search(debouncedQuery);

  const popularMoviesQuery = useQuery({
    ...moviesApi.getPopularMoviesQueryOptions(),
    enabled: isOpen && !isSearchActive,
  });

  const movies = isSearchActive
    ? searchMovies.slice(0, 6)
    : (popularMoviesQuery.data?.results.slice(0, 6) ?? []);

  const isLoading = isSearchActive
    ? isSearchLoading
    : popularMoviesQuery.isLoading;

  const isError = isSearchActive ? isSearchError : popularMoviesQuery.isError;

  const handleOpen = () => {
    setIsOpen(true);
    document.documentElement.style.overflow = "hidden";
  };

  const handleClose = () => {
    setIsOpen(false);
    setSearchValue("");
    document.documentElement.style.overflow = "";
  };

  return {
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
  };
};
