import * as Services from "../../Services/services";
import { createAsyncAction } from "../../Helpers/AsyncActionHelper";
import { AUTH } from "../../Helpers/Type";

export const getProfile = createAsyncAction(Services.getProfile, AUTH.GET_PROFILE);
export const updateProfile = createAsyncAction(Services.updateProfile, AUTH.UPDATE_PROFILE);