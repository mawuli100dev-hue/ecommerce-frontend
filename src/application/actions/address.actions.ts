import { addAddress, deleteAddress, fetchAddresssFailure, fetchAddresssRequest, updateAddress } from "../reducers/address.reducer";
import { AddressService } from "../service/address.service";




export const createAddressAction = (addressData: any) => async (dispatch: any) => {
    dispatch(fetchAddresssRequest());
    try {
      const newAddress = await AddressService.createAddress(addressData);
      dispatch(addAddress(newAddress));
    } catch (error: any) {
      dispatch(fetchAddresssFailure(error.message));
    }
};

export const removeAddressAction = (addressId: number) => async (dispatch: any) => { 
    dispatch(fetchAddresssRequest());
    try {
      await AddressService.deleteAddress(addressId);
      dispatch(deleteAddress(addressId));
    } catch (error: any) {
      dispatch(fetchAddresssFailure(error.message));
    }
};

export const updateAddressAction = (addressId: number, updateData: any) => async (dispatch: any) => {
    dispatch(fetchAddresssRequest());
    try {
      const updatedAddress = await AddressService.updateAddress(addressId, updateData);
      dispatch(updateAddress(updatedAddress));
    } catch (error: any) {
      dispatch(fetchAddresssFailure(error.message));
    }
};


export const getAdressByIdAction = (addressId: number) => async (dispatch: any) => {
    dispatch(fetchAddresssRequest());
    try {
      const address = await AddressService.getAddressById(addressId);
      dispatch(updateAddress(address));
    } catch (error: any) {
      dispatch(fetchAddresssFailure(error.message));
    }
};