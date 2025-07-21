import ICategory from '@/domain/entities/category.entity';
import { myAxios } from '../conf/axios.conf';
import { handleApiResponse } from '../helpers/apiResponseHelper';

const API_URL = `/categories`;

export const CategoryService = {
    async createCategory(categoryData: ICategory): Promise<ICategory> {
        try {
            const response = await myAxios.post(API_URL, categoryData);
            return handleApiResponse<ICategory>(response, 'catégorie');
        } catch (error) {
            throw error;
        }
    },
    async getCategoryById(categoryId: number): Promise<ICategory> {
        try {
            const response = await myAxios.get(`${API_URL}/${categoryId}`);
            return handleApiResponse<ICategory>(response, 'catégorie', { id: categoryId });
        } catch (error) {
            throw error;
        }
    },
    async updateCategory(categoryId: number, updateData: any): Promise<ICategory> {
        try {
            const response = await myAxios.put(`${API_URL}/${categoryId}`, updateData);
            return handleApiResponse<ICategory>(response, 'catégorie', { id: categoryId });
        } catch (error) {
            throw error;
        }
    },
    async deleteCategory(categoryId: number): Promise<void> {
        try {
            const response = await myAxios.delete(`${API_URL}/${categoryId}`);
            handleApiResponse<void>(response, 'catégorie', { id: categoryId });
        } catch (error) {
            throw error;
        }
    },
};