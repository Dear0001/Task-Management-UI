"use client"
import { signIn } from "next-auth/react";
import Link from "next/link";
import {useEffect, useState} from "react";
import {useRouter, useSearchParams} from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from 'zod';
import { useForm } from "react-hook-form";
import { toast } from 'react-toastify';
import LoadingButton from '@/components/ui/LoadingButton';

const Login = () => {

    const searchParam = useSearchParams();
    // console.log(searchParam)
    const errorGoogle = searchParam.get('callbackUrl');
    console.log(errorGoogle)

    useEffect(() => {
        if (errorGoogle){
            toast.error("Login with google failed. Please try again.");
        }
    }, []);

    const schema = z.object({
        email: z.string().email("Invalid email address."),
        password: z.string().min(1, "Please enter password.")
    });

    const router = useRouter();
    const [error, setError] = useState(null);
    const [loginLoading, setLoginLoading] = useState(false);
    const [googleLoading, setGoogleLoading] = useState(false);
    const { register,
        handleSubmit,
        formState: { errors }}
        = useForm({
        resolver: zodResolver(schema)
    });

    // Google login

    const handleSignIn = async (provider) => {
        setError(null);
        setGoogleLoading(true);
        try {
            const result = await signIn(provider, { redirect: false, callbackUrl: '/newfeed' });
            if (result?.error) {
                console.error('Sign in error:', result.error);
                setError('Sign in failed. Please try again or use a different account.');
                toast.error('Login with Google failed. Please try again.');
            } else {
                toast.success('Login success!');
                router.push('/newfeed');
            }
        } catch (error) {
            console.error('Unexpected error during sign in:', error);
            setError('An unexpected error occurred. Please try again later.');
            toast.error('Unexpected error during Google login.');
        } finally {
            setGoogleLoading(false);
        }
    };

    //local login
    async function handleLogin(userInfo) {
        const newUserInfo = {
            email: userInfo.email,
            password: userInfo.password
        };

        setError(null);
        setLoginLoading(true);
        try {
            const res = await signIn('credentials', {
                redirect: false,
                ...newUserInfo,
            });

            console.log("login", res);
            if (res.ok) {
                toast.success('Login success!');
                router.push("/newfeed");
            } else if (res.status === 401 || res.error) {
                setError('Login failed. Please check your password');
                toast.error('Login failed. Please check your password.');
            } else if (res.status === 404) {
                setError('Invalid, please try another password.');
                toast.error('Invalid credentials. Please try again.');
            }
        } catch (error) {
            console.error("Error logging in:", error);
            setError('An unexpected error occurred. Please try again later.');
            toast.error('Unexpected error during login.');
        } finally {
            setLoginLoading(false);
        }
    }

    return (

        <div className="relative w-full h-screen overflow-hidden">
            <div
                className="absolute right-[-130px] top-[-150px] md:right-[-150px] md:top-[-200px] w-[363px] h-[363px] shadow-circle_login_top bg-primary rounded-full"></div>
            <div
                className="absolute left-[-130px] bottom-[-150px] md:left-[-150px] md:bottom-[-200px] w-[363px] h-[363px] shadow-circle_login_bottom bg-primary rounded-full"></div>
            <div className="absolute z-20 w-full h-full md:py-[55px] md:px-[80px] py-[80px] px-[30px]">
                <div
                    className="w-full h-full bg-white bg-opacity-60 shadow-login_border rounded-[20px] p-[16px] relative">
                    <div className="w-full h-full bg-opacity-60 rounded-[20px] flex overflow-hidden">
                        <div className="w-[100%] md:w-[68%] h-full">
                            <div className="absolute z-20 left-[45px] top-[25px] flex items-center">
                                <img src="/assets/images/logo.png" alt=""/>
                                <h1 className="text-[24px] font-bold text-primary">BugZapper</h1>
                            </div>
                            <div className="relative w-full mt-6 xl:mt-0 h-full flex justify-center items-center">
                                <div
                                    className="right-[-40px] top-[80px] w-[407px] h-[512px] flex items-center justify-center">
                                    <div>
                                        <h1 className="text-sub_header_medium text-primary pb-[10px]">Welcome to
                                            BugZapper</h1>
                                        <p className="text-paragraph16_regular text-[#858080] mt-[2px]">Streamline the
                                            work efficiently</p>
                                        <LoadingButton
                                                type="button"
                                                onClick={() => handleSignIn("google")}
                                                loading={googleLoading}
                                                loadingLabel="Connecting..."
                                                disabled={loginLoading}
                                                className="w-full h-[54px] mt-[32px] bg-white border-2 border-primary rounded-[10px] border-opacity-30 text-[#858080] disabled:opacity-60"
                                            >
                                            <img src="/assets/images/Google (2).png" alt=""
                                                 className="w-[30px] h-[30px]"/>
                                            <span className="pl-5 text-paragraph16_regular">Log in with Google</span>
                                        </LoadingButton>
                                        <form onSubmit={handleSubmit(handleLogin)}
                                              className="w-full mt-3 xl:mt-[32px] md:w-[349px]">
                                            <div className="flex items-center w-full my-3 xl:my-[30px]">
                                                <div className="w-full h-0.5 bg-gray-200 dark:bg-gray-700"></div>
                                                <div className="px-5 text-center text-gray-500 dark:text-gray-400">or
                                                </div>
                                                <div className="w-full h-0.5 bg-gray-200 dark:bg-gray-700"></div>
                                            </div>
                                            <div>
                                                <input type="email" {...register("email")} id={"email"} name={"email"}
                                                       className={`w-full md:w-auto md:min-w-[349px] max-w-[286px] rounded-[10px] border-primary border-opacity-35 text-paragraph16_regular py-[16px] px-[25px] sm:px-[15px] ${errors.email ? 'border-red-500' : ''}`}
                                                       placeholder="Email"/>
                                                {errors.email &&
                                                    <p className="text-red-500 text-paragraph14_regular">{errors.email.message}</p>}
                                            </div>
                                            <div className="mb-2 xl:mb-[13px]">
                                                <input type="password" name={"password"}
                                                       id={"password"} {...register("password")}
                                                       className={`w-full md:w-auto md:min-w-[349px] max-w-[286px] rounded-[10px] border-primary border-opacity-35 text-paragraph16_regular py-[16px] px-[25px] sm:px-[15px] mt-[20px] ${errors.password ? 'border-red-500' : ''}`}
                                                       placeholder="Password"/>
                                                {error &&
                                                    <p className="text-red-500 mt-2 text-paragraph14_regular">{error}</p>}
                                                {errors.password &&
                                                    <p className="text-red-500 text-paragraph14_regular">{errors.password.message}</p>}
                                            </div>
                                            <p className="text-paragraph16_regular text-primary flex justify-end">
                                                <Link href={'/auth/forgotPassword'}>Forgot Password?</Link>
                                            </p>
                                            <div className="mb-4 xl:mb-[38px]">
                                                <LoadingButton
                                                    type="submit"
                                                    loading={loginLoading}
                                                    loadingLabel="Signing in..."
                                                    disabled={googleLoading}
                                                    className="cursor-pointer w-full py-[18px] text-paragraph16_medium bg-primary text-white rounded-[10px] mt-4 xl:mt-[36px] disabled:opacity-70"
                                                >
                                                    Login
                                                </LoadingButton>
                                            </div>
                                            <div className="justify-center w-full flex">
                                                <p className="text-placeholder_color text-paragraph16_regular">Don’t
                                                    have an account?</p>
                                                <p className="text-paragraph16_regular text-primary ml-2">
                                                    <Link href={'/auth/register'}>Register</Link>
                                                </p>
                                            </div>
                                        </form>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="hidden md:flex w-[37%] h-full justify-end">
                            <div className="bg-primary h-full w-full rounded-[20px] pt-[49px] flex items-center">
                                <img src="/assets/images/Search-rafiki 1.png" alt="" className="h-full ml-[-15.2%]"/>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Login;