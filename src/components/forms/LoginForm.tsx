"use client"

import { signInWithCredentials } from "@/actions/sign-in"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { ILoginForm, IRegisterForm } from "@/types/FormTypes"
import { useState } from "react"

const fieldSet: {
  fieldId: keyof ILoginForm;
  fieldName: keyof ILoginForm;
  fieldType: string;
  fieldLabel: string;
  fieldPlaceholder: string;
}[] = [
    { fieldId: 'email', fieldName: 'email', fieldType: 'email', fieldLabel: 'Email', fieldPlaceholder: 'm@example.com' },
    { fieldId: 'password', fieldName: 'password', fieldType: 'password', fieldLabel: 'Password', fieldPlaceholder: '' },
  ]

interface IProps {
  onClose: () => void;
}
export function LoginForm({ onClose }: IProps) {
  const [loginData, setLoginData] = useState<ILoginForm>({
    email: '',
    password: ''
  });

  const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log(loginData);
    const result = await signInWithCredentials(loginData.email, loginData.password);
    if (result) {
      window.location.reload();
    }
    console.log(result)
  };

  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>Login to your account</CardTitle>
        <CardDescription>
          Enter your email and password below to login to your account
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit}>
          <div className="flex flex-col gap-6">
            {fieldSet.map(item => {
              return (
                <div key={item.fieldId} className="grid gap-2">
                  <Label htmlFor="email">{item.fieldLabel}</Label>
                  <Input
                    id={item.fieldId}
                    type={item.fieldType}
                    placeholder={item.fieldPlaceholder}
                    required
                    value={loginData[item.fieldName]}
                    onChange={(e) => {
                      setLoginData(prev => ({ ...prev, [item.fieldName]: e.target.value }))
                    }}
                  />
                </div>
              )
            })}
          </div>
          <CardFooter className="flex-col gap-2">
            <Button type="submit" className="w-full">
              Sign In
            </Button>
          </CardFooter>
        </form>
      </CardContent>
    </Card>
  )
}
