import IAddress from '@/domain/entities/address.entity';
import axios from 'axios';
import * as dotenv from 'dotenv';

dotenv.config();

const API_URL = `${process.env.ENDPOINT_BASE_URL}/addresses`;


export const AddressService = {
    async createAddress(addressData: IAddress): Promise<IAddress> {
        const response = await axios.post(API_URL, addressData);
        return response.data as IAddress;
    },

    async getAddressById(addressId: number): Promise<IAddress> {
        const response = await axios.get(`${API_URL}/${addressId}`);
        return response.data as IAddress;
    },

    async updateAddress(addressId: number, updateData: any): Promise<IAddress> {
        const response = await axios.put(`${API_URL}/${addressId}`, updateData);
        return response.data as IAddress;
    },

    async deleteAddress(addressId: number): Promise<void> {
        const response = await axios.delete(`${API_URL}/${addressId}`);
        console.log(response.data);
    },
};

