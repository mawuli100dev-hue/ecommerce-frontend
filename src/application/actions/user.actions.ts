
import IUser from '@/domain/entities/user.entity';
import { fetchUserRequest, fetchUserSuccess, fetchUserFailure, resetUser } from '../reducers/user.reducer';
import { UserService } from '../services/user.service';

export const fetchUser = (userId: number) => async (dispatch: any) => {
    dispatch(fetchUserRequest());
    try {
        const user = await UserService.getUserById(userId);
        dispatch(fetchUserSuccess(user));
    } catch (error: any) {
        dispatch(fetchUserFailure(error.message));
    }
};

export const createUser = (userData: IUser) => async (dispatch: any) => {
    dispatch(fetchUserRequest());
    try {
        const newUser = await UserService.createUser(userData);
        dispatch(fetchUserSuccess(newUser));
    } catch (error: any) {
        dispatch(fetchUserFailure(error.message));
    }
};

export const updateUser = (userId: number, updateData: any) => async (dispatch: any) => {
    dispatch(fetchUserRequest());
    try {
        const updatedUser = await UserService.updateUser(userId, updateData);
        dispatch(fetchUserSuccess(updatedUser));
    } catch (error: any) {
        dispatch(fetchUserFailure(error.message));
    }
};

export const deleteUser = (userId: number) => async (dispatch: any) => {
    dispatch(fetchUserRequest());
    try {
        await UserService.deleteUser(userId);
        dispatch(resetUser());
    } catch (error: any) {
        dispatch(fetchUserFailure(error.message));
    }
};

export const resetUserAction = () => (dispatch: any) => {
    dispatch(resetUser());
};
