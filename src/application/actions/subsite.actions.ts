import { SubsiteService } from '../services/subsite.service';
import {
  fetchSubsitesRequest,
  fetchSubsitesSuccess,
  fetchSubsitesFailure,
  addSubsite,
  updateSubsite,
  deleteSubsite,
} from '../reducers/subsite.reducer';

export const createSubsiteAction = (subsiteData: any) => async (dispatch: any) => {
  dispatch(fetchSubsitesRequest());
  try {
    const newSubsite = await SubsiteService.createSubsite(subsiteData);
    dispatch(addSubsite(newSubsite));
  } catch (error: any) {
    dispatch(fetchSubsitesFailure(error.message));
  }
};

export const removeSubsiteAction = (subsiteId: number) => async (dispatch: any) => {
  dispatch(fetchSubsitesRequest());
  try {
    await SubsiteService.deleteSubsite(subsiteId);
    dispatch(deleteSubsite(subsiteId));
  } catch (error: any) {
    dispatch(fetchSubsitesFailure(error.message));
  }
};

export const updateSubsiteAction = (subsiteId: number, updateData: any) => async (dispatch: any) => {
  dispatch(fetchSubsitesRequest());
  try {
    const updatedSubsite = await SubsiteService.updateSubsite(subsiteId, updateData);
    dispatch(updateSubsite(updatedSubsite));
  } catch (error: any) {
    dispatch(fetchSubsitesFailure(error.message));
  }
};
