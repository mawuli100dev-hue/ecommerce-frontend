import IProductVariant from '@/domain/entities/productvariant.entity';
import { myAxios } from '../conf/axios.conf';


const API_URL = `/productvariants`;

export const ProductVariantService = {
    async createProductVariant(productVariantData: IProductVariant): Promise<IProductVariant> {
        const response = await myAxios.post(API_URL, productVariantData);
        return response.data as IProductVariant;
    },
    async getProductVariantById(productVariantId: number): Promise<IProductVariant> {
        const response = await myAxios.get(`${API_URL}/${productVariantId}`);
        return response.data as IProductVariant;
    },
    async updateProductVariant(productVariantId: number, updateData: any): Promise<IProductVariant> {
        const response = await myAxios.put(`${API_URL}/${productVariantId}`, updateData);
        return response.data as IProductVariant;
    },
    async deleteProductVariant(productVariantId: number): Promise<void> {
        const response = await myAxios.delete(`${API_URL}/${productVariantId}`);
        console.log(response.data);
    },
};