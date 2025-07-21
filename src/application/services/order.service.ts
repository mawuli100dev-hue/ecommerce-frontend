import IOrder from '@/domain/entities/order.entity';
import { myAxios } from '../conf/axios.conf';
import { handleApiResponse } from '../helpers/apiResponseHelper';

const API_URL = `/orders`;

export const OrderService = {
    async createOrder(orderData: IOrder): Promise<IOrder> {
        try {
            const response = await myAxios.post(API_URL, orderData);
            return handleApiResponse<IOrder>(response, 'commande');
        } catch (error) {
            throw error;
        }
    },
    async getOrderById(orderId: number): Promise<IOrder> {
        try {
            const response = await myAxios.get(`${API_URL}/${orderId}`);
            return handleApiResponse<IOrder>(response, 'commande', { id: orderId });
        } catch (error) {
            throw error;
        }
    },
    async updateOrder(orderId: number, updateData: any): Promise<IOrder> {
        try {
            const response = await myAxios.put(`${API_URL}/${orderId}`, updateData);
            return handleApiResponse<IOrder>(response, 'commande', { id: orderId });
        } catch (error) {
            throw error;
        }
    },
    async deleteOrder(orderId: number): Promise<void> {
        try {
            const response = await myAxios.delete(`${API_URL}/${orderId}`);
            handleApiResponse<void>(response, 'commande', { id: orderId });
        } catch (error) {
            throw error;
        }
    },
};