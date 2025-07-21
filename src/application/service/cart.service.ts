import ICart from '@/domain/entities/cart.entity';
import axios from 'axios';
import * as dotenv from 'dotenv';

dotenv.config();

const API_URL = `${process.env.ENDPOINT_BASE_URL}/carts`;

export const CartService = {
    async createCart(cartData: ICart): Promise<ICart> {
        const response = await axios.post(API_URL, cartData);
        return response.data as ICart;
    },
    async getCartById(cartId: number): Promise<ICart> {
        const response = await axios.get(`${API_URL}/${cartId}`);
        return response.data as ICart;
    },
    async updateCart(cartId: number, updateData: any): Promise<ICart> {
        const response = await axios.put(`${API_URL}/${cartId}`, updateData);
        return response.data as ICart;
    },
    async deleteCart(cartId: number): Promise<void> {
        const response = await axios.delete(`${API_URL}/${cartId}`);
        console.log(response.data);
    },
};