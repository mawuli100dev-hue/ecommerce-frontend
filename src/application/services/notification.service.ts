import { INotification } from '@/domain/entities/notification.entity';
import { myAxios } from '../conf/axios.conf';
import { handleApiResponse } from '../helpers/apiResponseHelper';

const API_URL = `/notifications`;

export const NotificationService = {
    async createNotification(notificationData: INotification): Promise<INotification> {
        try {
            const response = await myAxios.post(API_URL, notificationData);
            return handleApiResponse<INotification>(response, 'notification');
        } catch (error) {
            throw error;
        }
    },
    async getNotificationById(notificationId: number): Promise<INotification> {
        try {
            const response = await myAxios.get(`${API_URL}/${notificationId}`);
            return handleApiResponse<INotification>(response, 'notification', { id: notificationId });
        } catch (error) {
            throw error;
        }
    },
    async updateNotification(notificationId: number, updateData: any): Promise<INotification> {
        try {
            const response = await myAxios.put(`${API_URL}/${notificationId}`, updateData);
            return handleApiResponse<INotification>(response, 'notification', { id: notificationId });
        } catch (error) {
            throw error;
        }
    },
    async deleteNotification(notificationId: number): Promise<void> {
        try {
            const response = await myAxios.delete(`${API_URL}/${notificationId}`);
            handleApiResponse<void>(response, 'notification', { id: notificationId });
        } catch (error) {
            throw error;
        }
    },
};