import IUser from '@/domain/entities/user.entity';
import { myAxios } from '../conf/axios.conf';


const API_URL = `/users`;

export const UserService = {
    async createUser(userData: IUser): Promise<IUser> {
        const response = await myAxios.post(API_URL, userData);
        return response.data as IUser;
    },
    async getUserById(userId: number): Promise<IUser> {
        const response = await myAxios.get(`${API_URL}/${userId}`);
        return response.data as IUser;
    },
    async updateUser(userId: number, updateData: any): Promise<IUser> {
        const response = await myAxios.put(`${API_URL}/${userId}`, updateData);
        return response.data as IUser;
    },
    async deleteUser(userId: number): Promise<void> {
        const response = await myAxios.delete(`${API_URL}/${userId}`);
        console.log(response.data);
    },
};  