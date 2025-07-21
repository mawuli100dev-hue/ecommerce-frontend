import { SubscriptionService } from '../services/subscription.service';
import {
  fetchSubscriptionsRequest,
  fetchSubscriptionsSuccess,
  fetchSubscriptionsFailure,
  addSubscription,
  updateSubscription,
  deleteSubscription,
} from '../reducers/subscription.reducer';

export const createSubscriptionAction = (subscriptionData: any) => async (dispatch: any) => {
  dispatch(fetchSubscriptionsRequest());
  try {
    const newSubscription = await SubscriptionService.createSubscription(subscriptionData);
    dispatch(addSubscription(newSubscription));
  } catch (error: any) {
    dispatch(fetchSubscriptionsFailure(error.message));
  }
};

export const removeSubscriptionAction = (subscriptionId: number) => async (dispatch: any) => {
  dispatch(fetchSubscriptionsRequest());
  try {
    await SubscriptionService.deleteSubscription(subscriptionId);
    dispatch(deleteSubscription(subscriptionId));
  } catch (error: any) {
    dispatch(fetchSubscriptionsFailure(error.message));
  }
};

export const updateSubscriptionAction = (subscriptionId: number, updateData: any) => async (dispatch: any) => {
  dispatch(fetchSubscriptionsRequest());
  try {
    const updatedSubscription = await SubscriptionService.updateSubscription(subscriptionId, updateData);
    dispatch(updateSubscription(updatedSubscription));
  } catch (error: any) {
    dispatch(fetchSubscriptionsFailure(error.message));
  }
};
