import { IOrderItem } from '@/domain/entities/orderitem.entity';
import { myAxios } from '../conf/axios.conf';
import { handleApiResponse } from '../helpers/apiResponseHelper';

const API_URL = `/orderitems`;

export const OrderItemService = {
    async createOrderItem(orderItemData: IOrderItem): Promise<IOrderItem> {
        try {
            const response = await myAxios.post(API_URL, orderItemData);
            return handleApiResponse<IOrderItem>(response, 'élément de commande');
        } catch (error) {
            throw error;
        }
    },
    async getOrderItemById(orderItemId: number): Promise<IOrderItem> {
        try {
            const response = await myAxios.get(`${API_URL}/${orderItemId}`);
            return handleApiResponse<IOrderItem>(response, 'élément de commande', { id: orderItemId });
        } catch (error) {
            throw error;
        }
    },
    async updateOrderItem(orderItemId: number, updateData: any): Promise<IOrderItem> {
        try {
            const response = await myAxios.put(`${API_URL}/${orderItemId}`, updateData);
            return handleApiResponse<IOrderItem>(response, 'élément de commande', { id: orderItemId });
        } catch (error) {
            throw error;
        }
    },
    async deleteOrderItem(orderItemId: number): Promise<void> {
        try {
            const response = await myAxios.delete(`${API_URL}/${orderItemId}`);
            handleApiResponse<void>(response, 'élément de commande', { id: orderItemId });
        } catch (error) {
            throw error;
        }
    },
};  