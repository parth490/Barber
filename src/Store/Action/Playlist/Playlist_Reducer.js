// src/Store/Reducer/Playlist/Playlist_Reducer.js

import { createAsyncReducer } from "../../Helpers/AsyncReducerHelper";
import { PLAYLIST } from "../../Helpers/Type";

export const GetListReducer = createAsyncReducer(PLAYLIST.GET_LIST);
export const GetOneReducer = createAsyncReducer(PLAYLIST.GET_ONE);
export const CreateReducer = createAsyncReducer(PLAYLIST.CREATE);
export const UpdateReducer = createAsyncReducer(PLAYLIST.UPDATE);
export const DeleteReducer = createAsyncReducer(PLAYLIST.DELETE);
export const AddItemReducer = createAsyncReducer(PLAYLIST.ADD_ITEM);
export const RemoveItemReducer = createAsyncReducer(PLAYLIST.REMOVE_ITEM);
export const CheckReducer = createAsyncReducer(PLAYLIST.CHECK);
export const BulkUpdateReducer = createAsyncReducer(PLAYLIST.BULK_UPDATE);
export const ReorderReducer = createAsyncReducer(PLAYLIST.REORDER);