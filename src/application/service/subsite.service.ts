import ISubsite from '@/domain/entities/subsite.entity';
import { myAxios } from '../conf/axios.conf';


const API_URL = `/subsites`;

export const SubsiteService = {
    async createSubsite(subsiteData: ISubsite): Promise<ISubsite> {
        const response = await myAxios.post(API_URL, subsiteData);
        return response.data as ISubsite;
    },
    async getSubsiteById(subsiteId: number): Promise<ISubsite> {
        const response = await myAxios.get(`${API_URL}/${subsiteId}`);
        return response.data as ISubsite;
    },
    async updateSubsite(subsiteId: number, updateData: any): Promise<ISubsite> {
        const response = await myAxios.put(`${API_URL}/${subsiteId}`, updateData);
        return response.data as ISubsite;
    },
    async deleteSubsite(subsiteId: number): Promise<void> {
        const response = await myAxios.delete(`${API_URL}/${subsiteId}`);
        console.log(response.data);
    },
};