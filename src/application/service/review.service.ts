import IReview from '@/domain/entities/review.entity';
import axios from 'axios';
import * as dotenv from 'dotenv';

dotenv.config();

const API_URL = `${process.env.ENDPOINT_BASE_URL}/reviews`;

export const ReviewService = {
    async createReview(reviewData: IReview): Promise<IReview> {
        const response = await axios.post(API_URL, reviewData);
        return response.data as IReview;
    },
    async getReviewById(reviewId: number): Promise<IReview> {
        const response = await axios.get(`${API_URL}/${reviewId}`);
        return response.data as IReview;
    },
    async updateReview(reviewId: number, updateData: any): Promise<IReview> {
        const response = await axios.put(`${API_URL}/${reviewId}`, updateData);
        return response.data as IReview;
    },
    async deleteReview(reviewId: number): Promise<void> {
        const response = await axios.delete(`${API_URL}/${reviewId}`);
        console.log(response.data);
    },
};