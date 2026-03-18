// Store/Reducer/UserContact/UserContact_Reducer.js

import { createAsyncReducer } from "../../Helpers/AsyncReducerHelper";
import { USER_CONTACT } from "../../Helpers/Type";

export const SubmitReducer = createAsyncReducer(USER_CONTACT.SUBMIT);