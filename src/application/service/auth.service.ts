import { myAxios } from '../conf/axios.conf';


const API_URL = `/auth`;

export const AuthService = {

    async login(credentials: { email: string; password: string }): Promise<any> {
        const response = await myAxios.post(`${API_URL}/login`, credentials);
        return response.data;
    },

    async googleAuth(): Promise<any> {
        const response = await myAxios.get(`${API_URL}/google`);
        return response.data;
    },

    async protectedRoute(): Promise<void> {

    },
};