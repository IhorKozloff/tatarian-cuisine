import bcrypt from "bcryptjs";

export const saltAndHashPassword = async (password: string): Promise<string> => {
    const salt = 10;
    const result = await bcrypt.hash(password, salt);
    return result;
}