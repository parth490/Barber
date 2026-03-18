import * as Services from "../../Services/services";
import { createAsyncAction } from "../../Helpers/AsyncActionHelper";
import { BANNER } from "../../Helpers/Type";

export const getHomeBanners = createAsyncAction(Services.bannerHome, BANNER.GET_HOME_BANNERS);
export const getMoviesBanners = createAsyncAction(Services.bannerMovie, BANNER.GET_MOVIES_BANNERS);
export const getSeriesBanners = createAsyncAction(Services.bannerSeries, BANNER.GET_SERIES_BANNERS);
export const getVideosBanners = createAsyncAction(Services.bannerVideos, BANNER.GET_VIDEOS_BANNERS);
export const getLiveTvBanners = createAsyncAction(Services.bannerLiveTv, BANNER.GET_LIVE_TV_BANNERS); 