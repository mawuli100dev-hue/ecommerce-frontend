import IProductImage from '@/domain/entities/productimage.entity';
import axios from 'axios';
import * as dotenv from 'dotenv';

dotenv.config();

const API_URL = `${process.env.ENDPOINT_BASE_URL}/productimages`;

export const ProductImageService = {
    async createProductImage(productImageData: IProductImage): Promise<IProductImage> {
        const response = await axios.post(API_URL, productImageData);
        return response.data as IProductImage;
    },
    async getProductImageById(productImageId: number): Promise<IProductImage> {
        const response = await axios.get(`${API_URL}/${productImageId}`);
        return response.data as IProductImage;
    },
    async updateProductImage(productImageId: number, updateData: any): Promise<IProductImage> {
        const response = await axios.put(`${API_URL}/${productImageId}`, updateData);
        return response.data as IProductImage;
    },
    async deleteProductImage(productImageId: number): Promise<void> {
        const response = await axios.delete(`${API_URL}/${productImageId}`);
        console.log(response.data);
    },
};