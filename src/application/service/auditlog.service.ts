
import IAuditLog from '@/domain/entities/auditlog.entity';
import axios from 'axios';
import { create } from 'domain';
import * as dotenv from 'dotenv';

dotenv.config();

const API_URL = `${process.env.ENDPOINT_BASE_URL}/auditlogs`;

export const AuditLogService = {
    async createAuditLog(auditLogData: IAuditLog): Promise<IAuditLog> {
        const response = await axios.post(API_URL, auditLogData);
        return response.data as IAuditLog;
    },

    async getAuditLogById(auditLogId: number): Promise<IAuditLog> {
        const response = await axios.get(`${API_URL}/${auditLogId}`);
        return response.data as IAuditLog;
    },

    async updateAuditLog(auditLogId: number, updateData: any): Promise<IAuditLog> {
        const response = await axios.put(`${API_URL}/${auditLogId}`, updateData);
        return response.data as IAuditLog;
    },

    async deleteAuditLog(auditLogId: number): Promise<void> {
        const response = await axios.delete(`${API_URL}/${auditLogId}`);
        console.log(response.data);
    },
}