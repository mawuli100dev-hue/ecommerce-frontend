import ITicket from '@/domain/entities/ticket.entity';
import { myAxios } from '../conf/axios.conf';


const API_URL = `/tickets`;

export const TicketService = {
    async createTicket(ticketData: ITicket): Promise<ITicket> {
        const response = await myAxios.post(API_URL, ticketData);
        return response.data as ITicket;
    },
    async getTicketById(ticketId: number): Promise<ITicket> {
        const response = await myAxios.get(`${API_URL}/${ticketId}`);
        return response.data as ITicket;
    },
    async updateTicket(ticketId: number, updateData: any): Promise<ITicket> {
        const response = await myAxios.put(`${API_URL}/${ticketId}`, updateData);
        return response.data as ITicket;
    },
    async deleteTicket(ticketId: number): Promise<void> {
        const response = await myAxios.delete(`${API_URL}/${ticketId}`);
        console.log(response.data);
    },
};