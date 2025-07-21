import { addCartItem, deleteCartItem, fetchCartItemsFailure, fetchCartItemsRequest, updateCartItem } from '../reducers/cartitem.reducer';
import { CartItemService } from '../services/cartitem.service';


export const createCartitemAction = (cartitemData: any) => async (dispatch: any) => {
  dispatch(fetchCartItemsRequest());
  try {
    const newCartitem = await CartItemService.createCartItem(cartitemData);
    dispatch(addCartItem(newCartitem));
  } catch (error: any) {
    dispatch(fetchCartItemsFailure(error.message));
  }
};

export const removeCartitemAction = (cartitemId: number) => async (dispatch: any) => {
  dispatch(fetchCartItemsRequest());
  try {
    await CartItemService.deleteCartItem(cartitemId);
    dispatch(deleteCartItem(cartitemId));
  } catch (error: any) {
    dispatch(fetchCartItemsFailure(error.message));
  }
};

export const updateCartitemAction = (cartitemId: number, updateData: any) => async (dispatch: any) => {
  dispatch(fetchCartItemsRequest());
  try {
    const updatedCartitem = await CartItemService.updateCartItem(cartitemId, updateData);
    dispatch(updateCartItem(updatedCartitem));
  } catch (error: any) {
    dispatch(fetchCartItemsFailure(error.message));
  }
};
