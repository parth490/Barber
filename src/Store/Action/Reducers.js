// Redux/rootReducer.js - Updated with Genres reducers
import { combineReducers } from "redux";
import { GetProfileReducer, UpdateProfileReducer } from "./Auth/Auth_Reducer";
import { GetHomeBannersReducer, GetLiveTvBannersReducer, GetMoviesBannersReducer, GetSeriesBannersReducer, GetVideosBannersReducer, } from "./Banner/Banner_Reducer";
import { GetAllMoviesReducer, GetLatestMoviesReducer, GetMovieDetailsReducer, GetPopularMoviesReducer, GetTopMoviesReducer, GetTrendingMoviesReducer, SearchMoviesReducer } from "./Movies/Movies_Reducer";
import { GetAllSeriesReducer, GetEpisodeDetailsReducer, GetFreeSeriesReducer, GetLatestSeriesReducer, GetPopularInRegionReducer, GetPopularShowsReducer, GetRecommendedSeriesReducer, GetSeasonDetailsReducer, GetSeriesByGenreReducer, GetSeriesDetailsReducer, GetTopSeriesReducer, GetTrendingSeriesReducer, SearchSeriesReducer } from "./Series/Series_Reducer";
import { GetAllVideosReducer, GetPopularVideosReducer, GetUpcomingVideosReducer, GetShortVideosReducer, GetLatestVideosReducer, GetFreeVideosReducer, SearchVideosReducer, GetVideoDetailsReducer, GetVideoBySlugReducer } from "./Videos/Videos_Reducer";
import { GetAllFaqsReducer, SubmitQuestionReducer } from "./Faq/Faq_Reducer";
import { SubmitReducer } from "./Contact/Contact_Reducer";
// Plans Reducers
import { GetPlansListReducer, GetPlanDetailsReducer, ComparePlansReducer, GetCurrentAndUpgradesReducer, InitiateSubscriptionReducer } from "./Subscriptions/Subscriptions_Reducer";
import { AddItemReducer, BulkUpdateReducer, CheckReducer, CreateReducer, DeleteReducer, GetListReducer, GetOneReducer, RemoveItemReducer, ReorderReducer, UpdateReducer } from "./Playlist/Playlist_Reducer";
import { AddToWatchlistReducer, CheckInWatchlistReducer, GetWatchlistReducer, RemoveFromWatchlistReducer } from "./WatchList/WatchList_Reducer";

// Genres Reducers
import {
  GetAllGenresReducer, GetGenresWithCountReducer, GetPopularGenresReducer, SearchGenresReducer, GetGenreByIdReducer, GetGenreBySlugReducer, GetMoviesByGenreReducer, GetSeriesByGenreIdReducer,
  GetContentByGenreReducer
} from "./Genre/Genre_Reducer";

import { getReviewsReducer, deleteReviewReducer, updateReviewReducer, myReviewsReducer, submitReviewReducer, checkCanReviewReducer, contentWithReviewsReducer } from "./Reviews/Reviews_Reducer"

export default combineReducers({
  profile: GetProfileReducer,
  updateProfile: UpdateProfileReducer,

  // Banner Reducers
  homeBanners: GetHomeBannersReducer,
  moviesBanners: GetMoviesBannersReducer,
  seriesBanners: GetSeriesBannersReducer,
  videosBanners: GetVideosBannersReducer,
  liveTvBanners: GetLiveTvBannersReducer,

  // Movies Reducers
  allMovies: GetAllMoviesReducer,
  topMovies: GetTopMoviesReducer,
  trendingMovies: GetTrendingMoviesReducer,
  latestMovies: GetLatestMoviesReducer,
  popularMovies: GetPopularMoviesReducer,
  movieDetails: GetMovieDetailsReducer,
  searchMovies: SearchMoviesReducer,

  // Series Reducers
  allSeries: GetAllSeriesReducer,
  topSeries: GetTopSeriesReducer,
  popularShows: GetPopularShowsReducer,
  trendingSeries: GetTrendingSeriesReducer,
  latestSeries: GetLatestSeriesReducer,
  recommendedSeries: GetRecommendedSeriesReducer,
  popularInRegion: GetPopularInRegionReducer,
  freeSeries: GetFreeSeriesReducer,
  seriesByGenre: GetSeriesByGenreReducer,
  seriesDetails: GetSeriesDetailsReducer,
  seasonDetails: GetSeasonDetailsReducer,
  episodeDetails: GetEpisodeDetailsReducer,
  searchSeries: SearchSeriesReducer,

  // Videos
  allVideos: GetAllVideosReducer,
  popularVideos: GetPopularVideosReducer,
  upcomingVideos: GetUpcomingVideosReducer,
  shortVideos: GetShortVideosReducer,
  latestVideos: GetLatestVideosReducer,
  freeVideos: GetFreeVideosReducer,
  searchVideos: SearchVideosReducer,
  videoDetails: GetVideoDetailsReducer,
  videoBySlug: GetVideoBySlugReducer,

  // Genres Reducers
  allGenres: GetAllGenresReducer,
  genresWithCount: GetGenresWithCountReducer,
  popularGenres: GetPopularGenresReducer,
  searchGenres: SearchGenresReducer,
  genreById: GetGenreByIdReducer,
  genreBySlug: GetGenreBySlugReducer,
  moviesByGenre: GetMoviesByGenreReducer,
  seriesByGenreId: GetSeriesByGenreIdReducer,
  contentByGenre: GetContentByGenreReducer,

  // FAQ Reducers
  allFaqs: GetAllFaqsReducer,
  submitQuestion: SubmitQuestionReducer,

  // User Contact
  userContactSubmit: SubmitReducer,

  // ==================== PLAYLIST ====================
  PlaylistGetList: GetListReducer,
  PlaylistGetOne: GetOneReducer,
  PlaylistCreate: CreateReducer,
  PlaylistUpdate: UpdateReducer,
  PlaylistDelete: DeleteReducer,
  PlaylistAddItem: AddItemReducer,
  PlaylistRemoveItem: RemoveItemReducer,
  PlaylistCheck: CheckReducer,
  PlaylistBulkUpdate: BulkUpdateReducer,
  PlaylistReorder: ReorderReducer,

  // Plans/Subscription
  plansList: GetPlansListReducer,
  planDetails: GetPlanDetailsReducer,
  plansCompare: ComparePlansReducer,
  currentAndUpgrades: GetCurrentAndUpgradesReducer,
  initiateSubscription: InitiateSubscriptionReducer,

  // Watchlist
  getWatchlist: GetWatchlistReducer,
  addToWatchlist: AddToWatchlistReducer,
  removeFromWatchlist: RemoveFromWatchlistReducer,
  checkInWatchlist: CheckInWatchlistReducer,

  // Reviews
  getReviews: getReviewsReducer,
  contentWithReviews: contentWithReviewsReducer,
  checkCanReview: checkCanReviewReducer,
  submitReview: submitReviewReducer,
  myReviews: myReviewsReducer,
  updateReview: updateReviewReducer,
  deleteReview: deleteReviewReducer,
});