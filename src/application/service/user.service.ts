import IUser from '@/domain/entities/user.entity';
import axios from 'axios';
import * as dotenv from 'dotenv';

dotenv.config();

const API_URL = `${process.env.ENDPOINT_BASE_URL}/users`;

export const UserService = {
    async createUser(userData: IUser): Promise<IUser> {
        const response = await axios.post(API_URL, userData);
        return response.data as IUser;
    },
    async getUserById(userId: number): Promise<IUser> {
        const response = await axios.get(`${API_URL}/${userId}`);
        return response.data as IUser;
    },
    async updateUser(userId: number, updateData: any): Promise<IUser> {
        const response = await axios.put(`${API_URL}/${userId}`, updateData);
        return response.data as IUser;
    },
    async deleteUser(userId: number): Promise<void> {
        const response = await axios.delete(`${API_URL}/${userId}`);
        console.log(response.data);
    },
};  