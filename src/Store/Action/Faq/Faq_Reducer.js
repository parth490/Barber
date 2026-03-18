import { createAsyncReducer } from "../../Helpers/AsyncReducerHelper";
import { FAQ } from "../../Helpers/Type";

export const GetAllFaqsReducer = createAsyncReducer(FAQ.GET_ALL_FAQS);
export const SubmitQuestionReducer = createAsyncReducer(FAQ.SUBMIT_QUESTION);