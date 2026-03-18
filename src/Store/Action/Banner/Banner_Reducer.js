import { createAsyncReducer } from "../../Helpers/AsyncReducerHelper";
import { BANNER } from "../../Helpers/Type";

export const GetHomeBannersReducer = createAsyncReducer(BANNER.GET_HOME_BANNERS);
export const GetMoviesBannersReducer = createAsyncReducer(BANNER.GET_MOVIES_BANNERS);
export const GetSeriesBannersReducer = createAsyncReducer(BANNER.GET_SERIES_BANNERS);
export const GetVideosBannersReducer = createAsyncReducer(BANNER.GET_VIDEOS_BANNERS);
export const GetLiveTvBannersReducer = createAsyncReducer(BANNER.GET_LIVE_TV_BANNERS); // NEW