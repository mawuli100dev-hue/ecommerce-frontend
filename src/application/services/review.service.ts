import IReview from '@/domain/entities/review.entity';
import { myAxios } from '../conf/axios.conf';
import { handleApiResponse } from '../helpers/apiResponseHelper';

const API_URL = `/reviews`;

export const ReviewService = {
    async createReview(reviewData: IReview): Promise<IReview> {
        try {
            const response = await myAxios.post(API_URL, reviewData);
            return handleApiResponse<IReview>(response, 'avis');
        } catch (error) {
            throw error;
        }
    },
    async getReviewById(reviewId: number): Promise<IReview> {
        try {
            const response = await myAxios.get(`${API_URL}/${reviewId}`);
            return handleApiResponse<IReview>(response, 'avis', { id: reviewId });
        } catch (error) {
            throw error;
        }
    },
    async updateReview(reviewId: number, updateData: any): Promise<IReview> {
        try {
            const response = await myAxios.put(`${API_URL}/${reviewId}`, updateData);
            return handleApiResponse<IReview>(response, 'avis', { id: reviewId });
        } catch (error) {
            throw error;
        }
    },
    async deleteReview(reviewId: number): Promise<void> {
        try {
            const response = await myAxios.delete(`${API_URL}/${reviewId}`);
            handleApiResponse<void>(response, 'avis', { id: reviewId });
        } catch (error) {
            throw error;
        }
    },
};