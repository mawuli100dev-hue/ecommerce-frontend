import IProductVariant from '@/domain/entities/productvariant.entity';
import { myAxios } from '../conf/axios.conf';
import { handleApiResponse } from '../helpers/apiResponseHelper';

const API_URL = `/productvariants`;

export const ProductVariantService = {
    async createProductVariant(productVariantData: IProductVariant): Promise<IProductVariant> {
        try {
            const response = await myAxios.post(API_URL, productVariantData);
            return handleApiResponse<IProductVariant>(response, 'variante produit');
        } catch (error) {
            throw error;
        }
    },
    async getProductVariantById(productVariantId: number): Promise<IProductVariant> {
        try {
            const response = await myAxios.get(`${API_URL}/${productVariantId}`);
            return handleApiResponse<IProductVariant>(response, 'variante produit', { id: productVariantId });
        } catch (error) {
            throw error;
        }
    },
    async updateProductVariant(productVariantId: number, updateData: any): Promise<IProductVariant> {
        try {
            const response = await myAxios.put(`${API_URL}/${productVariantId}`, updateData);
            return handleApiResponse<IProductVariant>(response, 'variante produit', { id: productVariantId });
        } catch (error) {
            throw error;
        }
    },
    async deleteProductVariant(productVariantId: number): Promise<void> {
        try {
            const response = await myAxios.delete(`${API_URL}/${productVariantId}`);
            handleApiResponse<void>(response, 'variante produit', { id: productVariantId });
        } catch (error) {
            throw error;
        }
    },
};