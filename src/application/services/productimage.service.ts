import IProductImage from '@/domain/entities/productimage.entity';
import { myAxios } from '../conf/axios.conf';
import { handleApiResponse } from '../helpers/apiResponseHelper';

const API_URL = `/productimages`;

export const ProductImageService = {
    async createProductImage(productImageData: IProductImage): Promise<IProductImage> {
        try {
            const response = await myAxios.post(API_URL, productImageData);
            return handleApiResponse<IProductImage>(response, 'image produit');
        } catch (error) {
            throw error;
        }
    },
    async getProductImageById(productImageId: number): Promise<IProductImage> {
        try {
            const response = await myAxios.get(`${API_URL}/${productImageId}`);
            return handleApiResponse<IProductImage>(response, 'image produit', { id: productImageId });
        } catch (error) {
            throw error;
        }
    },
    async updateProductImage(productImageId: number, updateData: any): Promise<IProductImage> {
        try {
            const response = await myAxios.put(`${API_URL}/${productImageId}`, updateData);
            return handleApiResponse<IProductImage>(response, 'image produit', { id: productImageId });
        } catch (error) {
            throw error;
        }
    },
    async deleteProductImage(productImageId: number): Promise<void> {
        try {
            const response = await myAxios.delete(`${API_URL}/${productImageId}`);
            handleApiResponse<void>(response, 'image produit', { id: productImageId });
        } catch (error) {
            throw error;
        }
    },
};