import { OrderItemService } from '../services/orderitem.service';
import {
  fetchOrderItemsRequest,
  fetchOrderItemsSuccess,
  fetchOrderItemsFailure,
  addOrderItem,
  deleteOrderItem,
  updateOrderItem
} from '../reducers/orderitem.reducer';

export const createOrderitemAction = (orderitemData: any) => async (dispatch: any) => {
  dispatch(fetchOrderItemsRequest());
  try {
    const newOrderitem = await OrderItemService.createOrderItem(orderitemData);
    dispatch(addOrderItem(newOrderitem));
  } catch (error: any) {
    dispatch(fetchOrderItemsFailure(error.message));
  }
};

export const removeOrderitemAction = (orderitemId: number) => async (dispatch: any) => {
  dispatch(fetchOrderItemsRequest());
  try {
    await OrderItemService.deleteOrderItem(orderitemId);
    dispatch(deleteOrderItem(orderitemId));
  } catch (error: any) {
    dispatch(fetchOrderItemsFailure(error.message));
  }
};

export const updateOrderitemAction = (orderitemId: number, updateData: any) => async (dispatch: any) => {
  dispatch(fetchOrderItemsRequest());
  try {
    const updatedOrderitem = await OrderItemService.updateOrderItem(orderitemId, updateData);
    dispatch(updateOrderItem(updatedOrderitem));
  } catch (error: any) {
    dispatch(fetchOrderItemsFailure(error.message));
  }
};
