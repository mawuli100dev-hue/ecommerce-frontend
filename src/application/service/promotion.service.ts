import IPromotion from '@/domain/entities/promotion.entity';
import { myAxios } from '../conf/axios.conf';


const API_URL = `/promotions`;

export const PromotionService = {
    async createPromotion(promotionData: IPromotion): Promise<IPromotion> {
        const response = await myAxios.post(API_URL, promotionData);
        return response.data as IPromotion;
    },
    async getPromotionById(promotionId: number): Promise<IPromotion> {
        const response = await myAxios.get(`${API_URL}/${promotionId}`);
        return response.data as IPromotion;
    },
    async updatePromotion(promotionId: number, updateData: any): Promise<IPromotion> {
        const response = await myAxios.put(`${API_URL}/${promotionId}`, updateData);
        return response.data as IPromotion;
    },
    async deletePromotion(promotionId: number): Promise<void> {
        const response = await myAxios.delete(`${API_URL}/${promotionId}`);
        console.log(response.data);
    },
};