import IReview from '@/domain/entities/review.entity';
import { myAxios } from '../conf/axios.conf';


const API_URL = `/reviews`;

export const ReviewService = {
    async createReview(reviewData: IReview): Promise<IReview> {
        const response = await myAxios.post(API_URL, reviewData);
        return response.data as IReview;
    },
    async getReviewById(reviewId: number): Promise<IReview> {
        const response = await myAxios.get(`${API_URL}/${reviewId}`);
        return response.data as IReview;
    },
    async updateReview(reviewId: number, updateData: any): Promise<IReview> {
        const response = await myAxios.put(`${API_URL}/${reviewId}`, updateData);
        return response.data as IReview;
    },
    async deleteReview(reviewId: number): Promise<void> {
        const response = await myAxios.delete(`${API_URL}/${reviewId}`);
        console.log(response.data);
    },
};