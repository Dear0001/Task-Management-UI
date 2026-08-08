'use client';
import Link from 'next/link';
import React, { useEffect, useState } from 'react';
import Menu from '@/components/Menu';
import { forgetPassword } from '@/service/authService';
import LoadingButton from '@/components/ui/LoadingButton';
import { z } from 'zod';
import { useRouter } from 'next/navigation';
 
function NewPassword() {
    const [otp, setOtp] = useState('');
    const [email, setEmail] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [passwordError, setPasswordError] = useState(false);
    const [errConfirmPassword, setErrConfirmPassword] = useState('');
    const [error, setError] = useState('');
    const [errorCon, setErrorCon] = useState('');
    const [errNewPassword, setErrNewPassword] = useState('');
    const [submitting, setSubmitting] = useState(false);

    const router = useRouter();

    useEffect(() => {
        const urlParams = new URLSearchParams(window.location.search);
        const otpFromQuery = urlParams.get('otp');
        const emailFromQuery = urlParams.get('email');

        if (otpFromQuery && emailFromQuery) {
            const otpCode = otpFromQuery.split(',').join('');
            console.log('otp code is ' + otpCode);

            setOtp(otpCode);
            setEmail(emailFromQuery);
        } else {
            router.push('/auth/verify');
        }
    }, [router]);

    const handleSubmit = async (event) => {
        event.preventDefault();
        setErrorCon('');
        setError('');
        setPasswordError(false);
        setErrNewPassword('');
        setErrConfirmPassword('');

        // Validation schema
        const schema = z.object({
            password: z.string()
                .min(8, "Password must be at least 8 characters")
                .regex(/(?=.*[a-z])/, "Password must contain at least one lowercase letter")
                .regex(/(?=.*[A-Z])/, "Password must contain at least one uppercase letter")
                .regex(/(?=.*\d)/, "Password must contain at least one number")
                .regex(/(?=.*[@$!%*?&])/, "Password must contain at least one special character")
        });

        if (newPassword.trim() === '' && confirmPassword.trim() === '') {
            setPasswordError(true);
            setErrNewPassword('Password cannot be empty');
            setErrConfirmPassword('Password cannot be empty');
            return;
        }

        if (newPassword.trim() === '') {
            setPasswordError(true);
            setErrNewPassword('Password cannot be empty');
            return;
        }

        if (confirmPassword.trim() === '') {
            setPasswordError(true);
            setErrConfirmPassword('Password cannot be empty');
            return;
        }

        if (newPassword !== confirmPassword) {
            setErrorCon('Confirm Password does not match');
            setPasswordError(true)
            return;
        }

        try {
            schema.parse({ password: newPassword });
        } catch (err) {
            setPasswordError(true);
            setErrNewPassword(err.errors[0].message);
            return;
        }


        setSubmitting(true);
        try {
            const response = await forgetPassword(email, otp, newPassword, confirmPassword);
            console.log("the otp code is : " + otp);
            console.log(response);
            if (response.code === 200) {
                console.log('Password reset successful');
                router.push('/auth/login');
            } else {
                console.error('Password reset failed:', response.message);
                setError(response.message);
            }
        } catch (error) {
            console.error('Password reset failed:', error.message);
            setError(error.message);
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <main>
            <div className="">
                <div className="relative w-screen h-screen overflow-hidden bg-white">
                    <div className="absolute z-20 w-full h-full md:py-[55px] md:px-[80px] py-[100px] px-[30px]">
                        <div className="w-full h-full bg-white bg-opacity-60 shadow-login_border rounded-[20px] p-[16px] relative">
                            <div className="w-full h-full bg-opacity-60 rounded-[20px] flex overflow-hidden">
                                <div className="w-full xl:w-[68%] h-full">
                                    <div className="absolute z-20 left-[45px] top-[25px] flex items-center">
                                        <img src="../assets/images/logo.png" alt="Logo" />
                                        <h1 className="text-[24px] font-bold text-primary">BugZapper</h1>
                                    </div>
                                    <div className="-z-0 relative w-full h-full flex justify-center items-center">
                                        <div className="xl:right-[-40px] top-[80px] w-full xl:w-[407px] h-[512px] flex items-center justify-center">
                                            <div className="w-full">
                                                <h1 className="text-sub_header_medium text-primary pb-[10px]">Reset Password</h1>
                                                <p className="text-paragraph16_regular text-[#858080] mt-[2px] pb-2 pt-3">Set the new password for your account</p>
                                                <form onSubmit={handleSubmit} className="w-full xl:w-[349px] mt-[30px]">
                                                    <p className="text-paragraph16_regular text-[#858080] mt-[2px]">New Password</p>
                                                    <input
                                                        type="password"
                                                        value={newPassword}
                                                        onChange={(e) => {
                                                            setNewPassword(e.target.value);
                                                            setPasswordError(false);
                                                        }}
                                                        className={`${(passwordError && errNewPassword) ? 'border-red-600 border-2 border-opacity-100' : ''} w-full rounded-[10px] border-primary border-opacity-35 text-paragraph16_regular py-[16px] px-[25px] mt-[10px]`}
                                                        placeholder="New password"
                                                    />
                                                    {passwordError && errNewPassword &&
                                                        <p className='text-xs text-red-600 mt-1'>{errNewPassword}</p>
                                                    }

                                                    <p className="text-paragraph16_regular text-[#858080] mt-8">Confirm Password</p>
                                                    <input
                                                        type="password"
                                                        value={confirmPassword}
                                                        onChange={(e) => {
                                                            setConfirmPassword(e.target.value);
                                                            setPasswordError(false);
                                                        }}
                                                        className={` ${(passwordError && errorCon) || (passwordError && errConfirmPassword) ? 'border-red-600 border-2 border-opacity-100' : ''} w-full rounded-[10px] border-primary border-opacity-35 text-paragraph16_regular py-[16px] px-[25px] mt-[10px]`}
                                                        placeholder="Confirm password"
                                                    />
                                                    {passwordError && errConfirmPassword &&
                                                        <p className='text-xs text-red-600 mt-1'>{errConfirmPassword}</p>
                                                    }
                                                    {errorCon &&
                                                        <p className='text-xs text-red-600 mt-1'>{errorCon}</p>
                                                    }
                                                    <LoadingButton
                                                        type="submit"
                                                        loading={submitting}
                                                        loadingLabel="Saving..."
                                                        className="cursor-pointer w-full py-[18px] text-paragraph16_medium bg-primary text-white rounded-[10px] mt-10 mb-[10px] disabled:opacity-70"
                                                    >
                                                        Reset Password
                                                    </LoadingButton>
                                                </form>
                                                <div className="justify-center w-full flex">
                                                    <p className="text-paragraph16_regular text-primary ml-2 mt-5">
                                                        <Link href={'login'}>Back to log in</Link>
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="hidden xl:flex w-[37%] h-full justify-end">
                                    <div className="bg-primary h-full w-full rounded-[20px] flex items-center">
                                        <img src="../assets/images/reset_password.png" alt="Reset Password" className="h-full mb-20" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}

export default NewPassword;
