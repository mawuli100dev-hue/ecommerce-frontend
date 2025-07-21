import { IOrderItem } from '@/domain/entities/orderitem.entity';
import axios from 'axios';
import * as dotenv from 'dotenv';

dotenv.config();

const API_URL = `${process.env.ENDPOINT_BASE_URL}/orderitems`;

export const OrderItemService = {
    async createOrderItem(orderItemData: IOrderItem): Promise<IOrderItem> {
        const response = await axios.post(API_URL, orderItemData);
        return response.data as IOrderItem;
    },
    async getOrderItemById(orderItemId: number): Promise<IOrderItem> {
        const response = await axios.get(`${API_URL}/${orderItemId}`);
        return response.data as IOrderItem;
    },
    async updateOrderItem(orderItemId: number, updateData: any): Promise<IOrderItem> {
        const response = await axios.put(`${API_URL}/${orderItemId}`, updateData);
        return response.data as IOrderItem;
    },
    async deleteOrderItem(orderItemId: number): Promise<void> {
        const response = await axios.delete(`${API_URL}/${orderItemId}`);
        console.log(response.data);
    },
};  