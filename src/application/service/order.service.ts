import IOrder from '@/domain/entities/order.entity';
import axios from 'axios';
import * as dotenv from 'dotenv';

dotenv.config();

const API_URL = `${process.env.ENDPOINT_BASE_URL}/orders`;

export const OrderService = {
    async createOrder(orderData: IOrder): Promise<IOrder> {
        const response = await axios.post(API_URL, orderData);
        return response.data as IOrder;
    },
    async getOrderById(orderId: number): Promise<IOrder> {
        const response = await axios.get(`${API_URL}/${orderId}`);
        return response.data as IOrder;
    },
    async updateOrder(orderId: number, updateData: any): Promise<IOrder> {
        const response = await axios.put(`${API_URL}/${orderId}`, updateData);
        return response.data as IOrder;
    },
    async deleteOrder(orderId: number): Promise<void> {
        const response = await axios.delete(`${API_URL}/${orderId}`);
        console.log(response.data);
    },
};