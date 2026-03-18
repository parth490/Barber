// Redux/Subscriptions/Subscriptions_Reducer.js
import { createAsyncReducer } from "../../Helpers/AsyncReducerHelper";
import { PLANS } from "../../Helpers/Type";

// Get plans list reducer
export const GetPlansListReducer = createAsyncReducer(PLANS.GET_LIST);

// Get plan details reducer
export const GetPlanDetailsReducer = createAsyncReducer(PLANS.GET_DETAILS);

// Compare plans reducer
export const ComparePlansReducer = createAsyncReducer(PLANS.COMPARE);

// Get current subscription and upgrades reducer
export const GetCurrentAndUpgradesReducer = createAsyncReducer(PLANS.CURRENT_AND_UPGRADES);

// Initiate subscription reducer
export const InitiateSubscriptionReducer = createAsyncReducer(PLANS.INITIATE_SUBSCRIPTION);