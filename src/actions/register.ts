"use server"

import { prisma } from "@/lib/prisma"
import { IRegisterForm } from "@/types/FormTypes"
import { saltAndHashPassword } from "@/utils/password"

export const registerNewUser = async (data: IRegisterForm) => {
    try {
        const existingUser = await prisma.user.findUnique({
            where: {
                email: data.email
            }
        });
        
        if (existingUser) {
            return {error: 'User with this email is exist'}
        }
        const hashedPassword = await saltAndHashPassword(data.password);
        const user = await prisma.user.create({
            data: {
                email: data.email,
                password: hashedPassword,
                name: data.name
            }
        })
        return user
    } catch (e) {
        console.log('1 Register Error')
        console.log('2', e)
    }

}