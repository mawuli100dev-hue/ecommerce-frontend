import IUserActivity from '@/domain/entities/useractivity.entity';
import { myAxios } from '../conf/axios.conf';


const API_URL = `/useractivities`;

export const UserActivityService = {
    async createUserActivity(userActivityData: IUserActivity): Promise<IUserActivity> {
        const response = await myAxios.post(API_URL, userActivityData);
        return response.data as IUserActivity;
    },
    async getUserActivityById(userActivityId: number): Promise<IUserActivity> {
        const response = await myAxios.get(`${API_URL}/${userActivityId}`);
        return response.data as IUserActivity;
    },
    async updateUserActivity(userActivityId: number, updateData: any): Promise<IUserActivity> {
        const response = await myAxios.put(`${API_URL}/${userActivityId}`, updateData);
        return response.data as IUserActivity;
    },
    async deleteUserActivity(userActivityId: number): Promise<void> {
        const response = await myAxios.delete(`${API_URL}/${userActivityId}`);
        console.log(response.data);
    },
};