import { TicketService } from '../services/ticket.service';
import {
  fetchTicketsRequest,
  fetchTicketsSuccess,
  fetchTicketsFailure,
  addTicket,
  updateTicket,
  deleteTicket,
} from '../reducers/ticket.reducer';

export const createTicketAction = (ticketData: any) => async (dispatch: any) => {
  dispatch(fetchTicketsRequest());
  try {
    const newTicket = await TicketService.createTicket(ticketData);
    dispatch(addTicket(newTicket));
  } catch (error: any) {
    dispatch(fetchTicketsFailure(error.message));
  }
};

export const removeTicketAction = (ticketId: number) => async (dispatch: any) => {
  dispatch(fetchTicketsRequest());
  try {
    await TicketService.deleteTicket(ticketId);
    dispatch(deleteTicket(ticketId));
  } catch (error: any) {
    dispatch(fetchTicketsFailure(error.message));
  }
};

export const updateTicketAction = (ticketId: number, updateData: any) => async (dispatch: any) => {
  dispatch(fetchTicketsRequest());
  try {
    const updatedTicket = await TicketService.updateTicket(ticketId, updateData);
    dispatch(updateTicket(updatedTicket));
  } catch (error: any) {
    dispatch(fetchTicketsFailure(error.message));
  }
};
