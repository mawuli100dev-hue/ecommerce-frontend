import { AuditLogService } from '../services/auditlog.service';
import {
  fetchAuditLogsRequest,
  fetchAuditLogsSuccess,
  fetchAuditLogsFailure,
  addAuditLog,
  updateAuditLog,
  deleteAuditLog,
} from '../reducers/auditlog.reducer';

export const createAuditlogAction = (auditlogData: any) => async (dispatch: any) => {
  dispatch(fetchAuditLogsRequest());
  try {
    const newAuditlog = await AuditLogService.createAuditLog(auditlogData);
    dispatch(addAuditLog(newAuditlog));
  } catch (error: any) {
    dispatch(fetchAuditLogsFailure(error.message));
  }
};

export const removeAuditlogAction = (auditlogId: number) => async (dispatch: any) => {
  dispatch(fetchAuditLogsRequest());
  try {
    await AuditLogService.deleteAuditLog(auditlogId);
    dispatch(deleteAuditLog(auditlogId));
  } catch (error: any) {
    dispatch(fetchAuditLogsFailure(error.message));
  }
};

export const updateAuditlogAction = (auditlogId: number, updateData: any) => async (dispatch: any) => {
  dispatch(fetchAuditLogsRequest());
  try {
    const updatedAuditlog = await AuditLogService.updateAuditLog(auditlogId, updateData);
    dispatch(updateAuditLog(updatedAuditlog));
  } catch (error: any) {
    dispatch(fetchAuditLogsFailure(error.message));
  }
};
