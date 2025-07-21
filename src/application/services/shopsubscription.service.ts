import { IShopSubscription } from '@/domain/entities/shopSubscription.entity';
import { myAxios } from '../conf/axios.conf';
import { handleApiResponse } from '../helpers/apiResponseHelper';

const API_URL = `/shopsubscriptions`;

export const ShopSubscriptionService = {
    async createShopSubscription(shopSubscriptionData: IShopSubscription): Promise<IShopSubscription> {
        try {
            const response = await myAxios.post(API_URL, shopSubscriptionData);
            return handleApiResponse<IShopSubscription>(response, 'abonnement boutique');
        } catch (error) {
            throw error;
        }
    },
    async getShopSubscriptionById(shopSubscriptionId: number): Promise<IShopSubscription> {
        try {
            const response = await myAxios.get(`${API_URL}/${shopSubscriptionId}`);
            return handleApiResponse<IShopSubscription>(response, 'abonnement boutique', { id: shopSubscriptionId });
        } catch (error) {
            throw error;
        }
    },
    async updateShopSubscription(shopSubscriptionId: number, updateData: any): Promise<IShopSubscription> {
        try {
            const response = await myAxios.put(`${API_URL}/${shopSubscriptionId}`, updateData);
            return handleApiResponse<IShopSubscription>(response, 'abonnement boutique', { id: shopSubscriptionId });
        } catch (error) {
            throw error;
        }
    },
    async deleteShopSubscription(shopSubscriptionId: number): Promise<void> {
        try {
            const response = await myAxios.delete(`${API_URL}/${shopSubscriptionId}`);
            handleApiResponse<void>(response, 'abonnement boutique', { id: shopSubscriptionId });
        } catch (error) {
            throw error;
        }
    },
};