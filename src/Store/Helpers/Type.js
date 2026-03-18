// src/Store/Helpers/Type.js

// Helper function to create action types
const createActionTypes = (base) => ({
    LOADING: `${base}_LOADING`,
    SUCCESS: `${base}_SUCCESS`,
    ERROR: `${base}_ERROR`,
    RESET: `${base}_RESET`,
});

// Helper function to create feature actions
const createFeatureActions = (feature, actions) =>
    actions.reduce((acc, action) => {
        acc[action] = createActionTypes(`${action}_${feature}`);
        return acc;
    }, {});

// ==================== AUTH ====================
export const AUTH = createFeatureActions("AUTH", [
    "GET_PROFILE",
    "UPDATE_PROFILE"
]);

// ==================== BANNER ====================
export const BANNER = createFeatureActions("BANNER", [
    "GET_HOME_BANNERS",
    "GET_MOVIES_BANNERS",
    "GET_SERIES_BANNERS",
    "GET_VIDEOS_BANNERS",
    "GET_LIVE_TV_BANNERS",
]);

// ==================== MOVIES ====================
export const MOVIES = createFeatureActions("MOVIES", [
    "GET_MOVIES",
    "GET_TOP_MOVIES",
    "GET_TRENDING_MOVIES",
    "GET_LATEST_MOVIES",
    "GET_POPULAR_MOVIES",
    "GET_MOVIE_DETAILS",
    "SEARCH_MOVIES",
]);

// ==================== SERIES ====================
export const SERIES = createFeatureActions("SERIES", [
    "GET_ALL_SERIES",
    "GET_TOP_SERIES",
    "GET_POPULAR_SHOWS",
    "GET_TRENDING_SERIES",
    "GET_LATEST_SERIES",
    "GET_RECOMMENDED_SERIES",
    "GET_POPULAR_IN_REGION",
    "GET_FREE_SERIES",
    "GET_SERIES_BY_GENRE",
    "GET_SERIES_DETAILS",
    "GET_SEASON_DETAILS",
    "GET_EPISODE_DETAILS",
    "SEARCH_SERIES",
]);

// ==================== VIDEOS ====================
export const VIDEOS = createFeatureActions("VIDEOS", [
    "GET_ALL_VIDEOS",
    "GET_POPULAR_VIDEOS",
    "GET_UPCOMING_VIDEOS",
    "GET_SHORT_VIDEOS",
    "GET_LATEST_VIDEOS",
    "GET_FREE_VIDEOS",
    "SEARCH_VIDEOS",
    "GET_VIDEO_DETAILS",
    "GET_VIDEO_BY_SLUG",
]);

// ==================== GENRES ====================
export const GENRES = createFeatureActions("GENRES", [
    "GET_ALL_GENRES",
    "GET_GENRES_WITH_COUNT",
    "GET_POPULAR_GENRES",
    "SEARCH_GENRES",
    "GET_GENRE_BY_ID",
    "GET_GENRE_BY_SLUG",
    "GET_MOVIES_BY_GENRE",
    "GET_SERIES_BY_GENRE",
    "GET_CONTENT_BY_GENRE",
]);

// ==================== FAQ ====================
export const FAQ = createFeatureActions("FAQ", [
    "GET_ALL_FAQS",
    "SUBMIT_QUESTION",
]);

// ==================== USER CONTACT ====================
export const USER_CONTACT = createFeatureActions("USER_CONTACT", [
    "SUBMIT"
]);

// ==================== PLAYLIST ====================
export const PLAYLIST = createFeatureActions("PLAYLIST", [
    "GET_LIST",
    "GET_ONE",
    "GET_PLAYER",
    "CREATE",
    "UPDATE",
    "DELETE",
    "ADD_ITEM",
    "REMOVE_ITEM",
    "CHECK",
    "BULK_UPDATE",
    "REORDER",
    "GET_DROPDOWN",
]);

// ==================== PLANS/SUBSCRIPTION ====================
export const PLANS = createFeatureActions("PLANS", [
    "GET_LIST",
    "GET_DETAILS",
    "COMPARE",
    "CURRENT_AND_UPGRADES",
    "INITIATE_SUBSCRIPTION",
]);

// ==================== WATCHLIST ====================
export const WATCHLIST = createFeatureActions("WATCHLIST", [
    "GET_LIST",
    "ADD",
    "REMOVE",
    "CHECK",
]);

// ================= REVIEWS ===========================
export const REVIEWS = createFeatureActions("REVIEWS", [
    "GET_REVIEWS",
    "GET_CONTENT_WITH_REVIEWS",
    "CHECK_CAN_REVIEW",
    "SUBMIT",
    "GET_MY_REVIEWS",
    "UPDATE",
    "DELETE",
]);