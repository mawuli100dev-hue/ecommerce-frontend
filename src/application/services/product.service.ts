import IProduct from '@/domain/entities/product.entity';
import { myAxios } from '../conf/axios.conf';
import { handleApiResponse } from '../helpers/apiResponseHelper';

const API_URL = `/products`;

export const ProductService = {
    async createProduct(productData: IProduct): Promise<IProduct> {
        try {
            const response = await myAxios.post(API_URL, productData);
            return handleApiResponse<IProduct>(response, 'produit');
        } catch (error) {
            throw error;
        }
    },
    async getProductById(productId: number): Promise<IProduct> {
        try {
            const response = await myAxios.get(`${API_URL}/${productId}`);
            return handleApiResponse<IProduct>(response, 'produit', { id: productId });
        } catch (error) {
            throw error;
        }
    },
    async updateProduct(productId: number, updateData: any): Promise<IProduct> {
        try {
            const response = await myAxios.put(`${API_URL}/${productId}`, updateData);
            return handleApiResponse<IProduct>(response, 'produit', { id: productId });
        } catch (error) {
            throw error;
        }
    },
    async deleteProduct(productId: number): Promise<void> {
        try {
            const response = await myAxios.delete(`${API_URL}/${productId}`);
            handleApiResponse<void>(response, 'produit', { id: productId });
        } catch (error) {
            throw error;
        }
    },
};