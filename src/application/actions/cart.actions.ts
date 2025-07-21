import { CartService } from '../services/cart.service';
import {
  fetchCartsRequest,
  fetchCartsSuccess,
  fetchCartsFailure,
  addCart,
  updateCart,
  deleteCart,
} from '../reducers/cart.reducer';

export const createCartAction = (cartData: any) => async (dispatch: any) => {
  dispatch(fetchCartsRequest());
  try {
    const newCart = await CartService.createCart(cartData);
    dispatch(addCart(newCart));
  } catch (error: any) {
    dispatch(fetchCartsFailure(error.message));
  }
};

export const removeCartAction = (cartId: number) => async (dispatch: any) => {
  dispatch(fetchCartsRequest());
  try {
    await CartService.deleteCart(cartId);
    dispatch(deleteCart(cartId));
  } catch (error: any) {
    dispatch(fetchCartsFailure(error.message));
  }
};

export const updateCartAction = (cartId: number, updateData: any) => async (dispatch: any) => {
  dispatch(fetchCartsRequest());
  try {
    const updatedCart = await CartService.updateCart(cartId, updateData);
    dispatch(updateCart(updatedCart));
  } catch (error: any) {
    dispatch(fetchCartsFailure(error.message));
  }
};
