import IUserActivity from '@/domain/entities/useractivity.entity';
import { myAxios } from '../conf/axios.conf';
import { handleApiResponse } from '../helpers/apiResponseHelper';

const API_URL = `/useractivities`;

export const UserActivityService = {
    async createUserActivity(userActivityData: IUserActivity): Promise<IUserActivity> {
        try {
            const response = await myAxios.post(API_URL, userActivityData);
            return handleApiResponse<IUserActivity>(response, 'activité utilisateur');
        } catch (error) {
            throw error;
        }
    },
    async getUserActivityById(userActivityId: number): Promise<IUserActivity> {
        try {
            const response = await myAxios.get(`${API_URL}/${userActivityId}`);
            return handleApiResponse<IUserActivity>(response, 'activité utilisateur', { id: userActivityId });
        } catch (error) {
            throw error;
        }
    },
    async updateUserActivity(userActivityId: number, updateData: any): Promise<IUserActivity> {
        try {
            const response = await myAxios.put(`${API_URL}/${userActivityId}`, updateData);
            return handleApiResponse<IUserActivity>(response, 'activité utilisateur', { id: userActivityId });
        } catch (error) {
            throw error;
        }
    },
    async deleteUserActivity(userActivityId: number): Promise<void> {
        try {
            const response = await myAxios.delete(`${API_URL}/${userActivityId}`);
            handleApiResponse<void>(response, 'activité utilisateur', { id: userActivityId });
        } catch (error) {
            throw error;
        }
    },
};
