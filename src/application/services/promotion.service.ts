import IPromotion from '@/domain/entities/promotion.entity';
import { myAxios } from '../conf/axios.conf';
import { handleApiResponse } from '../helpers/apiResponseHelper';

const API_URL = `/promotions`;

export const PromotionService = {
    async createPromotion(promotionData: IPromotion): Promise<IPromotion> {
        try {
            const response = await myAxios.post(API_URL, promotionData);
            return handleApiResponse<IPromotion>(response, 'promotion');
        } catch (error) {
            throw error;
        }
    },
    async getPromotionById(promotionId: number): Promise<IPromotion> {
        try {
            const response = await myAxios.get(`${API_URL}/${promotionId}`);
            return handleApiResponse<IPromotion>(response, 'promotion', { id: promotionId });
        } catch (error) {
            throw error;
        }
    },
    async updatePromotion(promotionId: number, updateData: any): Promise<IPromotion> {
        try {
            const response = await myAxios.put(`${API_URL}/${promotionId}`, updateData);
            return handleApiResponse<IPromotion>(response, 'promotion', { id: promotionId });
        } catch (error) {
            throw error;
        }
    },
    async deletePromotion(promotionId: number): Promise<void> {
        try {
            const response = await myAxios.delete(`${API_URL}/${promotionId}`);
            handleApiResponse<void>(response, 'promotion', { id: promotionId });
        } catch (error) {
            throw error;
        }
    },
};