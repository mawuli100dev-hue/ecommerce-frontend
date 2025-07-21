import IAddress from '@/domain/entities/address.entity';
import { myAxios } from '../conf/axios.conf';


const API_URL = `/addresses`;


export const AddressService = {
    async createAddress(addressData: IAddress): Promise<IAddress> {
        const response = await myAxios.post(API_URL, addressData);
        return response.data as IAddress;
    },

    async getAddressById(addressId: number): Promise<IAddress> {
        const response = await myAxios.get(`${API_URL}/${addressId}`);
        return response.data as IAddress;
    },

    async updateAddress(addressId: number, updateData: any): Promise<IAddress> {
        const response = await myAxios.put(`${API_URL}/${addressId}`, updateData);
        return response.data as IAddress;
    },

    async deleteAddress(addressId: number): Promise<void> {
        const response = await myAxios.delete(`${API_URL}/${addressId}`);
        console.log(response.data);
    },
};

