import { myAxios } from '../conf/axios.conf';
import { handleApiResponse } from '../helpers/apiResponseHelper';

const API_URL = `/auth`;

export const AuthService = {
    async sign(credentials: { email: string; password: string }): Promise<any> {
        try {
            const response = await myAxios.post(`${API_URL}/signup`, credentials);
            return handleApiResponse<any>(response, 'authentification', { email: credentials.email });
        } catch (error) {
            throw error;
        }
    },
    async login(credentials: { email: string; password: string }): Promise<any> {
        try {
            const response = await myAxios.post(`${API_URL}/login`, credentials);
            return handleApiResponse<any>(response, 'authentification', { email: credentials.email });
        } catch (error) {
            throw error;
        }
    },
    async logout(): Promise<any> {
        try {
            const response = await myAxios.post(`${API_URL}/logout`);
            return handleApiResponse<any>(response, 'authentification');
        } catch (error) {
            throw error;
        }
    },
    async refresh(): Promise<any> {
        try {
            const response = await myAxios.post(`${API_URL}/refresh`);
            return handleApiResponse<any>(response, 'authentification');
        } catch (error) {
            throw error;
        }
    },
    async resetPassword(credentials: { email: string; password: string }): Promise<any> {
        try {
            const response = await myAxios.post(`${API_URL}/reset-password`, credentials);
            return handleApiResponse<any>(response, 'authentification', { email: credentials.email });
        } catch (error) {
            throw error;
        }
    },
    async googleAuth(): Promise<any> {
        try {
            const response = await myAxios.get(`${API_URL}/google`);
            return handleApiResponse<any>(response, 'authentification', { provider: 'google' });
        } catch (error) {
            throw error;
        }
    },
    async protectedRoute(): Promise<void> {
        try {
            const response = await myAxios.get(`${API_URL}/protected`);
            handleApiResponse<void>(response, 'authentification');
        } catch (error) {
            throw error;
        }
    },
};