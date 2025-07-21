import { UserActivityService } from '../services/useractivity.service';
import {
  fetchuserActivitiesRequest,
  fetchuserActivitiesSuccess,
  fetchuserActivitiesFailure,
  addUserActivity,
  deleteUserActivity,
  updateUserActivity
} from '../reducers/useractivity.reducer';

export const createUseractivityAction = (useractivityData: any) => async (dispatch: any) => {
  dispatch(fetchuserActivitiesRequest());
  try {
    const newUseractivity = await UserActivityService.createUserActivity(useractivityData);
    dispatch(addUserActivity(newUseractivity));
  } catch (error: any) {
    dispatch(fetchuserActivitiesFailure(error.message));
  }
};

export const removeUseractivityAction = (useractivityId: number) => async (dispatch: any) => {
  dispatch(fetchuserActivitiesRequest());
  try {
    await UserActivityService.deleteUserActivity(useractivityId);
    dispatch(deleteUserActivity(useractivityId));
  } catch (error: any) {
    dispatch(fetchuserActivitiesFailure(error.message));
  }
};

export const updateUseractivityAction = (useractivityId: number, updateData: any) => async (dispatch: any) => {
  dispatch(fetchuserActivitiesRequest());
  try {
    const updatedUseractivity = await UserActivityService.updateUserActivity(useractivityId, updateData);
    dispatch(updateUserActivity(updatedUseractivity));
  } catch (error: any) {
    dispatch(fetchuserActivitiesFailure(error.message));
  }
};
