// Store/Action/Reviews/Reviews_Action.js

import * as Services from "../../Services/services";
import { createAsyncAction } from "../../Helpers/AsyncActionHelper";
import { REVIEWS } from "../../Helpers/Type";

// Get reviews for content
export const getReviews = createAsyncAction((params) => Services.getReviews(params), REVIEWS.GET_REVIEWS);

// Get content with reviews
export const getContentWithReviews = createAsyncAction((params) => Services.getContentWithReviews(params), REVIEWS.GET_CONTENT_WITH_REVIEWS);

// Check if user can review
export const checkCanReview = createAsyncAction((params) => Services.checkCanReview(params), REVIEWS.CHECK_CAN_REVIEW);

// Submit new review
export const submitReview = createAsyncAction((data) => Services.submitReview(data), REVIEWS.SUBMIT);

// Get user's reviews
export const getMyReviews = createAsyncAction((params) => Services.getMyReviews(params), REVIEWS.GET_MY_REVIEWS);

// Update review
export const updateReview = createAsyncAction(({ id, data }) => Services.updateReview(id, data), REVIEWS.UPDATE);

// Delete review
export const deleteReview = createAsyncAction((id) => Services.deleteReview(id), REVIEWS.DELETE);