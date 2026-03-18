import axios from "axios";

export const API_BASE_URL = process.env.REACT_APP_API_URL || "http://localhost:5050";

/**
 * Axios Instance
 */
const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
});

/**
 * Request Interceptor
 */
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    if (config.data && !(config.data instanceof FormData)) {
      config.headers["Content-Type"] = "application/json";
    }

    return config;
  },
  (error) => Promise.reject(error)
);

/**
 * Response Interceptor (ONLY PLACE FOR 401)
 */
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error?.response?.status === 401) {
      localStorage.clear();
      window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);

// ==================== AUTH ====================
export const login = (data) => api.post("/user/v1/auth/login", data);
export const register = (data) => api.post("/user/v1/auth/register", data);
export const verifyOtp = (data) => api.post("/user/v1/auth/verify-otp", data);
export const resendOtp = (data) => api.post("/user/v1/auth/resend-otp", data);
export const getProfile = () => api.get("/user/v1/auth/get-profile");
export const updateProfile = (data) => api.post("/user/v1/auth/update-profile", data);

// ==================== BANNERS ====================
export const bannerHome = (data) => api.get("/user/v1/banners/home", data);
export const bannerMovie = (data) => api.get("/user/v1/banners/movie", data);
export const bannerSeries = (data) => api.get("/user/v1/banners/series", data);
export const bannerVideos = (data) => api.get("/user/v1/banners/videos", data);
export const bannerLiveTv = (data) => api.get("/user/v1/banners/live-tv", data);

// ==================== MOVIES ====================
export const getAllMovies = (data) => api.get("/user/v1/movies", { params: data });
export const getTopMovies = (data) => api.get("/user/v1/movies/top-movies", { params: data });
export const getTrendingMovies = (data) => api.get("/user/v1/movies/trending", { params: data });
export const getLatestMovies = (data) => api.get("/user/v1/movies/latest", { params: data });
export const getPopularMovies = (data) => api.get("/user/v1/movies/popular", { params: data });
export const getMovieDetails = (id) => api.get(`/user/v1/movies/${id}`);
export const searchMovies = (data) => api.get("/user/v1/movies/search", { params: data });

// ==================== SERIES APIs ====================
// ✅ CORRECTED: Matching backend controller endpoints

// Get all series with pagination
// GET /user/v1/series?page=1&limit=20
export const getAllSeries = (data) => api.get("/user/v1/series", { params: data });

// Get top series (highest rated)
// GET /user/v1/series/top?limit=10
export const getTopSeries = (data) => api.get("/user/v1/series/top", { params: data });

// Get popular shows
// GET /user/v1/series/popular?limit=10
export const getPopularShows = (data) => api.get("/user/v1/series/popular", { params: data });

// Get trending series
// GET /user/v1/series/trending?limit=10&months=6
export const getTrendingSeries = (data) => api.get("/user/v1/series/trending", { params: data });

// Get latest series
// GET /user/v1/series/latest?limit=10
export const getLatestSeries = (data) => api.get("/user/v1/series/latest", { params: data });

// Get recommended series
// GET /user/v1/series/recommended?limit=10
export const getRecommendedSeries = (data) => api.get("/user/v1/series/recommended", { params: data });

// Get popular in region
// GET /user/v1/series/regional?language=English&limit=10
export const getPopularInRegion = (data) => api.get("/user/v1/series/regional", { params: data });

// Get free series
// GET /user/v1/series/free?limit=10
export const getFreeSeries = (data) => api.get("/user/v1/series/free", { params: data });

// Get series by genre
// GET /user/v1/series/by-genre?genre_id=1&limit=10
export const getSeriesByGenre = (data) => api.get("/user/v1/series/by-genre", { params: data });

// Search series
// GET /user/v1/series/search?query=breaking&limit=20
export const searchSeries = (data) => api.get("/user/v1/series/search", { params: data });

// Get series details by ID
// GET /user/v1/series/:id
export const getSeriesDetails = (id) => api.get(`/user/v1/series/${id}`);

// Get season details
// GET /user/v1/series/:series_id/seasons/:season_id
export const getSeasonDetails = (seriesId, seasonId) => api.get(`/user/v1/series/${seriesId}/seasons/${seasonId}`);

// Get episode details
// GET /user/v1/series/episodes/:episode_id
export const getEpisodeDetails = (episodeId) => api.get(`/user/v1/series/episodes/${episodeId}`);

