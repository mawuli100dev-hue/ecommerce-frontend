
import IAuditLog from '@/domain/entities/auditlog.entity';
import { myAxios } from '../conf/axios.conf';
import { handleApiResponse } from '../helpers/apiResponseHelper';

const API_URL = `/auditlogs`;

export const AuditLogService = {
    async createAuditLog(auditLogData: IAuditLog): Promise<IAuditLog> {
        try {
            const response = await myAxios.post(API_URL, auditLogData);
            return handleApiResponse<IAuditLog>(response, "journal d'audit");
        } catch (error) {
            throw error;
        }
    },
    async getAuditLogById(auditLogId: number): Promise<IAuditLog> {
        try {
            const response = await myAxios.get(`${API_URL}/${auditLogId}`);
            return handleApiResponse<IAuditLog>(response, "journal d'audit", { id: auditLogId });
        } catch (error) {
            throw error;
        }
    },
    async updateAuditLog(auditLogId: number, updateData: any): Promise<IAuditLog> {
        try {
            const response = await myAxios.put(`${API_URL}/${auditLogId}`, updateData);
            return handleApiResponse<IAuditLog>(response, "journal d'audit", { id: auditLogId });
        } catch (error) {
            throw error;
        }
    },
    async deleteAuditLog(auditLogId: number): Promise<void> {
        try {
            const response = await myAxios.delete(`${API_URL}/${auditLogId}`);
            handleApiResponse<void>(response, "journal d'audit", { id: auditLogId });
        } catch (error) {
            throw error;
        }
    },
}