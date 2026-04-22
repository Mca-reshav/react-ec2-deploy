import { AuthUrl } from "../constants/AuthUrl";
import api from "../core/Api";

export interface IAuthRegister {
    username: string, email: string, password: string
}
export interface IAuthLogin {
    username: string, password: string
}
export const AuthService = {
    register: async (request: IAuthRegister) => {
        try {
            const response = api.post(AuthUrl.register, request);
            if (response) return { success: true, data: response, message: 'Registered successfully' }
            else return { success: false, message: 'Failed to register' }
        } catch (error) {
            console.log('Error on register', error)
            return { success: false, message: 'Error on register' }

        }
    },
    login: async (request: IAuthLogin) => {
        try {
            const response = api.post(AuthUrl.login, request);
            if (response) return { success: true, data: response, message: 'Logged-in successfully' }
            else return { success: false, message: 'Failed to login' }
        } catch (error) {
            console.log('Error on login', error)
            return { success: false, message: 'Error on login' }

        }
    },
}