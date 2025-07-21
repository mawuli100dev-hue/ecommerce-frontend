import { INotification } from '@/domain/entities/notification.entity';
import { myAxios } from '../conf/axios.conf';


const API_URL = `/notifications`;

export const NotificationService = {
    async createNotification(notificationData: INotification): Promise<INotification> {
        const response = await myAxios.post(API_URL, notificationData);
        return response.data as INotification;
    },
    async getNotificationById(notificationId: number): Promise<INotification> {
        const response = await myAxios.get(`${API_URL}/${notificationId}`);
        return response.data as INotification;
    },
    async updateNotification(notificationId: number, updateData: any): Promise<INotification> {
        const response = await myAxios.put(`${API_URL}/${notificationId}`, updateData);
        return response.data as INotification;
    },
    async deleteNotification(notificationId: number): Promise<void> {
        const response = await myAxios.delete(`${API_URL}/${notificationId}`);
        console.log(response.data);
    },
};