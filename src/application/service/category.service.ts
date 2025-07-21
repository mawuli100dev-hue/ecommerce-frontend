import ICategory from '@/domain/entities/category.entity';
import { myAxios } from '../conf/axios.conf';


const API_URL = `/categories`;

export const CategoryService = {
    async createCategory(categoryData: ICategory): Promise<ICategory> {
        const response = await myAxios.post(API_URL, categoryData);
        return response.data as ICategory;
    },
    async getCategoryById(categoryId: number): Promise<ICategory> {
        const response = await myAxios.get(`${API_URL}/${categoryId}`);
        return response.data as ICategory;
    },
    async updateCategory(categoryId: number, updateData: any): Promise<ICategory> {
        const response = await myAxios.put(`${API_URL}/${categoryId}`, updateData);
        return response.data as ICategory;
    },
    async deleteCategory(categoryId: number): Promise<void> {
        const response = await myAxios.delete(`${API_URL}/${categoryId}`);
        console.log(response.data);
    },
};