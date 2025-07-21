import IRefund from '@/domain/entities/refund.entity';
import { myAxios } from '../conf/axios.conf';
import { handleApiResponse } from '../helpers/apiResponseHelper';

const API_URL = `/refunds`;

export const RefundService = {
    async createRefund(refundData: IRefund): Promise<IRefund> {
        try {
            const response = await myAxios.post(API_URL, refundData);
            return handleApiResponse<IRefund>(response, 'remboursement');
        } catch (error) {
            throw error;
        }
    },
    async getRefundById(refundId: number): Promise<IRefund> {
        try {
            const response = await myAxios.get(`${API_URL}/${refundId}`);
            return handleApiResponse<IRefund>(response, 'remboursement', { id: refundId });
        } catch (error) {
            throw error;
        }
    },
    async updateRefund(refundId: number, updateData: any): Promise<IRefund> {
        try {
            const response = await myAxios.put(`${API_URL}/${refundId}`, updateData);
            return handleApiResponse<IRefund>(response, 'remboursement', { id: refundId });
        } catch (error) {
            throw error;
        }
    },
    async deleteRefund(refundId: number): Promise<void> {
        try {
            const response = await myAxios.delete(`${API_URL}/${refundId}`);
            handleApiResponse<void>(response, 'remboursement', { id: refundId });
        } catch (error) {
            throw error;
        }
    },
};      