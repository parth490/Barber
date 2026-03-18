// src/Store/Reducer/TvChannel/TvChannel_Reducer.js

import { createAsyncReducer } from "../../Helpers/AsyncReducerHelper";
import { TV_CHANNEL } from "../../Helpers/Type";

// Get Live TV Home Page
export const GetTvChannelHomePageReducer = createAsyncReducer(TV_CHANNEL.GET_HOME_PAGE);

// Get all categories
export const GetTvChannelCategoriesReducer = createAsyncReducer(TV_CHANNEL.GET_CATEGORY_LIST);

// Get single category by ID
export const GetTvChannelCategoryByIdReducer = createAsyncReducer(TV_CHANNEL.GET_CATEGORY_BY_ID);

// Get all channels with filters
export const GetTvChannelListReducer = createAsyncReducer(TV_CHANNEL.GET_CHANNEL_LIST);

// Get channels by category
export const GetTvChannelsByCategoryReducer = createAsyncReducer(TV_CHANNEL.GET_CHANNELS_BY_CATEGORY);

// Get single channel by ID
export const GetTvChannelByIdReducer = createAsyncReducer(TV_CHANNEL.GET_CHANNEL_BY_ID);

// Get stream URL
export const GetTvChannelStreamUrlReducer = createAsyncReducer(TV_CHANNEL.GET_STREAM_URL);

// Search channels
export const SearchTvChannelsReducer = createAsyncReducer(TV_CHANNEL.SEARCH_CHANNELS);

// Get related channels
export const GetTvRelatedChannelsReducer = createAsyncReducer(TV_CHANNEL.GET_RELATED_CHANNELS);