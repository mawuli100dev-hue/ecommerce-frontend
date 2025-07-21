import { NewsletterSubscriptionService } from '../services/newslettersubscription.service';
import {
  fetchNewsletterSubscriptionsRequest,
  fetchNewsletterSubscriptionsSuccess,
  fetchNewsletterSubscriptionsFailure,
  addNewsletterSubscription,
  deleteNewsletterSubscription,
  updateNewsletterSubscription
} from '../reducers/newslettersubscription.reducer';

export const createNewslettersubscriptionAction = (newslettersubscriptionData: any) => async (dispatch: any) => {
  dispatch(fetchNewsletterSubscriptionsRequest());
  try {
    const newNewslettersubscription = await NewsletterSubscriptionService.createNewsletterSubscription(newslettersubscriptionData);
    dispatch(addNewsletterSubscription(newNewslettersubscription));
  } catch (error: any) {
    dispatch(fetchNewsletterSubscriptionsFailure(error.message));
  }
};

export const removeNewslettersubscriptionAction = (newslettersubscriptionId: number) => async (dispatch: any) => {
  dispatch(fetchNewsletterSubscriptionsRequest());
  try {
    await NewsletterSubscriptionService.deleteNewsletterSubscription(newslettersubscriptionId);
    dispatch(deleteNewsletterSubscription(newslettersubscriptionId));
  } catch (error: any) {
    dispatch(fetchNewsletterSubscriptionsFailure(error.message));
  }
};

export const updateNewslettersubscriptionAction = (newslettersubscriptionId: number, updateData: any) => async (dispatch: any) => {
  dispatch(fetchNewsletterSubscriptionsRequest());
  try {
    const updatedNewslettersubscription = await NewsletterSubscriptionService.updateNewsletterSubscription(newslettersubscriptionId, updateData);
    dispatch(updateNewsletterSubscription(updatedNewslettersubscription));
  } catch (error: any) {
    dispatch(fetchNewsletterSubscriptionsFailure(error.message));
  }
};
