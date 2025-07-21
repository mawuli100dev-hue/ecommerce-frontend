import { IShopSubscription } from '@/domain/entities/shopSubscription.entity';
import { myAxios } from '../conf/axios.conf';


const API_URL = `/shopsubscriptions`;

export const ShopSubscriptionService = {
    async createShopSubscription(shopSubscriptionData: IShopSubscription): Promise<IShopSubscription> {
        const response = await myAxios.post(API_URL, shopSubscriptionData);
        return response.data as IShopSubscription;
    },
    async getShopSubscriptionById(shopSubscriptionId: number): Promise<IShopSubscription> {
        const response = await myAxios.get(`${API_URL}/${shopSubscriptionId}`);
        return response.data as IShopSubscription;
    },
    async updateShopSubscription(shopSubscriptionId: number, updateData: any): Promise<IShopSubscription> {
        const response = await myAxios.put(`${API_URL}/${shopSubscriptionId}`, updateData);
        return response.data as IShopSubscription;
    },
    async deleteShopSubscription(shopSubscriptionId: number): Promise<void> {
        const response = await myAxios.delete(`${API_URL}/${shopSubscriptionId}`);
        console.log(response.data);
    },
};