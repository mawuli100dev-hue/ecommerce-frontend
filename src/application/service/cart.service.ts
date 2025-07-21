import ICart from '@/domain/entities/cart.entity';
import { myAxios } from '../conf/axios.conf';


const API_URL = `/carts`;

export const CartService = {
    async createCart(cartData: ICart): Promise<ICart> {
        const response = await myAxios.post(API_URL, cartData);
        return response.data as ICart;
    },
    async getCartById(cartId: number): Promise<ICart> {
        const response = await myAxios.get(`${API_URL}/${cartId}`);
        return response.data as ICart;
    },
    async updateCart(cartId: number, updateData: any): Promise<ICart> {
        const response = await myAxios.put(`${API_URL}/${cartId}`, updateData);
        return response.data as ICart;
    },
    async deleteCart(cartId: number): Promise<void> {
        const response = await myAxios.delete(`${API_URL}/${cartId}`);
        console.log(response.data);
    },
};