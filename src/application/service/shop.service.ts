import IShop from '@/domain/entities/shop.entity';
import { myAxios } from '../conf/axios.conf';


const API_URL = `/shops`;

export const ShopService = {
    async createShop(shopData: IShop): Promise<IShop> {
        const response = await myAxios.post(API_URL, shopData);
        return response.data as IShop;
    },
    async getShopById(shopId: number): Promise<IShop> {
        const response = await myAxios.get(`${API_URL}/${shopId}`);
        return response.data as IShop;
    },
    async updateShop(shopId: number, updateData: any): Promise<IShop> {
        const response = await myAxios.put(`${API_URL}/${shopId}`, updateData);
        return response.data as IShop;
    },
    async deleteShop(shopId: number): Promise<void> {
        const response = await myAxios.delete(`${API_URL}/${shopId}`);
        console.log(response.data);
    },
};  