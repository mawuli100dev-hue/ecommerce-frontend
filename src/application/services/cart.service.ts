import ICart from '@/domain/entities/cart.entity';
import { myAxios } from '../conf/axios.conf';
import { handleApiResponse } from '../helpers/apiResponseHelper';

const API_URL = `/carts`;

export const CartService = {
    async createCart(cartData: ICart): Promise<ICart> {
        try {
            const response = await myAxios.post(API_URL, cartData);
            return handleApiResponse<ICart>(response, 'panier');
        } catch (error) {
            throw error;
        }
    },
    async getCartById(cartId: number): Promise<ICart> {
        try {
            const response = await myAxios.get(`${API_URL}/${cartId}`);
            return handleApiResponse<ICart>(response, 'panier', { id: cartId });
        } catch (error) {
            throw error;
        }
    },
    async updateCart(cartId: number, updateData: any): Promise<ICart> {
        try {
            const response = await myAxios.put(`${API_URL}/${cartId}`, updateData);
            return handleApiResponse<ICart>(response, 'panier', { id: cartId });
        } catch (error) {
            throw error;
        }
    },
    async deleteCart(cartId: number): Promise<void> {
        try {
            const response = await myAxios.delete(`${API_URL}/${cartId}`);
            handleApiResponse<void>(response, 'panier', { id: cartId });
        } catch (error) {
            throw error;
        }
    },
};