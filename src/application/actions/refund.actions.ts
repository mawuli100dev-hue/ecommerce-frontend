import { RefundService } from '../services/refund.service';
import {
  fetchRefundsRequest,
  fetchRefundsSuccess,
  fetchRefundsFailure,
  addRefund,
  updateRefund,
  deleteRefund,
} from '../reducers/refund.reducer';

export const createRefundAction = (refundData: any) => async (dispatch: any) => {
  dispatch(fetchRefundsRequest());
  try {
    const newRefund = await RefundService.createRefund(refundData);
    dispatch(addRefund(newRefund));
  } catch (error: any) {
    dispatch(fetchRefundsFailure(error.message));
  }
};

export const removeRefundAction = (refundId: number) => async (dispatch: any) => {
  dispatch(fetchRefundsRequest());
  try {
    await RefundService.deleteRefund(refundId);
    dispatch(deleteRefund(refundId));
  } catch (error: any) {
    dispatch(fetchRefundsFailure(error.message));
  }
};

export const updateRefundAction = (refundId: number, updateData: any) => async (dispatch: any) => {
  dispatch(fetchRefundsRequest());
  try {
    const updatedRefund = await RefundService.updateRefund(refundId, updateData);
    dispatch(updateRefund(updatedRefund));
  } catch (error: any) {
    dispatch(fetchRefundsFailure(error.message));
  }
};
