import { createAsyncReducer } from "../../Helpers/AsyncReducerHelper";
import { WATCHLIST } from "../../Helpers/Type";

export const GetWatchlistReducer = createAsyncReducer(WATCHLIST.GET_LIST);
export const AddToWatchlistReducer = createAsyncReducer(WATCHLIST.ADD);
export const RemoveFromWatchlistReducer = createAsyncReducer(WATCHLIST.REMOVE);
export const CheckInWatchlistReducer = createAsyncReducer(WATCHLIST.CHECK);