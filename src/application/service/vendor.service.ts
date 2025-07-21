import IVendor from '@/domain/entities/vendor.entity';
import { myAxios } from '../conf/axios.conf';


const API_URL = `/vendors`;

export const VendorService = {
    async createVendor(vendorData: IVendor): Promise<IVendor> {
        const response = await myAxios.post(API_URL, vendorData);
        return response.data as IVendor;
    },
    async getVendorById(vendorId: number): Promise<IVendor> {
        const response = await myAxios.get(`${API_URL}/${vendorId}`);
        return response.data as IVendor;
    },
    async updateVendor(vendorId: number, updateData: any): Promise<IVendor> {
        const response = await myAxios.put(`${API_URL}/${vendorId}`, updateData);
        return response.data as IVendor;
    },
    async deleteVendor(vendorId: number): Promise<void> {
        const response = await myAxios.delete(`${API_URL}/${vendorId}`);
        console.log(response.data);
    },
};