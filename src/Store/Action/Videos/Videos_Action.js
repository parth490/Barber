import * as Services from "../../Services/services";
import { createAsyncAction } from "../../Helpers/AsyncActionHelper";
import { VIDEOS } from "../../Helpers/Type";

// Get all videos with pagination
export const getAllVideos = createAsyncAction(Services.getAllVideos, VIDEOS.GET_ALL_VIDEOS);

// Get popular videos
export const getPopularVideos = createAsyncAction(Services.getPopularVideos, VIDEOS.GET_POPULAR_VIDEOS);

// Get upcoming videos
export const getUpcomingVideos = createAsyncAction(Services.getUpcomingVideos, VIDEOS.GET_UPCOMING_VIDEOS);

// Get short videos/animations
export const getShortVideos = createAsyncAction(Services.getShortVideos, VIDEOS.GET_SHORT_VIDEOS);

// Get latest videos
export const getLatestVideos = createAsyncAction(Services.getLatestVideos, VIDEOS.GET_LATEST_VIDEOS);

// Get free videos
export const getFreeVideos = createAsyncAction(Services.getFreeVideos, VIDEOS.GET_FREE_VIDEOS);

// Search videos
export const searchVideos = createAsyncAction(Services.searchVideos, VIDEOS.SEARCH_VIDEOS);

// Get video details by ID
export const getVideoDetails = createAsyncAction(Services.getVideoDetails, VIDEOS.GET_VIDEO_DETAILS);

// Get video by slug
export const getVideoBySlug = createAsyncAction(Services.getVideoBySlug, VIDEOS.GET_VIDEO_BY_SLUG);