"use server"

import { signOut } from "@/auth/auth"

export const signOutFunc = async () => {
    try {
        const result = await signOut({
            redirect: false
        })
        return result;
    } catch (e) {
        console.log('Log Out error :(');
        console.log(e)
    }
}