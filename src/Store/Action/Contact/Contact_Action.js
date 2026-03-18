// Store/Action/UserContact/UserContact_Action.js

import { createAsyncAction } from "../../Helpers/AsyncActionHelper";
import * as services from "../../Services/services";
import { USER_CONTACT } from "../../Helpers/Type";

export const submitContact = createAsyncAction(services.submitContact, USER_CONTACT.SUBMIT);