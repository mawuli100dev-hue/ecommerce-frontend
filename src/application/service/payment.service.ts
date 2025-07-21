import IPayment from '@/domain/entities/payment.entity';
import { myAxios } from '../conf/axios.conf';


const API_URL = `/payments`;

export const PaymentService = {
    async createPayment(paymentData: IPayment): Promise<IPayment> {
        const response = await myAxios.post(API_URL, paymentData);
        return response.data as IPayment;
    },
    async getPaymentById(paymentId: number): Promise<IPayment> {
        const response = await myAxios.get(`${API_URL}/${paymentId}`);
        return response.data as IPayment;
    },
    async updatePayment(paymentId: number, updateData: any): Promise<IPayment> {
        const response = await myAxios.put(`${API_URL}/${paymentId}`, updateData);
        return response.data as IPayment;
    },
    async deletePayment(paymentId: number): Promise<void> {
        const response = await myAxios.delete(`${API_URL}/${paymentId}`);
        console.log(response.data);
    },
};  