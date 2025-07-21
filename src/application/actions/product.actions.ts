import { ProductService } from '../services/product.service';
import {
  fetchProductsRequest,
  fetchProductsSuccess,
  fetchProductsFailure,
  addProduct,
  updateProduct,
  deleteProduct,
} from '../reducers/product.reducer';

export const createProductAction = (productData: any) => async (dispatch: any) => {
  dispatch(fetchProductsRequest());
  try {
    const newProduct = await ProductService.createProduct(productData);
    dispatch(addProduct(newProduct));
  } catch (error: any) {
    dispatch(fetchProductsFailure(error.message));
  }
};

export const removeProductAction = (productId: number) => async (dispatch: any) => {
  dispatch(fetchProductsRequest());
  try {
    await ProductService.deleteProduct(productId);
    dispatch(deleteProduct(productId));
  } catch (error: any) {
    dispatch(fetchProductsFailure(error.message));
  }
};

export const updateProductAction = (productId: number, updateData: any) => async (dispatch: any) => {
  dispatch(fetchProductsRequest());
  try {
    const updatedProduct = await ProductService.updateProduct(productId, updateData);
    dispatch(updateProduct(updatedProduct));
  } catch (error: any) {
    dispatch(fetchProductsFailure(error.message));
  }
};
