import IVendor from '@/domain/entities/vendor.entity';
import { myAxios } from '../conf/axios.conf';
import { handleApiResponse } from '../helpers/apiResponseHelper';

const API_URL = `/vendors`;

export const VendorService = {
    async createVendor(vendorData: IVendor): Promise<IVendor> {
        try {
            const response = await myAxios.post(API_URL, vendorData);
            return handleApiResponse<IVendor>(response, 'vendeur');
        } catch (error) {
            throw error;
        }
    },
    async getVendorById(vendorId: number): Promise<IVendor> {
        try {
            const response = await myAxios.get(`${API_URL}/${vendorId}`);
            return handleApiResponse<IVendor>(response, 'vendeur', { id: vendorId });
        } catch (error) {
            throw error;
        }
    },
    async updateVendor(vendorId: number, updateData: any): Promise<IVendor> {
        try {
            const response = await myAxios.put(`${API_URL}/${vendorId}`, updateData);
            return handleApiResponse<IVendor>(response, 'vendeur', { id: vendorId });
        } catch (error) {
            throw error;
        }
    },
    async deleteVendor(vendorId: number): Promise<void> {
        try {
            const response = await myAxios.delete(`${API_URL}/${vendorId}`);
            handleApiResponse<void>(response, 'vendeur', { id: vendorId });
        } catch (error) {
            throw error;
        }
    },
};