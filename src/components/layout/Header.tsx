"use client"

import { cn } from '@/lib/utils';
import Image from 'next/image'
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { appConfig } from '@/config/appConfig';
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import { RegisterForm } from '../forms/RegisterForm';
import { LoginForm } from '../forms/LoginForm';
import { useState } from 'react';
import { Button } from '../ui/button';
import { signOutFunc } from '@/actions/sign-out';
import { useSession } from 'next-auth/react';
import { useAuthStore } from '@/store/auth-store';

export const Logo = () => {
    return (
        <Link href={'/'}>
            <div className='flex items-center justify-start gap-2 '>
                <Image src={'/tatar_logo_bold_v3.svg'} alt='Tatarian cuisine' width={56} height={56} priority />
                <p>{appConfig.title}</p>
            </div>
        </Link>
    );
};

export default function Header() {
    //const {data: session, status} = useSession();
    const { isAuth: isAuthorized, session, setAuthState } = useAuthStore();
    // console.log('DATA', session);
    // console.log('STATUS', status);
    const pathName = usePathname();
    const [isRegisterOpen, setIsRegisterOpen] = useState(false);
    const [isLoginOpen, setIsLoginOpen] = useState(false);
    
    const createNavItems = () => {
        return appConfig.navbarItems.map(item => {
            const isActive = pathName === item.href;
            return (
                <li key={item.href} className={cn([
                    'hover:border-b',
                    isActive ? 'text-blue-300 hover:border-blue-300' : 'hover:border-white'
                ])}>
                    <Link href={item.href}>{item.label}</Link>
                </li>
            )
        })
    };

    const handleSignOut = async () => {
        try {
            await signOutFunc();
            setAuthState('unauthenticated', null);
        } catch (e) {
            console.log(e)
        }
    };

    return (
        <div className={cn([
            "flex items-center justify-between w-full bg-black text-white px-16",
            `h-[${appConfig.layout.headerHeight}px]`
        ])}>
            <Logo />
            <ul className='flex items-center justify-center gap-8'>
                {createNavItems()}
            </ul>
            <ul className='flex items-center justify-center gap-2'>
               {!isAuthorized && <li>
                    <Dialog open={isLoginOpen} onOpenChange={setIsLoginOpen}>
                        <DialogTrigger>Log In</DialogTrigger>
                        <DialogContent>
                            <DialogHeader>
                                <DialogTitle>Fill the form to login to your account.</DialogTitle>
                            </DialogHeader>
                            <LoginForm onClose={() => setIsLoginOpen(false)}/>
                        </DialogContent>
                    </Dialog>
                </li>}
                {!isAuthorized && <li>
                    <Dialog open={isRegisterOpen} onOpenChange={setIsRegisterOpen}>
                        <DialogTrigger>Register</DialogTrigger>
                        <DialogContent>
                            <DialogHeader>
                                <DialogTitle>Fill the form to create your account.</DialogTitle>
                            </DialogHeader>
                            <RegisterForm onClose={() => setIsRegisterOpen(false)} />
                        </DialogContent>
                    </Dialog>
                </li>}
                {isAuthorized && <li>
                    <Button type="submit" className="w-full" onClick={handleSignOut}>
                        Sign Out
                    </Button>
                </li>}
            </ul>
        </div>
    )
}