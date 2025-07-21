import IOrder from '@/domain/entities/order.entity';
import { myAxios } from '../conf/axios.conf';


const API_URL = `/orders`;

export const OrderService = {
    async createOrder(orderData: IOrder): Promise<IOrder> {
        const response = await myAxios.post(API_URL, orderData);
        return response.data as IOrder;
    },
    async getOrderById(orderId: number): Promise<IOrder> {
        const response = await myAxios.get(`${API_URL}/${orderId}`);
        return response.data as IOrder;
    },
    async updateOrder(orderId: number, updateData: any): Promise<IOrder> {
        const response = await myAxios.put(`${API_URL}/${orderId}`, updateData);
        return response.data as IOrder;
    },
    async deleteOrder(orderId: number): Promise<void> {
        const response = await myAxios.delete(`${API_URL}/${orderId}`);
        console.log(response.data);
    },
};