import { INewsletterSubscription } from '@/domain/entities/newsletterSubscription.entity';
import { myAxios } from '../conf/axios.conf';
import { handleApiResponse } from '../helpers/apiResponseHelper';

const API_URL = `/newslettersubscriptions`;

export const NewsletterSubscriptionService = {
    async createNewsletterSubscription(newsletterSubscriptionData: INewsletterSubscription): Promise<INewsletterSubscription> {
        try {
            const response = await myAxios.post(API_URL, newsletterSubscriptionData);
            return handleApiResponse<INewsletterSubscription>(response, 'abonnement newsletter');
        } catch (error) {
            throw error;
        }
    },
    async getNewsletterSubscriptionById(newsletterSubscriptionId: number): Promise<INewsletterSubscription> {
        try {
            const response = await myAxios.get(`${API_URL}/${newsletterSubscriptionId}`);
            return handleApiResponse<INewsletterSubscription>(response, 'abonnement newsletter', { id: newsletterSubscriptionId });
        } catch (error) {
            throw error;
        }
    },
    async updateNewsletterSubscription(newsletterSubscriptionId: number, updateData: any): Promise<INewsletterSubscription> {
        try {
            const response = await myAxios.put(`${API_URL}/${newsletterSubscriptionId}`, updateData);
            return handleApiResponse<INewsletterSubscription>(response, 'abonnement newsletter', { id: newsletterSubscriptionId });
        } catch (error) {
            throw error;
        }
    },
    async deleteNewsletterSubscription(newsletterSubscriptionId: number): Promise<void> {
        try {
            const response = await myAxios.delete(`${API_URL}/${newsletterSubscriptionId}`);
            handleApiResponse<void>(response, 'abonnement newsletter', { id: newsletterSubscriptionId });
        } catch (error) {
            throw error;
        }
    },
};          