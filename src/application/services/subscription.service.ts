import ISubscription from '@/domain/entities/subscription.entity';
import { myAxios } from '../conf/axios.conf';
import { handleApiResponse } from '../helpers/apiResponseHelper';

const API_URL = `/subscriptions`;

export const SubscriptionService = {
    async createSubscription(subscriptionData: ISubscription): Promise<ISubscription> {
        try {
            const response = await myAxios.post(API_URL, subscriptionData);
            return handleApiResponse<ISubscription>(response, 'abonnement');
        } catch (error) {
            throw error;
        }
    },
    async getSubscriptionById(subscriptionId: number): Promise<ISubscription> {
        try {
            const response = await myAxios.get(`${API_URL}/${subscriptionId}`);
            return handleApiResponse<ISubscription>(response, 'abonnement', { id: subscriptionId });
        } catch (error) {
            throw error;
        }
    },
    async updateSubscription(subscriptionId: number, updateData: any): Promise<ISubscription> {
        try {
            const response = await myAxios.put(`${API_URL}/${subscriptionId}`, updateData);
            return handleApiResponse<ISubscription>(response, 'abonnement', { id: subscriptionId });
        } catch (error) {
            throw error;
        }
    },
    async deleteSubscription(subscriptionId: number): Promise<void> {
        try {
            const response = await myAxios.delete(`${API_URL}/${subscriptionId}`);
            handleApiResponse<void>(response, 'abonnement', { id: subscriptionId });
        } catch (error) {
            throw error;
        }
    },
};  