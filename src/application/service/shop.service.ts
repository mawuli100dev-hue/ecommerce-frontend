import IShop from '@/domain/entities/shop.entity';
import axios from 'axios';
import * as dotenv from 'dotenv';

dotenv.config();

const API_URL = `${process.env.ENDPOINT_BASE_URL}/shops`;

export const ShopService = {
    async createShop(shopData: IShop): Promise<IShop> {
        const response = await axios.post(API_URL, shopData);
        return response.data as IShop;
    },
    async getShopById(shopId: number): Promise<IShop> {
        const response = await axios.get(`${API_URL}/${shopId}`);
        return response.data as IShop;
    },
    async updateShop(shopId: number, updateData: any): Promise<IShop> {
        const response = await axios.put(`${API_URL}/${shopId}`, updateData);
        return response.data as IShop;
    },
    async deleteShop(shopId: number): Promise<void> {
        const response = await axios.delete(`${API_URL}/${shopId}`);
        console.log(response.data);
    },
};  