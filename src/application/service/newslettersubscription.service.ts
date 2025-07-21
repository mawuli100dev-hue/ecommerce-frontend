import { INewsletterSubscription } from '@/domain/entities/newsletterSubscription.entity';
import { myAxios } from '../conf/axios.conf';


const API_URL = `/newslettersubscriptions`;

export const NewsletterSubscriptionService = {
    async createNewsletterSubscription(newsletterSubscriptionData: INewsletterSubscription): Promise<INewsletterSubscription> {
        const response = await myAxios.post(API_URL, newsletterSubscriptionData);
        return response.data as INewsletterSubscription;
    },
    async getNewsletterSubscriptionById(newsletterSubscriptionId: number): Promise<INewsletterSubscription> {
        const response = await myAxios.get(`${API_URL}/${newsletterSubscriptionId}`);
        return response.data as INewsletterSubscription;
    },
    async updateNewsletterSubscription(newsletterSubscriptionId: number, updateData: any): Promise<INewsletterSubscription> {
        const response = await myAxios.put(`${API_URL}/${newsletterSubscriptionId}`, updateData);
        return response.data as INewsletterSubscription;
    },
    async deleteNewsletterSubscription(newsletterSubscriptionId: number): Promise<void> {
        const response = await myAxios.delete(`${API_URL}/${newsletterSubscriptionId}`);
        console.log(response.data);
    },
};          