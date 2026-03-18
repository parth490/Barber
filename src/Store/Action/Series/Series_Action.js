// Store/Action/Series/Series_Action.js
import * as Services from "../../Services/services";
import { createAsyncAction } from "../../Helpers/AsyncActionHelper";
import { SERIES } from "../../Helpers/Type";

// Get all series with pagination
// Usage: dispatch(getAllSeries({ page: 1, limit: 20 }))
export const getAllSeries = createAsyncAction(Services.getAllSeries, SERIES.GET_ALL_SERIES);

// Get top series (highest rated)
// Usage: dispatch(getTopSeries({ limit: 10 }))
export const getTopSeries = createAsyncAction(Services.getTopSeries, SERIES.GET_TOP_SERIES);

// Get popular shows
// Usage: dispatch(getPopularShows({ limit: 10 }))
export const getPopularShows = createAsyncAction(Services.getPopularShows, SERIES.GET_POPULAR_SHOWS);

// Get trending series
// Usage: dispatch(getTrendingSeries({ limit: 10, months: 6 }))
export const getTrendingSeries = createAsyncAction(Services.getTrendingSeries, SERIES.GET_TRENDING_SERIES);

// Get latest series
// Usage: dispatch(getLatestSeries({ limit: 10 }))
export const getLatestSeries = createAsyncAction(Services.getLatestSeries, SERIES.GET_LATEST_SERIES);

// Get recommended series
// Usage: dispatch(getRecommendedSeries({ limit: 10 }))
export const getRecommendedSeries = createAsyncAction(Services.getRecommendedSeries, SERIES.GET_RECOMMENDED_SERIES);

// Get popular in region
// Usage: dispatch(getPopularInRegion({ limit: 10, language: 'English' }))
export const getPopularInRegion = createAsyncAction(Services.getPopularInRegion, SERIES.GET_POPULAR_IN_REGION);

// Get free series
// Usage: dispatch(getFreeSeries({ limit: 10 }))
export const getFreeSeries = createAsyncAction(Services.getFreeSeries, SERIES.GET_FREE_SERIES);

// Get series by genre
// Usage: dispatch(getSeriesByGenre({ genre_id: 1, limit: 10 }))
export const getSeriesByGenre = createAsyncAction(Services.getSeriesByGenre, SERIES.GET_SERIES_BY_GENRE);

// Get series details by ID
// Usage: dispatch(getSeriesDetails(123))
export const getSeriesDetails = createAsyncAction(Services.getSeriesDetails, SERIES.GET_SERIES_DETAILS);

// Get season details
// Usage: dispatch(getSeasonDetails({ seriesId: 1, seasonId: 1 }))
export const getSeasonDetails = createAsyncAction(
  ({ seriesId, seasonId }) => Services.getSeasonDetails(seriesId, seasonId),
  SERIES.GET_SEASON_DETAILS
);

// Get episode details
// Usage: dispatch(getEpisodeDetails(456))
export const getEpisodeDetails = createAsyncAction(
  (episodeId) => Services.getEpisodeDetails(episodeId),
  SERIES.GET_EPISODE_DETAILS
);

// Search series
// Usage: dispatch(searchSeries({ query: 'breaking', limit: 20 }))
export const searchSeries = createAsyncAction(Services.searchSeries, SERIES.SEARCH_SERIES);