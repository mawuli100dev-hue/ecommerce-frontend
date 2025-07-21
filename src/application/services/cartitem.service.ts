
import { ICartItem } from '@/domain/entities/cartItem.entity';
import { myAxios } from '../conf/axios.conf';
import { handleApiResponse } from '../helpers/apiResponseHelper';

const API_URL = `/cartitems`;

export const CartItemService = {
    async createCartItem(cartItemData: ICartItem): Promise<ICartItem> {
        try {
            const response = await myAxios.post(API_URL, cartItemData);
            return handleApiResponse<ICartItem>(response, 'élément de panier');
        } catch (error) {
            throw error;
        }
    },
    async getCartItemById(cartItemId: number): Promise<ICartItem> {
        try {
            const response = await myAxios.get(`${API_URL}/${cartItemId}`);
            return handleApiResponse<ICartItem>(response, 'élément de panier', { id: cartItemId });
        } catch (error) {
            throw error;
        }
    },
    async updateCartItem(cartItemId: number, updateData: any): Promise<ICartItem> {
        try {
            const response = await myAxios.put(`${API_URL}/${cartItemId}`, updateData);
            return handleApiResponse<ICartItem>(response, 'élément de panier', { id: cartItemId });
        } catch (error) {
            throw error;
        }
    },
    async deleteCartItem(cartItemId: number): Promise<void> {
        try {
            const response = await myAxios.delete(`${API_URL}/${cartItemId}`);
            handleApiResponse<void>(response, 'élément de panier', { id: cartItemId });
        } catch (error) {
            throw error;
        }
    },
};  