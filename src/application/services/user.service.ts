import IUser from '@/domain/entities/user.entity';
import { myAxios } from '../conf/axios.conf';
import { handleApiResponse } from '../helpers/apiResponseHelper';

const API_URL = `/users`;

export const UserService = {
    async createUser(userData: IUser): Promise<IUser> {
        try {
            const response = await myAxios.post(API_URL, userData);
            return handleApiResponse<IUser>(response, 'utilisateur');
        } catch (error) {
            throw error;
        }
    },
    async getUserById(userId: number): Promise<IUser> {
        try {
            const response = await myAxios.get(`${API_URL}/${userId}`);
            return handleApiResponse<IUser>(response, 'utilisateur', { id: userId });
        } catch (error) {
            throw error;
        }
    },
    async updateUser(userId: number, updateData: any): Promise<IUser> {
        try {
            const response = await myAxios.put(`${API_URL}/${userId}`, updateData);
            return handleApiResponse<IUser>(response, 'utilisateur', { id: userId });
        } catch (error) {
            throw error;
        }
    },
    async deleteUser(userId: number): Promise<void> {
        try {
            const response = await myAxios.delete(`${API_URL}/${userId}`);
            handleApiResponse<void>(response, 'utilisateur', { id: userId });
        } catch (error) {
            throw error;
        }
    },
};  