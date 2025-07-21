import { VendorService } from '../services/vendor.service';
import {
  fetchVendorRequest,
  fetchVendorSuccess,
  fetchVendorFailure,
  addVendor,
  updateVendor,
  deleteVendor,
} from '../reducers/vendor.reducer';

export const createVendorAction = (vendorData: any) => async (dispatch: any) => {
  dispatch(fetchVendorRequest());
  try {
    const newVendor = await VendorService.createVendor(vendorData);
    dispatch(addVendor(newVendor));
  } catch (error: any) {
    dispatch(fetchVendorFailure(error.message));
  }
};

export const removeVendorAction = (vendorId: number) => async (dispatch: any) => {
  dispatch(fetchVendorRequest());
  try {
    await VendorService.deleteVendor(vendorId);
    dispatch(deleteVendor(vendorId));
  } catch (error: any) {
    dispatch(fetchVendorFailure(error.message));
  }
};

export const updateVendorAction = (vendorId: number, updateData: any) => async (dispatch: any) => {
  dispatch(fetchVendorRequest());
  try {
    const updatedVendor = await VendorService.updateVendor(vendorId, updateData);
    dispatch(updateVendor(updatedVendor));
  } catch (error: any) {
    dispatch(fetchVendorFailure(error.message));
  }
};
