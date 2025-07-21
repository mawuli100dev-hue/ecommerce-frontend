import IPayment from '@/domain/entities/payment.entity';
import { myAxios } from '../conf/axios.conf';
import { handleApiResponse } from '../helpers/apiResponseHelper';

const API_URL = `/payments`;

export const PaymentService = {
    async createPayment(paymentData: IPayment): Promise<IPayment> {
        try {
            const response = await myAxios.post(API_URL, paymentData);
            return handleApiResponse<IPayment>(response, 'paiement');
        } catch (error) {
            throw error;
        }
    },
    async getPaymentById(paymentId: number): Promise<IPayment> {
        try {
            const response = await myAxios.get(`${API_URL}/${paymentId}`);
            return handleApiResponse<IPayment>(response, 'paiement', { id: paymentId });
        } catch (error) {
            throw error;
        }
    },
    async updatePayment(paymentId: number, updateData: any): Promise<IPayment> {
        try {
            const response = await myAxios.put(`${API_URL}/${paymentId}`, updateData);
            return handleApiResponse<IPayment>(response, 'paiement', { id: paymentId });
        } catch (error) {
            throw error;
        }
    },
    async deletePayment(paymentId: number): Promise<void> {
        try {
            const response = await myAxios.delete(`${API_URL}/${paymentId}`);
            handleApiResponse<void>(response, 'paiement', { id: paymentId });
        } catch (error) {
            throw error;
        }
    },
};  