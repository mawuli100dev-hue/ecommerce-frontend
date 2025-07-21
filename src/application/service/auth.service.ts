import axios from "axios";
import dotenv from "dotenv";



dotenv.config();

const API_URL = `${process.env.ENDPOINT_BASE_URL}/auth`;

export const AuthService = {

    async login(credentials: { email: string; password: string }): Promise<any> {
        const response = await axios.post(`${API_URL}/login`, credentials);
        return response.data;
    },

    async googleAuth(): Promise<any> {
        const response = await axios.get(`${API_URL}/google`);
        return response.data;
    },

    async protectedRoute(): Promise<void> {

    },
}; 