import IRefund from '@/domain/entities/refund.entity';
import { myAxios } from '../conf/axios.conf';


const API_URL = `/refunds`;

export const RefundService = {
    async createRefund(refundData: IRefund): Promise<IRefund> {
        const response = await myAxios.post(API_URL, refundData);
        return response.data as IRefund;
    },
    async getRefundById(refundId: number): Promise<IRefund> {
        const response = await myAxios.get(`${API_URL}/${refundId}`);
        return response.data as IRefund;
    },
    async updateRefund(refundId: number, updateData: any): Promise<IRefund> {
        const response = await myAxios.put(`${API_URL}/${refundId}`, updateData);
        return response.data as IRefund;
    },
    async deleteRefund(refundId: number): Promise<void> {
        const response = await myAxios.delete(`${API_URL}/${refundId}`);
        console.log(response.data);
    },
};      