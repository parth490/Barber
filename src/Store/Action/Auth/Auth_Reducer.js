import { createAsyncReducer } from "../../Helpers/AsyncReducerHelper";
import { AUTH } from "../../Helpers/Type";

export const GetProfileReducer = createAsyncReducer(AUTH.GET_PROFILE);
export const UpdateProfileReducer = createAsyncReducer(AUTH.UPDATE_PROFILE);