import { OrderService } from '../services/order.service';
import {
  fetchOrdersRequest,
  fetchOrdersSuccess,
  fetchOrdersFailure,
  addOrder,
  updateOrder,
  deleteOrder,
} from '../reducers/order.reducer';

export const createOrderAction = (orderData: any) => async (dispatch: any) => {
  dispatch(fetchOrdersRequest());
  try {
    const newOrder = await OrderService.createOrder(orderData);
    dispatch(addOrder(newOrder));
  } catch (error: any) {
    dispatch(fetchOrdersFailure(error.message));
  }
};

export const removeOrderAction = (orderId: number) => async (dispatch: any) => {
  dispatch(fetchOrdersRequest());
  try {
    await OrderService.deleteOrder(orderId);
    dispatch(deleteOrder(orderId));
  } catch (error: any) {
    dispatch(fetchOrdersFailure(error.message));
  }
};

export const updateOrderAction = (orderId: number, updateData: any) => async (dispatch: any) => {
  dispatch(fetchOrdersRequest());
  try {
    const updatedOrder = await OrderService.updateOrder(orderId, updateData);
    dispatch(updateOrder(updatedOrder));
  } catch (error: any) {
    dispatch(fetchOrdersFailure(error.message));
  }
};
