import IAddress from '@/domain/entities/address.entity';
import { myAxios } from '../conf/axios.conf';
import { handleApiResponse } from '../helpers/apiResponseHelper';


const API_URL = `/addresses`;


export const AddressService = {
    async createAddress(addressData: IAddress): Promise<IAddress | void> {
        try {
            const response = await myAxios.post(API_URL, addressData);
            return handleApiResponse<IAddress>(response, 'adresse');
        } catch (error) {
            throw error;
        }
    },

    async getAddressById(addressId: number): Promise<IAddress> {
        try {
            const response = await myAxios.get(`${API_URL}/${addressId}`);
            return handleApiResponse<IAddress>(response, 'adresse', { id: addressId });
        } catch (error) {
            throw error;
        }
    },

    async updateAddress(addressId: number, updateData: any): Promise<IAddress> {
        try {
            const response = await myAxios.put(`${API_URL}/${addressId}`, updateData);
            return handleApiResponse<IAddress>(response, 'adresse', { id: addressId });
        } catch (error) {
            throw error;
        }
    },

    async deleteAddress(addressId: number): Promise<void> {
        try {
            const response = await myAxios.delete(`${API_URL}/${addressId}`);
            handleApiResponse<void>(response, 'adresse', { id: addressId });
        } catch (error) {
            throw error;
        }
    },
};

