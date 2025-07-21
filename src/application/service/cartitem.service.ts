
import { ICartItem } from '@/domain/entities/cartItem.entity';
import { myAxios } from '../conf/axios.conf';


const API_URL = `/cartitems`;

export const CartItemService = {
    async createCartItem(cartItemData: ICartItem): Promise<ICartItem> {
        const response = await myAxios.post(API_URL, cartItemData);
        return response.data as ICartItem;
    },
    async getCartItemById(cartItemId: number): Promise<ICartItem> {
        const response = await myAxios.get(`${API_URL}/${cartItemId}`);
        return response.data as ICartItem;
    },
    async updateCartItem(cartItemId: number, updateData: any): Promise<ICartItem> {
        const response = await myAxios.put(`${API_URL}/${cartItemId}`, updateData);
        return response.data as ICartItem;
    },
    async deleteCartItem(cartItemId: number): Promise<void> {
        const response = await myAxios.delete(`${API_URL}/${cartItemId}`);
        console.log(response.data);
    },
};  