// ==================== VIDEOS APIs ====================
export const getAllVideos = (data) => api.get("/user/v1/videos", { params: data });
export const getPopularVideos = (data) => api.get("/user/v1/videos/popular", { params: data });
export const getUpcomingVideos = (data) => api.get("/user/v1/videos/upcoming", { params: data });
export const getShortVideos = (data) => api.get("/user/v1/videos/short", { params: data });
export const getLatestVideos = (data) => api.get("/user/v1/videos/latest", { params: data });
export const getFreeVideos = (data) => api.get("/user/v1/videos/free", { params: data });
export const searchVideos = (data) => api.get("/user/v1/videos/search", { params: data });
export const getVideoDetails = (id) => api.get(`/user/v1/videos/${id}`);
export const getVideoBySlug = (slug) => api.get(`/user/v1/videos/slug/${slug}`);

// ==================== GENRES APIs ====================
export const getAllGenres = (data) => api.get("/user/v1/genres", { params: data });
export const getGenresWithCount = (data) => api.get("/user/v1/genres/with-count", { params: data });
export const getPopularGenres = (data) => api.get("/user/v1/genres/popular", { params: data });
export const searchGenres = (data) => api.get("/user/v1/genres/search", { params: data });
export const getGenreById = (id) => api.get(`/user/v1/genres/${id}`);
export const getGenreBySlug = (slug) => api.get(`/user/v1/genres/slug/${slug}`);
export const getMoviesByGenre = (id, data) => api.get(`/user/v1/genres/${id}/movies`, { params: data });
export const getSeriesByGenreId = (id, data) => api.get(`/user/v1/genres/${id}/series`, { params: data });
export const getContentByGenre = (id, data) => api.get(`/user/v1/genres/${id}/content`, { params: data });

// ==================== FAQ APIs ====================
export const getAllFaqs = (data) => api.get("/user/v1/faqs", { params: data });
export const submitQuestion = (data) => api.post("/user/v1/faqs/submit-question", data);

// ========================== User Contact APIs =================================
export const submitContact = (data) => api.post("/user/v1/contact/submit", data);

// ==================== PLAYLIST ====================
export const getPlaylistsList = (data) => api.post("/user/v1/playlist/get-list", data);
export const getPlaylistOne = (data) => api.post("/user/v1/playlist/get-one", data);
export const getPlaylistPlayer = (data) => api.post("/user/v1/playlist/get-player", data);
export const createPlaylist = (data) => api.post("/user/v1/playlist/create", data);
export const updatePlaylist = (data) => api.post("/user/v1/playlist/update", data);
export const deletePlaylist = (data) => api.post("/user/v1/playlist/delete", data);
export const addToPlaylist = (data) => api.post("/user/v1/playlist/add-item", data);
export const removeFromPlaylist = (data) => api.post("/user/v1/playlist/remove-item", data);
export const checkInPlaylist = (data) => api.post("/user/v1/playlist/check", data);
export const bulkUpdatePlaylists = (data) => api.post("/user/v1/playlist/bulk-update", data);
export const reorderPlaylistItems = (data) => api.post("/user/v1/playlist/reorder", data);
export const getPlaylistsDropdown = (data) => api.post("/user/v1/playlist/dropdown", data);

// ============================= Plans/Subscription APIs =================================
export const getPlanList = (data) => api.post("/user/v1/plans/get-list", data);
export const getPlanDetails = (data) => api.post("/user/v1/plans/get-details", data);
export const comparePlans = (data) => api.post("/user/v1/plans/compare", data);
export const getCurrentAndUpgrades = (data) => api.post("/user/v1/plans/current-and-upgrades", data);
export const initiateSubscription = (data) => api.post("/user/v1/plans/initiate-subscription", data);

// ==================== WATCHLIST ====================
export const getWatchlist = (data) => api.post("/user/v1/watchlist/get-list", data);
export const addToWatchlist = (data) => api.post("/user/v1/watchlist/add", data);
export const removeFromWatchlist = (data) => api.post("/user/v1/watchlist/remove", data);
export const checkInWatchlist = (data) => api.post("/user/v1/watchlist/check", data);

// ==================== REVIEWS APIs ====================
export const getReviews = (params) => api.get("/user/v1/content-reviews", { params });
export const getContentWithReviews = (params) => api.get("/user/v1/content-reviews/with-content", { params });
export const checkCanReview = (params) => api.get("/user/v1/content-reviews/can-review", { params });
export const submitReview = (data) => api.post("/user/v1/content-reviews/submit", data);
export const getMyReviews = (params) => api.get("/user/v1/content-reviews/my-reviews", { params });
export const updateReview = (id, data) => api.put(`/user/v1/content-reviews/${id}`, data);
export const deleteReview = (id) => api.delete(`/user/v1/content-reviews/${id}`);

export default api;