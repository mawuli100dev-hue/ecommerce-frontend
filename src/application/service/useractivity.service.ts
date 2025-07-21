import IUserActivity from '@/domain/entities/useractivity.entity';
import axios from 'axios';
import * as dotenv from 'dotenv';

dotenv.config();

const API_URL = `${process.env.ENDPOINT_BASE_URL}/useractivities`;

export const UserActivityService = {
    async createUserActivity(userActivityData: IUserActivity): Promise<IUserActivity> {
        const response = await axios.post(API_URL, userActivityData);
        return response.data as IUserActivity;
    },
    async getUserActivityById(userActivityId: number): Promise<IUserActivity> {
        const response = await axios.get(`${API_URL}/${userActivityId}`);
        return response.data as IUserActivity;
    },
    async updateUserActivity(userActivityId: number, updateData: any): Promise<IUserActivity> {
        const response = await axios.put(`${API_URL}/${userActivityId}`, updateData);
        return response.data as IUserActivity;
    },
    async deleteUserActivity(userActivityId: number): Promise<void> {
        const response = await axios.delete(`${API_URL}/${userActivityId}`);
        console.log(response.data);
    },
};