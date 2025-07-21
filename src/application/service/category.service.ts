import ICategory from '@/domain/entities/category.entity';
import axios from 'axios';
import * as dotenv from 'dotenv';

dotenv.config();

const API_URL = `${process.env.ENDPOINT_BASE_URL}/categories`;

export const CategoryService = {
    async createCategory(categoryData: ICategory): Promise<ICategory> {
        const response = await axios.post(API_URL, categoryData);
        return response.data as ICategory;
    },
    async getCategoryById(categoryId: number): Promise<ICategory> {
        const response = await axios.get(`${API_URL}/${categoryId}`);
        return response.data as ICategory;
    },
    async updateCategory(categoryId: number, updateData: any): Promise<ICategory> {
        const response = await axios.put(`${API_URL}/${categoryId}`, updateData);
        return response.data as ICategory;
    },
    async deleteCategory(categoryId: number): Promise<void> {
        const response = await axios.delete(`${API_URL}/${categoryId}`);
        console.log(response.data);
    },
};