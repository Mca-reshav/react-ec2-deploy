import { createContext, useContext, useState } from "react"
import { AuthService, type IAuthLogin, type IAuthRegister } from "../services/AuthService"

interface AuthContextType {
    user: any;
    register: (payload: IAuthRegister) => Promise<any>;
    login: (payload: IAuthLogin) => Promise<any>;
    logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)
export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState<any>()

    const register = async (payload: IAuthRegister) => {
        const response = await AuthService.register(payload);
        if (response.success) setUser(response.data)
        return response
    }

    const login = async (payload: IAuthLogin) => {
        const response = await AuthService.login(payload);
        if (response.success) setUser(response.data)
        return response
    }

    const logout = () => setUser(null)
    return (
        <AuthContext.Provider value={{user, register, login, logout}}>
            {children}
        </AuthContext.Provider>
    )
}

export const useAuth = () => useContext(AuthContext)