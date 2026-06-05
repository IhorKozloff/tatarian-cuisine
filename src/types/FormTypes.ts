export interface ILoginForm {
    email: string;
    password: string;
};
export interface IRegisterForm extends ILoginForm{
    name: string;
}