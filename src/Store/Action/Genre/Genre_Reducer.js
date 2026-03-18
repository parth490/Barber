import { createAsyncReducer } from "../../Helpers/AsyncReducerHelper";
import { GENRES } from "../../Helpers/Type";

// Get all genres
export const GetAllGenresReducer = createAsyncReducer(GENRES.GET_ALL_GENRES);

// Get genres with movie/series counts
export const GetGenresWithCountReducer = createAsyncReducer(GENRES.GET_GENRES_WITH_COUNT);

// Get popular genres
export const GetPopularGenresReducer = createAsyncReducer(GENRES.GET_POPULAR_GENRES);

// Search genres
export const SearchGenresReducer = createAsyncReducer(GENRES.SEARCH_GENRES);

// Get genre by ID
export const GetGenreByIdReducer = createAsyncReducer(GENRES.GET_GENRE_BY_ID);

// Get genre by slug
export const GetGenreBySlugReducer = createAsyncReducer(GENRES.GET_GENRE_BY_SLUG);

// Get movies by genre
export const GetMoviesByGenreReducer = createAsyncReducer(GENRES.GET_MOVIES_BY_GENRE);

// Get series by genre
export const GetSeriesByGenreIdReducer = createAsyncReducer(GENRES.GET_SERIES_BY_GENRE);

// Get content by genre
export const GetContentByGenreReducer = createAsyncReducer(GENRES.GET_CONTENT_BY_GENRE);