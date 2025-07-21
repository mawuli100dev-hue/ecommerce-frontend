import { PromotionService } from '../services/promotion.service';
import {
  fetchPromotionsRequest,
  fetchPromotionsSuccess,
  fetchPromotionsFailure,
  addPromotion,
  updatePromotion,
  deletePromotion,
} from '../reducers/promotion.reducer';

export const createPromotionAction = (promotionData: any) => async (dispatch: any) => {
  dispatch(fetchPromotionsRequest());
  try {
    const newPromotion = await PromotionService.createPromotion(promotionData);
    dispatch(addPromotion(newPromotion));
  } catch (error: any) {
    dispatch(fetchPromotionsFailure(error.message));
  }
};

export const removePromotionAction = (promotionId: number) => async (dispatch: any) => {
  dispatch(fetchPromotionsRequest());
  try {
    await PromotionService.deletePromotion(promotionId);
    dispatch(deletePromotion(promotionId));
  } catch (error: any) {
    dispatch(fetchPromotionsFailure(error.message));
  }
};

export const updatePromotionAction = (promotionId: number, updateData: any) => async (dispatch: any) => {
  dispatch(fetchPromotionsRequest());
  try {
    const updatedPromotion = await PromotionService.updatePromotion(promotionId, updateData);
    dispatch(updatePromotion(updatedPromotion));
  } catch (error: any) {
    dispatch(fetchPromotionsFailure(error.message));
  }
};
