import * as Services from "../../Services/services";
import { createAsyncAction } from "../../Helpers/AsyncActionHelper";
import { GENRES } from "../../Helpers/Type";

// Get all genres
export const getAllGenres = createAsyncAction(
    Services.getAllGenres, 
    GENRES.GET_ALL_GENRES
);

// Get genres with movie/series counts
export const getGenresWithCount = createAsyncAction(
    Services.getGenresWithCount, 
    GENRES.GET_GENRES_WITH_COUNT
);

// Get popular genres
export const getPopularGenres = createAsyncAction(
    Services.getPopularGenres, 
    GENRES.GET_POPULAR_GENRES
);

// Search genres
export const searchGenres = createAsyncAction(
    Services.searchGenres, 
    GENRES.SEARCH_GENRES
);

// Get genre by ID
export const getGenreById = createAsyncAction(
    Services.getGenreById, 
    GENRES.GET_GENRE_BY_ID
);

// Get genre by slug
export const getGenreBySlug = createAsyncAction(
    Services.getGenreBySlug, 
    GENRES.GET_GENRE_BY_SLUG
);

// Get movies by genre ID
export const getMoviesByGenre = createAsyncAction(
    (params) => Services.getMoviesByGenre(params.id, params),
    GENRES.GET_MOVIES_BY_GENRE
);

// Get series by genre ID
export const getSeriesByGenreId = createAsyncAction(
    (params) => Services.getSeriesByGenreId(params.id, params),
    GENRES.GET_SERIES_BY_GENRE
);

// Get all content by genre ID
export const getContentByGenre = createAsyncAction(
    (params) => Services.getContentByGenre(params.id, params),
    GENRES.GET_CONTENT_BY_GENRE
);