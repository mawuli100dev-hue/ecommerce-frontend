import { INewsletterSubscription } from '@/domain/entities/newsletterSubscription.entity';
import axios from 'axios';
import * as dotenv from 'dotenv';

dotenv.config();

const API_URL = `${process.env.ENDPOINT_BASE_URL}/newslettersubscriptions`;

export const NewsletterSubscriptionService = {
    async createNewsletterSubscription(newsletterSubscriptionData: INewsletterSubscription): Promise<INewsletterSubscription> {
        const response = await axios.post(API_URL, newsletterSubscriptionData);
        return response.data as INewsletterSubscription;
    },
    async getNewsletterSubscriptionById(newsletterSubscriptionId: number): Promise<INewsletterSubscription> {
        const response = await axios.get(`${API_URL}/${newsletterSubscriptionId}`);
        return response.data as INewsletterSubscription;
    },
    async updateNewsletterSubscription(newsletterSubscriptionId: number, updateData: any): Promise<INewsletterSubscription> {
        const response = await axios.put(`${API_URL}/${newsletterSubscriptionId}`, updateData);
        return response.data as INewsletterSubscription;
    },
    async deleteNewsletterSubscription(newsletterSubscriptionId: number): Promise<void> {
        const response = await axios.delete(`${API_URL}/${newsletterSubscriptionId}`);
        console.log(response.data);
    },
};          