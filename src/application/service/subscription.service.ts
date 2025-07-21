import ISubscription from '@/domain/entities/subscription.entity';
import axios from 'axios';
import * as dotenv from 'dotenv';

dotenv.config();

const API_URL = `${process.env.ENDPOINT_BASE_URL}/subscriptions`;

export const SubscriptionService = {
    async createSubscription(subscriptionData: ISubscription): Promise<ISubscription> {
        const response = await axios.post(API_URL, subscriptionData);
        return response.data as ISubscription;
    },
    async getSubscriptionById(subscriptionId: number): Promise<ISubscription> {
        const response = await axios.get(`${API_URL}/${subscriptionId}`);
        return response.data as ISubscription;
    },
    async updateSubscription(subscriptionId: number, updateData: any): Promise<ISubscription> {
        const response = await axios.put(`${API_URL}/${subscriptionId}`, updateData);
        return response.data as ISubscription;
    },
    async deleteSubscription(subscriptionId: number): Promise<void> {
        const response = await axios.delete(`${API_URL}/${subscriptionId}`);
        console.log(response.data);
    },
};  