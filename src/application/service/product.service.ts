import IProduct from '@/domain/entities/product.entity';
import { myAxios } from '../conf/axios.conf';


const API_URL = `/products`;

export const ProductService = {
    async createProduct(productData: IProduct): Promise<IProduct> {
        const response = await myAxios.post(API_URL, productData);
        return response.data as IProduct;
    },
    async getProductById(productId: number): Promise<IProduct> {
        const response = await myAxios.get(`${API_URL}/${productId}`);
        return response.data as IProduct;
    },
    async updateProduct(productId: number, updateData: any): Promise<IProduct> {
        const response = await myAxios.put(`${API_URL}/${productId}`, updateData);
        return response.data as IProduct;
    },
    async deleteProduct(productId: number): Promise<void> {
        const response = await myAxios.delete(`${API_URL}/${productId}`);
        console.log(response.data);
    },
};