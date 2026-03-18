import * as Services from "../../Services/services";
import { createAsyncAction } from "../../Helpers/AsyncActionHelper";
import { WATCHLIST } from "../../Helpers/Type";

// Get user watchlist
export const getWatchlist = createAsyncAction(Services.getWatchlist, WATCHLIST.GET_LIST);

// Add to watchlist
export const addToWatchlist = createAsyncAction(Services.addToWatchlist, WATCHLIST.ADD);

// Remove from watchlist
export const removeFromWatchlist = createAsyncAction(Services.removeFromWatchlist, WATCHLIST.REMOVE);

// Check if item is in watchlist
export const checkInWatchlist = createAsyncAction(Services.checkInWatchlist, WATCHLIST.CHECK);