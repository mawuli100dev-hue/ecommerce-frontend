import ITicket from '@/domain/entities/ticket.entity';
import axios from 'axios';
import * as dotenv from 'dotenv';

dotenv.config();

const API_URL = `${process.env.ENDPOINT_BASE_URL}/tickets`;

export const TicketService = {
    async createTicket(ticketData: ITicket): Promise<ITicket> {
        const response = await axios.post(API_URL, ticketData);
        return response.data as ITicket;
    },
    async getTicketById(ticketId: number): Promise<ITicket> {
        const response = await axios.get(`${API_URL}/${ticketId}`);
        return response.data as ITicket;
    },
    async updateTicket(ticketId: number, updateData: any): Promise<ITicket> {
        const response = await axios.put(`${API_URL}/${ticketId}`, updateData);
        return response.data as ITicket;
    },
    async deleteTicket(ticketId: number): Promise<void> {
        const response = await axios.delete(`${API_URL}/${ticketId}`);
        console.log(response.data);
    },
};