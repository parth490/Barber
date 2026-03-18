// Redux/Subscriptions/Subscriptions_Action.js
import * as Services from "../../Services/services";
import { createAsyncAction } from "../../Helpers/AsyncActionHelper";
import { PLANS } from "../../Helpers/Type";

export const getPlansList = createAsyncAction(  Services.getPlanList,  PLANS.GET_LIST);
export const getPlanDetails = createAsyncAction(  Services.getPlanDetails,  PLANS.GET_DETAILS);
export const comparePlans = createAsyncAction(  Services.comparePlans,  PLANS.COMPARE);
export const getCurrentAndUpgrades = createAsyncAction(  Services.getCurrentAndUpgrades,  PLANS.CURRENT_AND_UPGRADES);
export const initiateSubscription = createAsyncAction(  Services.initiateSubscription,  PLANS.INITIATE_SUBSCRIPTION);