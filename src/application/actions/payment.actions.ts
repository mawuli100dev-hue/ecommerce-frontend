import { PaymentService } from '../services/payment.service';
import {
  fetchPaymentsRequest,
  fetchPaymentsSuccess,
  fetchPaymentsFailure,
  addPayment,
  updatePayment,
  deletePayment,
} from '../reducers/payment.reducer';

export const createPaymentAction = (paymentData: any) => async (dispatch: any) => {
  dispatch(fetchPaymentsRequest());
  try {
    const newPayment = await PaymentService.createPayment(paymentData);
    dispatch(addPayment(newPayment));
  } catch (error: any) {
    dispatch(fetchPaymentsFailure(error.message));
  }
};

export const removePaymentAction = (paymentId: number) => async (dispatch: any) => {
  dispatch(fetchPaymentsRequest());
  try {
    await PaymentService.deletePayment(paymentId);
    dispatch(deletePayment(paymentId));
  } catch (error: any) {
    dispatch(fetchPaymentsFailure(error.message));
  }
};

export const updatePaymentAction = (paymentId: number, updateData: any) => async (dispatch: any) => {
  dispatch(fetchPaymentsRequest());
  try {
    const updatedPayment = await PaymentService.updatePayment(paymentId, updateData);
    dispatch(updatePayment(updatedPayment));
  } catch (error: any) {
    dispatch(fetchPaymentsFailure(error.message));
  }
};
