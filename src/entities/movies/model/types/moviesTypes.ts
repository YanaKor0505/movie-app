export type ContentType = "movie" | "tv";

// Список фильмов
export type MovieDto = {
  adult: boolean;
  backdrop_path: string | null;
  genre_ids?: number[];
  id: number;
  original_language: string;
  original_title?: string;
  overview: string;
  popularity: number;
  poster_path: string | null;
  release_date?: string;
  title?: string;
  video?: boolean;
  vote_average: number;
  vote_count: number;
};

// Список сериалов
export type TvDto = {
  adult: boolean;
  backdrop_path: string | null;
  genre_ids?: number[];
  id: number;
  origin_country?: string[];
  original_language: string;
  original_name?: string;
  overview: string;
  popularity: number;
  poster_path: string | null;
  first_air_date?: string;
  name?: string;
  vote_average: number;
  vote_count: number;
};

export type ContentDto = MovieDto | TvDto;

export type ResponseWrapperDto<T> = {
  id?: number;
  page: number;
  results: T[];
  total_pages: number;
  total_results: number;
};

export type TvShowsDto = ResponseWrapperDto<TvDto>;
export type MoviesDto = ResponseWrapperDto<MovieDto>;
export type ContentListDto = ResponseWrapperDto<ContentDto>;

// Общие данные фильма и сериала
export type ContentBaseDto = {
  adult: boolean;
  backdrop_path: string | null;
  genres: MovieGenreDto[];
  homepage: string | null;
  id: number;
  origin_country: string[];
  original_language: string;
  overview: string;
  popularity: number;
  poster_path: string | null;
  production_companies: ProductionCompanyDto[];
  production_countries: ProductionCountryDto[];
  spoken_languages: SpokenLanguageDto[];
  status: string;
  tagline: string | null;
  vote_average: number;
  vote_count: number;
};

export type ProductionCompanyDto = {
  id: number;
  logo_path: string | null;
  name: string;
  origin_country: string;
};

export type ProductionCountryDto = {
  iso_3166_1: string;
  name: string;
};

export type SpokenLanguageDto = {
  english_name: string;
  iso_639_1: string;
  name: string;
};

// Детальная информация о фильме
export type MovieDetailDto = ContentBaseDto & {
  belongs_to_collection: {
    id: number;
    name: string;
    poster_path: string | null;
    backdrop_path: string | null;
  } | null;
  budget: number;
  imdb_id: string | null;
  original_title: string;
  release_date: string;
  revenue: number;
  runtime: number | null;
  title: string;
  video: boolean;
};

// Детальная информация о сериале
export type TvDetailDto = ContentBaseDto & {
  created_by: TvCreatorDto[];
  episode_run_time: number[];
  first_air_date: string;
  in_production: boolean;
  languages: string[];
  last_air_date: string;
  last_episode_to_air: TvEpisodeDto | null;
  name: string;
  next_episode_to_air: TvEpisodeDto | null;
  networks: TvNetworkDto[];
  number_of_episodes: number;
  number_of_seasons: number;
  original_name: string;
  seasons: TvSeasonDto[];
  type: string;
};

export type ContentDetailDto = MovieDetailDto | TvDetailDto;
export type Content = ContentDto | ContentDetailDto;

export type TvCreatorDto = {
  id: number;
  credit_id: string;
  name: string;
  gender: number;
  profile_path: string | null;
};

export type TvNetworkDto = {
  id: number;
  logo_path: string | null;
  name: string;
  origin_country: string;
};

// Краткая информация о сезоне
export type TvSeasonDto = {
  air_date: string | null;
  episode_count: number;
  id: number;
  name: string;
  overview: string;
  poster_path: string | null;
  season_number: number;
  vote_average: number;
};

// Эпизод сериала
export type TvEpisodeDto = {
  id: number;
  name: string;
  overview: string;
  vote_average: number;
  vote_count: number;
  air_date: string | null;
  episode_number: number;
  production_code: string;
  runtime: number | null;
  season_number: number;
  show_id: number;
  still_path: string | null;
};

// Детальная информация о сезоне с эпизодами
export type TvSeasonDetailDto = {
  _id: string;
  air_date: string | null;
  episodes: TvEpisodeDto[];
  name: string;
  overview: string;
  id: number;
  poster_path: string | null;
  season_number: number;
  vote_average: number;
};

// Жанры
export type MovieGenreDto = {
  id: number;
  name: string;
};

export type MovieGenresDto = {
  genres: MovieGenreDto[];
};

// Общие данные человека из съёмочной группы
export type CreditPersonDto = {
  adult: boolean;
  gender: number;
  id: number;
  known_for_department: string;
  name: string;
  original_name: string;
  popularity: number;
  profile_path: string | null;
};

// Актёры фильма
export type MovieCastDto = CreditPersonDto & {
  cast_id: number;
  character: string;
  credit_id: string;
  order: number;
};

// Съёмочная группа фильма
export type MovieCrewDto = CreditPersonDto & {
  credit_id: string;
  department: string;
  job: string;
};

// Актёры сериала
export type TvCastDto = CreditPersonDto & {
  roles: {
    credit_id: string;
    character: string;
    episode_count: number;
  }[];
  total_episode_count: number;
  order: number;
};

// Съёмочная группа сериала
export type TvCrewDto = CreditPersonDto & {
  jobs: {
    credit_id: string;
    job: string;
    episode_count: number;
  }[];
  department: string;
  total_episode_count: number;
};

// Съёмочная группа фильма
export type MovieCreditsDto = {
  id: number;
  cast: MovieCastDto[];
  crew: MovieCrewDto[];
};

// Съёмочная группа сериала
export type TvCreditsDto = {
  id: number;
  cast: TvCastDto[];
  crew: TvCrewDto[];
};

export type ContentCreditsDto = MovieCreditsDto | TvCreditsDto;

// Видео и трейлеры
export type MovieVideoDto = {
  iso_639_1: string;
  iso_3166_1: string;
  name: string;
  key: string;
  site: string;
  size: number;
  type: string;
  official: boolean;
  published_at: string;
  id: string;
};

export type MovieVideosDto = {
  id: number;
  results: MovieVideoDto[];
};

// Рецензии
export type ContentReviewDto = {
  author: string;
  author_details: {
    name: string;
    username: string;
    avatar_path: string | null;
    rating: number | null;
  };
  content: string;
  created_at: string;
  id: string;
  updated_at: string;
  url: string;
};

export type ContentReviewsDto = ResponseWrapperDto<ContentReviewDto>;

// Рейтинги IMDb и Кинопоиска
export type MovieRatingsDto = {
  kp: number | null;
  imdb: number | null;
};

// Мультипоиск
export type MultiSearchContentDto = (MovieDto | TvDto) & {
  media_type: ContentType;
};

export type MultiSearchPersonDto = {
  id: number;
  media_type: "person";
  name: string;
  original_name: string;
  profile_path: string | null;
  known_for_department: string;
  popularity: number;
};

export type MultiSearchResultDto = MultiSearchContentDto | MultiSearchPersonDto;
export type MultiSearchDto = ResponseWrapperDto<MultiSearchResultDto>;
export type Movie = MovieDto | MultiSearchContentDto;
