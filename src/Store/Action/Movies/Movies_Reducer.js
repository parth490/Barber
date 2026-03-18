import { createAsyncReducer } from "../../Helpers/AsyncReducerHelper";
import { MOVIES } from "../../Helpers/Type";

export const GetAllMoviesReducer = createAsyncReducer(MOVIES.GET_MOVIES);
export const GetTopMoviesReducer = createAsyncReducer(MOVIES.GET_TOP_MOVIES);
export const GetTrendingMoviesReducer = createAsyncReducer(MOVIES.GET_TRENDING_MOVIES);
export const GetLatestMoviesReducer = createAsyncReducer(MOVIES.GET_LATEST_MOVIES);
export const GetPopularMoviesReducer = createAsyncReducer(MOVIES.GET_POPULAR_MOVIES);
export const GetMovieDetailsReducer = createAsyncReducer(MOVIES.GET_MOVIE_DETAILS);
export const SearchMoviesReducer = createAsyncReducer(MOVIES.SEARCH_MOVIES);