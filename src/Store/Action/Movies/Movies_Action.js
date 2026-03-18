import * as Services from "../../Services/services";
import { createAsyncAction } from "../../Helpers/AsyncActionHelper";
import { MOVIES } from "../../Helpers/Type";

// Get all movies with pagination
export const getAllMovies = createAsyncAction(Services.getAllMovies, MOVIES.GET_MOVIES);

// Get top rated movies
export const getTopMovies = createAsyncAction(Services.getTopMovies, MOVIES.GET_TOP_MOVIES);

// Get trending movies
export const getTrendingMovies = createAsyncAction(Services.getTrendingMovies, MOVIES.GET_TRENDING_MOVIES);

// Get latest movies
export const getLatestMovies = createAsyncAction(Services.getLatestMovies, MOVIES.GET_LATEST_MOVIES);

// Get popular movies
export const getPopularMovies = createAsyncAction(Services.getPopularMovies, MOVIES.GET_POPULAR_MOVIES);

// Get movie details
export const getMovieDetails = createAsyncAction(Services.getMovieDetails, MOVIES.GET_MOVIE_DETAILS);

// Search movies
export const searchMovies = createAsyncAction(Services.searchMovies, MOVIES.SEARCH_MOVIES);