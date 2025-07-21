import { ProductVariantService } from '../services/productvariant.service';
import {
  fetchProductVariantsRequest,
  fetchProductVariantsSuccess,
  fetchProductVariantsFailure,
  addProductVariant,
  updateProductVariant,
  deleteProductVariant,
} from '../reducers/productvariant.reducer';

export const createProductVariantAction = (productvariantData: any) => async (dispatch: any) => {
  dispatch(fetchProductVariantsRequest());
  try {
    const newProductvariant = await ProductVariantService.createProductVariant(productvariantData);
    dispatch(addProductVariant(newProductvariant));
  } catch (error: any) {
    dispatch(fetchProductVariantsFailure(error.message));
  }
};

export const removeProductvariantAction = (productvariantId: number) => async (dispatch: any) => {
  dispatch(fetchProductVariantsRequest());
  try {
    await ProductVariantService.deleteProductVariant(productvariantId);
    dispatch(deleteProductVariant(productvariantId));
  } catch (error: any) {
    dispatch(fetchProductVariantsFailure(error.message));
  }
};

export const updateProductvariantAction = (productvariantId: number, updateData: any) => async (dispatch: any) => {
  dispatch(fetchProductVariantsRequest());
  try {
    const updatedProductvariant = await ProductVariantService.updateProductVariant(productvariantId, updateData);
    dispatch(updateProductVariant(updatedProductvariant));
  } catch (error: any) {
    dispatch(fetchProductVariantsFailure(error.message));
  }
};
