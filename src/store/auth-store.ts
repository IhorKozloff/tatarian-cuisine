import { Session } from "next-auth";
import {create} from 'zustand';

type SessionStatus = 'authenticated' | 'unauthenticated' | 'loading'
interface IAuthStore {
    isAuth: boolean;
    status: SessionStatus;
    session: Session | null;
    setAuthState: (status: SessionStatus, session: Session | null) => void;
}

export const useAuthStore = create<IAuthStore>((set) => ({
    isAuth: false,
    status: 'unauthenticated',
    session: null,
    setAuthState: (status, session) => {
        return set({
            isAuth: status === 'authenticated',
            status,
            session
        })
    }
}))