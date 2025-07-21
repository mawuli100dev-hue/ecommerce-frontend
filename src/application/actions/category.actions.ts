import { CategoryService } from '../services/category.service';
import {
  fetchcategoriesRequest,
  fetchcategoriesSuccess,
  fetchcategoriesFailure,
  addCategory,
  updateCategory,
  deleteCategory,
} from '../reducers/category.reducer';

export const createCategoryAction = (categoryData: any) => async (dispatch: any) => {
  dispatch(fetchcategoriesRequest());
  try {
    const newCategory = await CategoryService.createCategory(categoryData);
    dispatch(addCategory(newCategory));
  } catch (error: any) {
    dispatch(fetchcategoriesFailure(error.message));
  }
};

export const removeCategoryAction = (categoryId: number) => async (dispatch: any) => {
  dispatch(fetchcategoriesRequest());
  try {
    await CategoryService.deleteCategory(categoryId);
    dispatch(deleteCategory(categoryId));
  } catch (error: any) {
    dispatch(fetchcategoriesFailure(error.message));
  }
};

export const updateCategoryAction = (categoryId: number, updateData: any) => async (dispatch: any) => {
  dispatch(fetchcategoriesRequest());
  try {
    const updatedCategory = await CategoryService.updateCategory(categoryId, updateData);
    dispatch(updateCategory(updatedCategory));
  } catch (error: any) {
    dispatch(fetchcategoriesFailure(error.message));
  }
};
