import { ProductImageService } from '../services/productimage.service';
import {
  fetchProductImagesRequest,
  fetchProductImagesSuccess,
  fetchProductImagesFailure,
  addProductImage,
  updateProductImage,
  deleteProductImage,
} from '../reducers/productimage.reducer';

export const createProductimageAction = (productimageData: any) => async (dispatch: any) => {
  dispatch(fetchProductImagesRequest());
  try {
    const newProductimage = await ProductImageService.createProductImage(productimageData);
    dispatch(addProductImage(newProductimage));
  } catch (error: any) {
    dispatch(fetchProductImagesFailure(error.message));
  }
};

export const removeProductimageAction = (productimageId: number) => async (dispatch: any) => {
  dispatch(fetchProductImagesRequest());
  try {
    await ProductImageService.deleteProductImage(productimageId);
    dispatch(deleteProductImage(productimageId));
  } catch (error: any) {
    dispatch(fetchProductImagesFailure(error.message));
  }
};

export const updateProductImageAction = (productimageId: number, updateData: any) => async (dispatch: any) => {
  dispatch(fetchProductImagesRequest());
  try {
    const updatedProductimage = await ProductImageService.updateProductImage(productimageId, updateData);
    dispatch(updateProductImage(updatedProductimage));
  } catch (error: any) {
    dispatch(fetchProductImagesFailure(error.message));
  }
};
