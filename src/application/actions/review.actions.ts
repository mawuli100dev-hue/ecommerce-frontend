import { ReviewService } from '../services/review.service';
import {
  fetchReviewsRequest,
  fetchReviewsSuccess,
  fetchReviewsFailure,
  addReview,
  updateReview,
  deleteReview,
} from '../reducers/review.reducer';

export const createReviewAction = (reviewData: any) => async (dispatch: any) => {
  dispatch(fetchReviewsRequest());
  try {
    const newReview = await ReviewService.createReview(reviewData);
    dispatch(addReview(newReview));
  } catch (error: any) {
    dispatch(fetchReviewsFailure(error.message));
  }
};

export const removeReviewAction = (reviewId: number) => async (dispatch: any) => {
  dispatch(fetchReviewsRequest());
  try {
    await ReviewService.deleteReview(reviewId);
    dispatch(deleteReview(reviewId));
  } catch (error: any) {
    dispatch(fetchReviewsFailure(error.message));
  }
};

export const updateReviewAction = (reviewId: number, updateData: any) => async (dispatch: any) => {
  dispatch(fetchReviewsRequest());
  try {
    const updatedReview = await ReviewService.updateReview(reviewId, updateData);
    dispatch(updateReview(updatedReview));
  } catch (error: any) {
    dispatch(fetchReviewsFailure(error.message));
  }
};
