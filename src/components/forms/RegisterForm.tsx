"use client"

import { registerNewUser } from "@/actions/register"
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
import { IRegisterForm } from "@/types/FormTypes"
import { useState } from "react"

const fieldSet: {
  fieldId: keyof IRegisterForm;
  fieldName: keyof IRegisterForm;
  fieldType: string;
  fieldLabel: string;
  fieldPlaceholder: string;
}[] = [
    { fieldId: 'name', fieldName: 'name', fieldType: 'text', fieldLabel: 'Name', fieldPlaceholder: 'John Doe' },
    { fieldId: 'email', fieldName: 'email', fieldType: 'email', fieldLabel: 'Email', fieldPlaceholder: 'm@example.com' },
    { fieldId: 'password', fieldName: 'password', fieldType: 'password', fieldLabel: 'Password', fieldPlaceholder: '' },
  ]
interface IProps {
  onClose: () => void;
}
export function RegisterForm({ onClose }: IProps) {
  const [registerData, setRegisterData] = useState<IRegisterForm>({
    name: '',
    email: '',
    password: ''
  });

  const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log(registerData);
    const result = await registerNewUser(registerData);
    if (result) {
      onClose();
    };
  };

  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>Create your account</CardTitle>
        <CardDescription>
          Enter your name, email and password below to create your account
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
                    value={registerData[item.fieldName]}
                    onChange={(e) => {
                      setRegisterData(prev => ({ ...prev, [item.fieldName]: e.target.value }))
                    }}
                  />
                </div>
              )
            })}
          </div>
          <CardFooter className="flex-col gap-2">
            <Button type="submit" className="w-full">
              Sign Up
            </Button>
          </CardFooter>
        </form>
      </CardContent>
    </Card>
  )
}
