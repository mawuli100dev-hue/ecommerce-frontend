
import IAuditLog from '@/domain/entities/auditlog.entity';
import { myAxios } from '../conf/axios.conf';
import { create } from 'domain';


const API_URL = `/auditlogs`;

export const AuditLogService = {
    async createAuditLog(auditLogData: IAuditLog): Promise<IAuditLog> {
        const response = await myAxios.post(API_URL, auditLogData);
        return response.data as IAuditLog;
    },

    async getAuditLogById(auditLogId: number): Promise<IAuditLog> {
        const response = await myAxios.get(`${API_URL}/${auditLogId}`);
        return response.data as IAuditLog;
    },

    async updateAuditLog(auditLogId: number, updateData: any): Promise<IAuditLog> {
        const response = await myAxios.put(`${API_URL}/${auditLogId}`, updateData);
        return response.data as IAuditLog;
    },

    async deleteAuditLog(auditLogId: number): Promise<void> {
        const response = await myAxios.delete(`${API_URL}/${auditLogId}`);
        console.log(response.data);
    },
}