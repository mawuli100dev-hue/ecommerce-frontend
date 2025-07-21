import IProduct from '@/domain/entities/product.entity';
import axios from 'axios';
import * as dotenv from 'dotenv';

dotenv.config();

const API_URL = `${process.env.ENDPOINT_BASE_URL}/products`;

export const ProductService = {
    async createProduct(productData: IProduct): Promise<IProduct> {
        const response = await axios.post(API_URL, productData);
        return response.data as IProduct;
    },
    async getProductById(productId: number): Promise<IProduct> {
        const response = await axios.get(`${API_URL}/${productId}`);
        return response.data as IProduct;
    },
    async updateProduct(productId: number, updateData: any): Promise<IProduct> {
        const response = await axios.put(`${API_URL}/${productId}`, updateData);
        return response.data as IProduct;
    },
    async deleteProduct(productId: number): Promise<void> {
        const response = await axios.delete(`${API_URL}/${productId}`);
        console.log(response.data);
    },
};