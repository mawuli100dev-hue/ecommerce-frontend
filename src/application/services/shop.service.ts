import IShop from '@/domain/entities/shop.entity';
import { myAxios } from '../conf/axios.conf';
import { handleApiResponse } from '../helpers/apiResponseHelper';

const API_URL = `/shops`;

export const ShopService = {
    async createShop(shopData: IShop): Promise<IShop> {
        try {
            const response = await myAxios.post(API_URL, shopData);
            return handleApiResponse<IShop>(response, 'boutique');
        } catch (error) {
            throw error;
        }
    },
    async getShopById(shopId: number): Promise<IShop> {
        try {
            const response = await myAxios.get(`${API_URL}/${shopId}`);
            return handleApiResponse<IShop>(response, 'boutique', { id: shopId });
        } catch (error) {
            throw error;
        }
    },
    async updateShop(shopId: number, updateData: any): Promise<IShop> {
        try {
            const response = await myAxios.put(`${API_URL}/${shopId}`, updateData);
            return handleApiResponse<IShop>(response, 'boutique', { id: shopId });
        } catch (error) {
            throw error;
        }
    },
    async deleteShop(shopId: number): Promise<void> {
        try {
            const response = await myAxios.delete(`${API_URL}/${shopId}`);
            handleApiResponse<void>(response, 'boutique', { id: shopId });
        } catch (error) {
            throw error;
        }
    },
};  