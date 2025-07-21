import { loginFailure, loginRequest, loginSuccess, logout } from "../reducers/auth.reducer";
import { AuthService } from "../services/auth.service";


export const loginAction = (credentials: { email: string; password: string }) => async (dispatch: any) => {
    dispatch(loginRequest());
    try {
        const user = await AuthService.login(credentials);
        dispatch(loginSuccess(user));
    } catch (error: any) {
        dispatch(loginFailure(error.message));
    }
};

export const logoutAction = () => (dispatch: any) => {
    dispatch(logout());
}; 