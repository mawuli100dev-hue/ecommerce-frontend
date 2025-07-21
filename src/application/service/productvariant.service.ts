import IProductVariant from '@/domain/entities/productvariant.entity';
import axios from 'axios';
import * as dotenv from 'dotenv';

dotenv.config();

const API_URL = `${process.env.ENDPOINT_BASE_URL}/productvariants`;

export const ProductVariantService = {
    async createProductVariant(productVariantData: IProductVariant): Promise<IProductVariant> {
        const response = await axios.post(API_URL, productVariantData);
        return response.data as IProductVariant;
    },
    async getProductVariantById(productVariantId: number): Promise<IProductVariant> {
        const response = await axios.get(`${API_URL}/${productVariantId}`);
        return response.data as IProductVariant;
    },
    async updateProductVariant(productVariantId: number, updateData: any): Promise<IProductVariant> {
        const response = await axios.put(`${API_URL}/${productVariantId}`, updateData);
        return response.data as IProductVariant;
    },
    async deleteProductVariant(productVariantId: number): Promise<void> {
        const response = await axios.delete(`${API_URL}/${productVariantId}`);
        console.log(response.data);
    },
};