import IRefund from '@/domain/entities/refund.entity';
import axios from 'axios';
import * as dotenv from 'dotenv';

dotenv.config();

const API_URL = `${process.env.ENDPOINT_BASE_URL}/refunds`;

export const RefundService = {
    async createRefund(refundData: IRefund): Promise<IRefund> {
        const response = await axios.post(API_URL, refundData);
        return response.data as IRefund;
    },
    async getRefundById(refundId: number): Promise<IRefund> {
        const response = await axios.get(`${API_URL}/${refundId}`);
        return response.data as IRefund;
    },
    async updateRefund(refundId: number, updateData: any): Promise<IRefund> {
        const response = await axios.put(`${API_URL}/${refundId}`, updateData);
        return response.data as IRefund;
    },
    async deleteRefund(refundId: number): Promise<void> {
        const response = await axios.delete(`${API_URL}/${refundId}`);
        console.log(response.data);
    },
};      