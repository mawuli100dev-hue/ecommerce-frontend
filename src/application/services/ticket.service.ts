import ITicket from '@/domain/entities/ticket.entity';
import { myAxios } from '../conf/axios.conf';
import { handleApiResponse } from '../helpers/apiResponseHelper';

const API_URL = `/tickets`;

export const TicketService = {
    async createTicket(ticketData: ITicket): Promise<ITicket> {
        try {
            const response = await myAxios.post(API_URL, ticketData);
            return handleApiResponse<ITicket>(response, 'ticket');
        } catch (error) {
            throw error;
        }
    },
    async getTicketById(ticketId: number): Promise<ITicket> {
        try {
            const response = await myAxios.get(`${API_URL}/${ticketId}`);
            return handleApiResponse<ITicket>(response, 'ticket', { id: ticketId });
        } catch (error) {
            throw error;
        }
    },
    async updateTicket(ticketId: number, updateData: any): Promise<ITicket> {
        try {
            const response = await myAxios.put(`${API_URL}/${ticketId}`, updateData);
            return handleApiResponse<ITicket>(response, 'ticket', { id: ticketId });
        } catch (error) {
            throw error;
        }
    },
    async deleteTicket(ticketId: number): Promise<void> {
        try {
            const response = await myAxios.delete(`${API_URL}/${ticketId}`);
            handleApiResponse<void>(response, 'ticket', { id: ticketId });
        } catch (error) {
            throw error;
        }
    },
};