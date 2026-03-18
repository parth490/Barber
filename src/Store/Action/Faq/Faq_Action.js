import * as Services from "../../Services/services";
import { createAsyncAction } from "../../Helpers/AsyncActionHelper";
import { FAQ } from "../../Helpers/Type";

// Get all FAQs
export const getAllFaqs = createAsyncAction(Services.getAllFaqs, FAQ.GET_ALL_FAQS);

// Submit question
export const submitQuestion = createAsyncAction(Services.submitQuestion, FAQ.SUBMIT_QUESTION);