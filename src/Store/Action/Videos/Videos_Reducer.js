import { createAsyncReducer } from "../../Helpers/AsyncReducerHelper";
import { VIDEOS } from "../../Helpers/Type";

// Get all videos with pagination
export const GetAllVideosReducer = createAsyncReducer(VIDEOS.GET_ALL_VIDEOS);

// Get popular videos
export const GetPopularVideosReducer = createAsyncReducer(VIDEOS.GET_POPULAR_VIDEOS);

// Get upcoming videos
export const GetUpcomingVideosReducer = createAsyncReducer(VIDEOS.GET_UPCOMING_VIDEOS);

// Get short videos/animations
export const GetShortVideosReducer = createAsyncReducer(VIDEOS.GET_SHORT_VIDEOS);

// Get latest videos
export const GetLatestVideosReducer = createAsyncReducer(VIDEOS.GET_LATEST_VIDEOS);

// Get free videos
export const GetFreeVideosReducer = createAsyncReducer(VIDEOS.GET_FREE_VIDEOS);

// Search videos
export const SearchVideosReducer = createAsyncReducer(VIDEOS.SEARCH_VIDEOS);

// Get video details
export const GetVideoDetailsReducer = createAsyncReducer(VIDEOS.GET_VIDEO_DETAILS);

// Get video by slug
export const GetVideoBySlugReducer = createAsyncReducer(VIDEOS.GET_VIDEO_BY_SLUG);