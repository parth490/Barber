// Store/Action/Series/Series_Reducer.js
import { createAsyncReducer } from "../../Helpers/AsyncReducerHelper";
import { SERIES } from "../../Helpers/Type";

// All Series Reducers
export const GetAllSeriesReducer = createAsyncReducer(SERIES.GET_ALL_SERIES);
export const GetTopSeriesReducer = createAsyncReducer(SERIES.GET_TOP_SERIES);
export const GetPopularShowsReducer = createAsyncReducer(SERIES.GET_POPULAR_SHOWS);
export const GetTrendingSeriesReducer = createAsyncReducer(SERIES.GET_TRENDING_SERIES);
export const GetLatestSeriesReducer = createAsyncReducer(SERIES.GET_LATEST_SERIES);
export const GetRecommendedSeriesReducer = createAsyncReducer(SERIES.GET_RECOMMENDED_SERIES);
export const GetPopularInRegionReducer = createAsyncReducer(SERIES.GET_POPULAR_IN_REGION);
export const GetFreeSeriesReducer = createAsyncReducer(SERIES.GET_FREE_SERIES);
export const GetSeriesByGenreReducer = createAsyncReducer(SERIES.GET_SERIES_BY_GENRE);
export const GetSeriesDetailsReducer = createAsyncReducer(SERIES.GET_SERIES_DETAILS);
export const GetSeasonDetailsReducer = createAsyncReducer(SERIES.GET_SEASON_DETAILS);
export const GetEpisodeDetailsReducer = createAsyncReducer(SERIES.GET_EPISODE_DETAILS);
export const SearchSeriesReducer = createAsyncReducer(SERIES.SEARCH_SERIES);