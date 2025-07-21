import { IShopSubscription } from '@/domain/entities/shopSubscription.entity';
import axios from 'axios';
import * as dotenv from 'dotenv';

dotenv.config();

const API_URL = `${process.env.ENDPOINT_BASE_URL}/shopsubscriptions`;

export const ShopSubscriptionService = {
    async createShopSubscription(shopSubscriptionData: IShopSubscription): Promise<IShopSubscription> {
        const response = await axios.post(API_URL, shopSubscriptionData);
        return response.data as IShopSubscription;
    },
    async getShopSubscriptionById(shopSubscriptionId: number): Promise<IShopSubscription> {
        const response = await axios.get(`${API_URL}/${shopSubscriptionId}`);
        return response.data as IShopSubscription;
    },
    async updateShopSubscription(shopSubscriptionId: number, updateData: any): Promise<IShopSubscription> {
        const response = await axios.put(`${API_URL}/${shopSubscriptionId}`, updateData);
        return response.data as IShopSubscription;
    },
    async deleteShopSubscription(shopSubscriptionId: number): Promise<void> {
        const response = await axios.delete(`${API_URL}/${shopSubscriptionId}`);
        console.log(response.data);
    },                      
};