import IPromotion from '@/domain/entities/promotion.entity';
import axios from 'axios';
import * as dotenv from 'dotenv';

dotenv.config();

const API_URL = `${process.env.ENDPOINT_BASE_URL}/promotions`;

export const PromotionService = {
    async createPromotion(promotionData: IPromotion): Promise<IPromotion> {
        const response = await axios.post(API_URL, promotionData);
        return response.data as IPromotion;
    },
    async getPromotionById(promotionId: number): Promise<IPromotion> {
        const response = await axios.get(`${API_URL}/${promotionId}`);
        return response.data as IPromotion;
    },
    async updatePromotion(promotionId: number, updateData: any): Promise<IPromotion> {
        const response = await axios.put(`${API_URL}/${promotionId}`, updateData);
        return response.data as IPromotion;
    },
    async deletePromotion(promotionId: number): Promise<void> {
        const response = await axios.delete(`${API_URL}/${promotionId}`);
        console.log(response.data);
    },
};