import { IOrderItem } from '@/domain/entities/orderitem.entity';
import { myAxios } from '../conf/axios.conf';


const API_URL = `/orderitems`;

export const OrderItemService = {
    async createOrderItem(orderItemData: IOrderItem): Promise<IOrderItem> {
        const response = await myAxios.post(API_URL, orderItemData);
        return response.data as IOrderItem;
    },
    async getOrderItemById(orderItemId: number): Promise<IOrderItem> {
        const response = await myAxios.get(`${API_URL}/${orderItemId}`);
        return response.data as IOrderItem;
    },
    async updateOrderItem(orderItemId: number, updateData: any): Promise<IOrderItem> {
        const response = await myAxios.put(`${API_URL}/${orderItemId}`, updateData);
        return response.data as IOrderItem;
    },
    async deleteOrderItem(orderItemId: number): Promise<void> {
        const response = await myAxios.delete(`${API_URL}/${orderItemId}`);
        console.log(response.data);
    },
};  