import { ShopSubscriptionService } from '../services/shopsubscription.service';
import {
  fetchShopSubscriptionsRequest,
  fetchShopSubscriptionsSuccess,
  fetchShopSubscriptionsFailure,
  addShopSubscription,
  updateShopSubscription,
  deleteShopSubscription,
} from '../reducers/shopsubscription.reducer';

export const createShopsubscriptionAction = (shopsubscriptionData: any) => async (dispatch: any) => {
  dispatch(fetchShopSubscriptionsRequest());
  try {
    const newShopsubscription = await ShopSubscriptionService.createShopSubscription(shopsubscriptionData);
    dispatch(addShopSubscription(newShopsubscription));
  } catch (error: any) {
    dispatch(fetchShopSubscriptionsFailure(error.message));
  }
};

export const removeShopsubscriptionAction = (shopsubscriptionId: number) => async (dispatch: any) => {
  dispatch(fetchShopSubscriptionsRequest());
  try {
    await ShopSubscriptionService.deleteShopSubscription(shopsubscriptionId);
    dispatch(deleteShopSubscription(shopsubscriptionId));
  } catch (error: any) {
    dispatch(fetchShopSubscriptionsFailure(error.message));
  }
};

export const updateShopsubscriptionAction = (shopsubscriptionId: number, updateData: any) => async (dispatch: any) => {
  dispatch(fetchShopSubscriptionsRequest());
  try {
    const updatedShopsubscription = await ShopSubscriptionService.updateShopSubscription(shopsubscriptionId, updateData);
    dispatch(updateShopSubscription(updatedShopsubscription));
  } catch (error: any) {
    dispatch(fetchShopSubscriptionsFailure(error.message));
  }
};
