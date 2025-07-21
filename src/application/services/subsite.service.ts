import ISubsite from '@/domain/entities/subsite.entity';
import { myAxios } from '../conf/axios.conf';
import { handleApiResponse } from '../helpers/apiResponseHelper';

const API_URL = `/subsites`;

export const SubsiteService = {
    async createSubsite(subsiteData: ISubsite): Promise<ISubsite> {
        try {
            const response = await myAxios.post(API_URL, subsiteData);
            return handleApiResponse<ISubsite>(response, 'sous-site');
        } catch (error) {
            throw error;
        }
    },
    async getSubsiteById(subsiteId: number): Promise<ISubsite> {
        try {
            const response = await myAxios.get(`${API_URL}/${subsiteId}`);
            return handleApiResponse<ISubsite>(response, 'sous-site', { id: subsiteId });
        } catch (error) {
            throw error;
        }
    },
    async updateSubsite(subsiteId: number, updateData: any): Promise<ISubsite> {
        try {
            const response = await myAxios.put(`${API_URL}/${subsiteId}`, updateData);
            return handleApiResponse<ISubsite>(response, 'sous-site', { id: subsiteId });
        } catch (error) {
            throw error;
        }
    },
    async deleteSubsite(subsiteId: number): Promise<void> {
        try {
            const response = await myAxios.delete(`${API_URL}/${subsiteId}`);
            handleApiResponse<void>(response, 'sous-site', { id: subsiteId });
        } catch (error) {
            throw error;
        }
    },
};