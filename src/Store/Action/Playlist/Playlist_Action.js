// src/Store/Action/Playlist/Playlist_Action.js

import { createAsyncAction } from "../../Helpers/AsyncActionHelper";
import { PLAYLIST } from "../../Helpers/Type";
import {
  getPlaylistsList, getPlaylistOne, createPlaylist, updatePlaylist, deletePlaylist, addToPlaylist, removeFromPlaylist, checkInPlaylist, bulkUpdatePlaylists, reorderPlaylistItems
} from "../../Services/services";

export const getList = createAsyncAction(getPlaylistsList, PLAYLIST.GET_LIST);
export const getOne = createAsyncAction(getPlaylistOne, PLAYLIST.GET_ONE);
export const create = createAsyncAction(createPlaylist, PLAYLIST.CREATE);
export const update = createAsyncAction(updatePlaylist, PLAYLIST.UPDATE);
export const remove = createAsyncAction(deletePlaylist, PLAYLIST.DELETE);
export const addItem = createAsyncAction(addToPlaylist, PLAYLIST.ADD_ITEM);
export const removeItem = createAsyncAction(removeFromPlaylist, PLAYLIST.REMOVE_ITEM);
export const check = createAsyncAction(checkInPlaylist, PLAYLIST.CHECK);
export const bulkUpdate = createAsyncAction(bulkUpdatePlaylists, PLAYLIST.BULK_UPDATE);
export const reorder = createAsyncAction(reorderPlaylistItems, PLAYLIST.REORDER);