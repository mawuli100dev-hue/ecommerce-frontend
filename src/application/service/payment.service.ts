import IPayment from '@/domain/entities/payment.entity';
import axios from 'axios';
import * as dotenv from 'dotenv';

dotenv.config();

const API_URL = `${process.env.ENDPOINT_BASE_URL}/payments`;

export const PaymentService = {
    async createPayment(paymentData: IPayment): Promise<IPayment> {
        const response = await axios.post(API_URL, paymentData);
        return response.data as IPayment;
    },
    async getPaymentById(paymentId: number): Promise<IPayment> {
        const response = await axios.get(`${API_URL}/${paymentId}`);
        return response.data as IPayment;
    },
    async updatePayment(paymentId: number, updateData: any): Promise<IPayment> {
        const response = await axios.put(`${API_URL}/${paymentId}`, updateData);
        return response.data as IPayment;
    },
    async deletePayment(paymentId: number): Promise<void> {
        const response = await axios.delete(`${API_URL}/${paymentId}`);
        console.log(response.data);
    },
};  