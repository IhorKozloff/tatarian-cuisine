"use server"
import { signIn } from "@/auth/auth"

export const signInWithCredentials = async (email: string, password: string) => {
    try {
        const result = await signIn("credentials", {
            email,
            password,
            redirect: false
        })
        return result;
    } catch (e) {
        console.log('Authorization error :(');
        console.log(e)
    }
}