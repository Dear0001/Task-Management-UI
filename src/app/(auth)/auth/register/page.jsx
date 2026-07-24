"use client"
import Link from 'next/link';
import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import signupAction from '@/action/signupAction';
import { useRouter } from 'next/navigation';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { isBefore, startOfToday } from 'date-fns';
import LoadingButton from '@/components/ui/LoadingButton';

const API_FIELD_TO_FORM = {
    firstName: 'firstname',
    lastName: 'lastname',
    email: 'email',
    gender: 'gender',
    dob: 'dob',
    password: 'password',
};

function Register() {
    const schema = z.object({
        firstname: z.string()
            .nonempty('First name is required')
            .regex(/^[A-Za-z][A-Za-z0-9 ]*$/, 'First name must start with a letter and contain only letters, numbers, and spaces'),
        lastname: z.string()
            .nonempty('Last name is required')
            .regex(/^[A-Za-z][A-Za-z0-9 ]*$/, 'Last name must start with a letter and contain only letters, numbers, and spaces'),
        email: z.string().email('Invalid email address'),
        gender: z.string().nonempty('Gender is required'),
        dob: z.string()
            .nonempty('Date of birth is required')
            .refine((date) => {
                const selectedDate = new Date(date);
                const today = startOfToday();
                return isBefore(selectedDate, today);
            }, 'Date of birth cannot be today or any future date'),
        password: z
            .string()
            .min(8, 'Password must be at least 8 characters')
            .regex(/(?=.*[a-z])/, 'Password must contain at least one lowercase letter')
            .regex(/(?=.*[A-Z])/, 'Password must contain at least one uppercase letter')
            .regex(/(?=.*\d)/, 'Password must contain at least one number')
            .regex(/(?=.*[@$!%*?&])/, 'Password must contain at least one special character'),
    });

    const router = useRouter();
    const [loading, setLoading] = useState(false);

    const {
        handleSubmit,
        setError,
        clearErrors,
        formState: { errors },
        register,
    } = useForm({
        resolver: zodResolver(schema),
    });

    const handleUserRegister = async (data) => {
        setLoading(true);
        clearErrors();
        try {
            const result = await signupAction(data);
            if (result.success) {
                router.push(`/auth/verifyRegister?email=${encodeURIComponent(data.email)}`);
                return;
            }

            if (result.errorKind === 'duplicate_email') {
                setError('email', {
                    type: 'manual',
                    message:
                        result.message ||
                        'This email is already registered. Sign in or use a different email.',
                });
                return;
            }

            if (result.fieldErrors && typeof result.fieldErrors === 'object') {
                let anyField = false;
                for (const [apiKey, msg] of Object.entries(result.fieldErrors)) {
                    const formKey = API_FIELD_TO_FORM[apiKey] || apiKey;
                    if (
                        ['firstname', 'lastname', 'email', 'gender', 'dob', 'password'].includes(
                            formKey
                        )
                    ) {
                        setError(formKey, { type: 'server', message: msg });
                        anyField = true;
                    }
                }
                if (!anyField) {
                    setError('root', {
                        type: 'server',
                        message:
                            result.message ||
                            'Registration could not be completed. Please check your details.',
                    });
                }
                return;
            }

            setError('root', {
                type: 'server',
                message:
                    result.message ||
                    'Registration could not be completed. Please try again.',
            });
        } catch (error) {
            console.error('Unexpected error during registration:', error);
            setError('root', {
                type: 'server',
                message: 'Something went wrong. Please try again.',
            });
        } finally {
            setLoading(false);
        }
    };


    return (
        <main>
            <div className="relative w-screen h-screen overflow-hidden bg-white">
                    <div className="absolute right-[-130px] top-[-150px] md:right-[-150px] md:top-[-200px] w-[363px] h-[363px] shadow-circle_login_top bg-primary rounded-full"></div>
                    <div className="absolute left-[-130px] bottom-[-150px] md:left-[-150px] md:bottom-[-200px] w-[363px] h-[363px] shadow-circle_login_bottom bg-primary rounded-full"></div>
                    <div className="absolute z-20 w-full h-full md:py-[55px] md:px-[80px] py-[50px] px-[30px]">
                        <div className="w-full h-full bg-white bg-opacity-60 shadow-login_border rounded-[20px] p-[16px] relative">
                            <div className="w-full h-full bg-opacity-60 rounded-[20px] flex overflow-hidden">
                                <div className="xl:w-[68%] w-full h-full">
                                    <div className="absolute z-20 left-[45px] top-[25px] flex items-center">
                                        <img src="/assets/images/logo.png" alt="" />
                                        <h1 className="text-[24px] font-bold text-primary">BugZapper</h1>
                                    </div>
                                    <div className="relative flex items-center justify-center w-full h-full -z-0">
                                        <div className="right-[-40px] top-[80px] w-full xl:w-[407px] h-[512px] flex items-center justify-center">
                                            <div>
                                                <h1 className="xl:text-sub_header_medium text-[22px] font-semibold text-primary mt-16 text-center xl:text-left xl:mt-0 pb-[10px]">Registration</h1>
                                                <p className="text-paragraph16_regular text-[#858080] mt-0 xl:text-left text-center">Enter your details to register</p>
                                                <form onSubmit={handleSubmit(handleUserRegister)} className="w-full xl:w-[349px] mt-2 xl:mt-[44px] mb-3 xl:mb-[38px]">

                                                    {errors.root && (
                                                        <p
                                                            role="alert"
                                                            className="text-red-500 text-paragraph14_regular mt-2"
                                                        >
                                                            {errors.root.message}
                                                        </p>
                                                    )}

                                                    <input type="text" name="" id="" className={`w-full rounded-[10px] border-primary border-opacity-35 text-paragraph16_regular py-[16px] px-[25px] mt-3 xl:mt-[19px] ${errors.firstname ? 'border-red-500' : ''}`}
                                                           {...register('firstname', { required: 'First name is required' })}
                                                           placeholder="First Name" />
                                                    {errors.firstname && <p className="text-red-500 text-paragraph14_regular">{errors.firstname.message}</p>}

                                                    <input type="text" name="" id="" className={`w-full rounded-[10px] border-primary border-opacity-35 text-paragraph16_regular py-[16px] px-[25px] mt-3 xl:mt-[19px] ${errors.lastname ? 'border-red-500' : ''}`}
                                                           {...register('lastname', { required: 'Last name is required' })}
                                                           placeholder="Last Name" />
                                                    {errors.lastname && <p className="text-red-500 text-paragraph14_regular">{errors.lastname.message}</p>}

                                                    <div className="w-full grid grid-cols-2 gap-2 mt-3 xl:mt-[19px]">
                                                        <select {...register('gender', { required: 'Gender is required' })}
                                                                className={`text-placeholder_color w-full rounded-[10px] border-primary border-opacity-35 text-paragraph16_regular py-[16px] px-[25px] ${errors.gender ? 'border-red-500' : ''}`}>
                                                            <option value="">Gender</option>
                                                            <option value="male">Male</option>
                                                            <option value="female">Female</option>
                                                        </select>
                                                        {errors.gender && <p className="text-red-500 text-paragraph14_regular">{errors.gender.message}</p>}
                                                        <input type="date" name="" id="" className={`text-placeholder_color w-full rounded-[10px] border-primary border-opacity-35 text-paragraph14_regular py-[16px] px-[25px] ${errors.dob ? 'border-red-500' : ''}`}
                                                               {...register('dob', { required: 'Date of birth is required' })}
                                                               placeholder="Date of Birth" />
                                                               {errors.dob && <p className="text-red-500 text-paragraph14_regular">{errors.dob.message}</p>}
                                                    </div>

                                                    <input type="email" className={`w-full rounded-[10px] border-primary border-opacity-35 text-paragraph16_regular py-[16px] px-[25px] mt-3 xl:mt-[19px] ${errors.email ? 'border-red-500' : ''}`}
                                                           {...register('email', { required: 'Email is required' })}
                                                           placeholder="Email" />
                                                    {errors.email && <p className="text-red-500 text-paragraph14_regular">{errors.email.message}</p>}

                                                    <input type="password" className={`w-full rounded-[10px] border-primary border-opacity-35 text-paragraph16_regular py-[16px] px-[25px] mt-3 xl:mt-[19px] mb-[8px] ${errors.password ? 'border-red-500' : ''}`}
                                                           {...register('password', { required: 'Password is required' })}
                                                           placeholder="Password" />
                                                    {errors.password && <p className="text-red-500 text-paragraph14_regular">{errors.password.message}</p>}

                                                    <div>
                                                        <LoadingButton
                                                            type="submit"
                                                            loading={loading}
                                                            loadingLabel="Registering..."
                                                            className="cursor-pointer w-full py-[18px] text-paragraph16_medium bg-primary text-white rounded-[10px] mt-3 xl:mt-[36px] mb-3 xl:mb-[32px] disabled:opacity-70 disabled:cursor-not-allowed"
                                                        >
                                                            Register
                                                        </LoadingButton>
                                                    </div>
                                                </form>

                                                <div className="flex justify-center w-full ml-2">
                                                    <p className="text-placeholder_color text-paragraph16_regular">Already have an account?</p>
                                                    <p className="ml-2 text-paragraph16_regular text-primary">
                                                        <Link href="/auth/login">Log in</Link>
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="w-[37%] h-full hidden justify-end xl:block ">
                                    <div className="bg-primary h-full w-full rounded-[20px] pt-[49px] flex items-center">
                                        <img src="/assets/images/register_img.png" alt="" className="h-full ml-[-15.2%]" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
        </main>
    );
}

export default Register;