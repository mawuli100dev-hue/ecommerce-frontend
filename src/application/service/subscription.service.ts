import ISubscription from '@/domain/entities/subscription.entity';
import { myAxios } from '../conf/axios.conf';


const API_URL = `/subscriptions`;

export const SubscriptionService = {
    async createSubscription(subscriptionData: ISubscription): Promise<ISubscription> {
        const response = await myAxios.post(API_URL, subscriptionData);
        return response.data as ISubscription;
    },
    async getSubscriptionById(subscriptionId: number): Promise<ISubscription> {
        const response = await myAxios.get(`${API_URL}/${subscriptionId}`);
        return response.data as ISubscription;
    },
    async updateSubscription(subscriptionId: number, updateData: any): Promise<ISubscription> {
        const response = await myAxios.put(`${API_URL}/${subscriptionId}`, updateData);
        return response.data as ISubscription;
    },
    async deleteSubscription(subscriptionId: number): Promise<void> {
        const response = await myAxios.delete(`${API_URL}/${subscriptionId}`);
        console.log(response.data);
    },
};  