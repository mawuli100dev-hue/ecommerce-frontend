import IProductImage from '@/domain/entities/productimage.entity';
import { myAxios } from '../conf/axios.conf';


const API_URL = `/productimages`;

export const ProductImageService = {
    async createProductImage(productImageData: IProductImage): Promise<IProductImage> {
        const response = await myAxios.post(API_URL, productImageData);
        return response.data as IProductImage;
    },
    async getProductImageById(productImageId: number): Promise<IProductImage> {
        const response = await myAxios.get(`${API_URL}/${productImageId}`);
        return response.data as IProductImage;
    },
    async updateProductImage(productImageId: number, updateData: any): Promise<IProductImage> {
        const response = await myAxios.put(`${API_URL}/${productImageId}`, updateData);
        return response.data as IProductImage;
    },
    async deleteProductImage(productImageId: number): Promise<void> {
        const response = await myAxios.delete(`${API_URL}/${productImageId}`);
        console.log(response.data);
    },
};