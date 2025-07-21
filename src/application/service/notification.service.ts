import { INotification } from '@/domain/entities/notification.entity';
import axios from 'axios';
import * as dotenv from 'dotenv';

dotenv.config();

const API_URL = `${process.env.ENDPOINT_BASE_URL}/notifications`;

export const NotificationService = {
    async createNotification(notificationData: INotification): Promise<INotification> {
        const response = await axios.post(API_URL, notificationData);
        return response.data as INotification;
    },
    async getNotificationById(notificationId: number): Promise<INotification> {
        const response = await axios.get(`${API_URL}/${notificationId}`);
        return response.data as INotification;
    },
    async updateNotification(notificationId: number, updateData: any): Promise<INotification> {
        const response = await axios.put(`${API_URL}/${notificationId}`, updateData);
        return response.data as INotification;
    },
    async deleteNotification(notificationId: number): Promise<void> {
        const response = await axios.delete(`${API_URL}/${notificationId}`);
        console.log(response.data);
    },
};