// src/Store/Action/TvChannel/TvChannel_Action.js

import * as Services from "../../Services/services";
import { createAsyncAction } from "../../Helpers/AsyncActionHelper";
import { TV_CHANNEL } from "../../Helpers/Type";

// Get Live TV Home Page (all channels + categories with channels)
export const getTvChannelHomePage = createAsyncAction(
    (data) => Services.getTvChannelHomePage(data),
    TV_CHANNEL.GET_HOME_PAGE
);

// Get all categories
export const getTvChannelCategories = createAsyncAction(
    (data) => Services.getTvChannelCategories(data),
    TV_CHANNEL.GET_CATEGORY_LIST
);

// Get single category by ID
export const getTvChannelCategoryById = createAsyncAction(
    (data) => Services.getTvChannelCategoryById(data),
    TV_CHANNEL.GET_CATEGORY_BY_ID
);

// Get all channels with filters
export const getTvChannelList = createAsyncAction(
    (data) => Services.getTvChannelList(data),
    TV_CHANNEL.GET_CHANNEL_LIST
);

// Get channels by category ID (for View All page)
export const getTvChannelsByCategory = createAsyncAction(
    (data) => Services.getTvChannelsByCategory(data),
    TV_CHANNEL.GET_CHANNELS_BY_CATEGORY
);

// Get single channel by ID
export const getTvChannelById = createAsyncAction(
    (data) => Services.getTvChannelById(data),
    TV_CHANNEL.GET_CHANNEL_BY_ID
);

// Get stream URL
export const getTvChannelStreamUrl = createAsyncAction(
    (data) => Services.getTvChannelStreamUrl(data),
    TV_CHANNEL.GET_STREAM_URL
);

// Search channels
export const searchTvChannels = createAsyncAction(
    (data) => Services.searchTvChannels(data),
    TV_CHANNEL.SEARCH_CHANNELS
);

// Get related channels
export const getTvRelatedChannels = createAsyncAction(
    (data) => Services.getTvRelatedChannels(data),
    TV_CHANNEL.GET_RELATED_CHANNELS
);