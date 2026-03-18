// Store/Reducer/Reviews/Reviews_Reducer.js

import { createAsyncReducer } from "../../Helpers/AsyncReducerHelper";
import { REVIEWS } from "../../Helpers/Type";

// Get reviews
export const getReviewsReducer = createAsyncReducer(REVIEWS.GET_REVIEWS);

// Get content with reviews
export const contentWithReviewsReducer = createAsyncReducer(REVIEWS.GET_CONTENT_WITH_REVIEWS);

// Check can review
export const checkCanReviewReducer = createAsyncReducer(REVIEWS.CHECK_CAN_REVIEW);

// Submit review
export const submitReviewReducer = createAsyncReducer(REVIEWS.SUBMIT);

// Get my reviews
export const myReviewsReducer = createAsyncReducer(REVIEWS.GET_MY_REVIEWS);

// Update review
export const updateReviewReducer = createAsyncReducer(REVIEWS.UPDATE);

// Delete review
export const deleteReviewReducer = createAsyncReducer(REVIEWS.DELETE);