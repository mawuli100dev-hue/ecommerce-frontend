import ISubsite from '@/domain/entities/subsite.entity';
import axios from 'axios';
import * as dotenv from 'dotenv';

dotenv.config();

const API_URL = `${process.env.ENDPOINT_BASE_URL}/subsites`;

export const SubsiteService = {
    async createSubsite(subsiteData: ISubsite): Promise<ISubsite> {
        const response = await axios.post(API_URL, subsiteData);
        return response.data as ISubsite;
    },
    async getSubsiteById(subsiteId: number): Promise<ISubsite> {
        const response = await axios.get(`${API_URL}/${subsiteId}`);
        return response.data as ISubsite;
    },
    async updateSubsite(subsiteId: number, updateData: any): Promise<ISubsite> {
        const response = await axios.put(`${API_URL}/${subsiteId}`, updateData);
        return response.data as ISubsite;
    },
    async deleteSubsite(subsiteId: number): Promise<void> {
        const response = await axios.delete(`${API_URL}/${subsiteId}`);
        console.log(response.data);
    },
};