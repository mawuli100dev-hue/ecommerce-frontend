import { ShopService } from '../services/shop.service';
import {
  fetchShopsRequest,
  fetchShopsSuccess,
  fetchShopsFailure,
  addShop,
  updateShop,
  deleteShop,
} from '../reducers/shop.reducer';

export const createShopAction = (shopData: any) => async (dispatch: any) => {
  dispatch(fetchShopsRequest());
  try {
    const newShop = await ShopService.createShop(shopData);
    dispatch(addShop(newShop));
  } catch (error: any) {
    dispatch(fetchShopsFailure(error.message));
  }
};

export const removeShopAction = (shopId: number) => async (dispatch: any) => {
  dispatch(fetchShopsRequest());
  try {
    await ShopService.deleteShop(shopId);
    dispatch(deleteShop(shopId));
  } catch (error: any) {
    dispatch(fetchShopsFailure(error.message));
  }
};

export const updateShopAction = (shopId: number, updateData: any) => async (dispatch: any) => {
  dispatch(fetchShopsRequest());
  try {
    const updatedShop = await ShopService.updateShop(shopId, updateData);
    dispatch(updateShop(updatedShop));
  } catch (error: any) {
    dispatch(fetchShopsFailure(error.message));
  }
};
