
import { ICartItem } from '@/domain/entities/cartItem.entity';
import axios from 'axios';
import * as dotenv from 'dotenv';

dotenv.config();

const API_URL = `${process.env.ENDPOINT_BASE_URL}/cartitems`;

export const CartItemService = {
    async createCartItem(cartItemData: ICartItem): Promise<ICartItem> {
        const response = await axios.post(API_URL, cartItemData);
        return response.data as ICartItem;
    },
    async getCartItemById(cartItemId: number): Promise<ICartItem> {
        const response = await axios.get(`${API_URL}/${cartItemId}`);
        return response.data as ICartItem;
    },
    async updateCartItem(cartItemId: number, updateData: any): Promise<ICartItem> {
        const response = await axios.put(`${API_URL}/${cartItemId}`, updateData);
        return response.data as ICartItem;
    },
    async deleteCartItem(cartItemId: number): Promise<void> {
        const response = await axios.delete(`${API_URL}/${cartItemId}`);
        console.log(response.data);
    },
};  