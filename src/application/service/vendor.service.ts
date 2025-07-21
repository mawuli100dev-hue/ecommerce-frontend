import IVendor from '@/domain/entities/vendor.entity';
import axios from 'axios';
import * as dotenv from 'dotenv';

dotenv.config();

const API_URL = `${process.env.ENDPOINT_BASE_URL}/vendors`;

export const VendorService = {
    async createVendor(vendorData: IVendor): Promise<IVendor> {
        const response = await axios.post(API_URL, vendorData);
        return response.data as IVendor;
    },
    async getVendorById(vendorId: number): Promise<IVendor> {
        const response = await axios.get(`${API_URL}/${vendorId}`);
        return response.data as IVendor;
    },
    async updateVendor(vendorId: number, updateData: any): Promise<IVendor> {
        const response = await axios.put(`${API_URL}/${vendorId}`, updateData);
        return response.data as IVendor;
    },
    async deleteVendor(vendorId: number): Promise<void> {
        const response = await axios.delete(`${API_URL}/${vendorId}`);
        console.log(response.data);
    },
};