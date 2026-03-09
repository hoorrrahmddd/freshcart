'use server';
import axios, { AxiosError, AxiosRequestConfig } from "axios";

import { SignupFormValues, signupSchema } from "../schemas/signup.schema";
// بعمل  الفاليداشن رسلت دي بتشوف الفاليوز وبقارنها بالسيكما ال انا عملاها
// لو في اي خطا بيجمعها في اوبجكت اسمه ايرورز وبيرجعها
// الاوبجكت ال اسمه ايرور عملت فيه ريكود عشان احدد هو عباره عن داتا تايب ايه
// جبت الاشو وطلعت منها الباث ال هو اسم الفيلد و الرساله ال بتطلع لما في خطا في الفاليداشن وبعدين حطيتهم في الايرورز اوبجكت
// بعدين فالاخر خالص بتأكد ان كل فيلد ليه رسالة خطا واحده بس عشان لو في اكتر من خطا في نفس الفيلد ما يحصلش تكرار في الرسائل 
// عشان مثلا لو الباسورد كان قصير وكمان ما فيهوش حرف كبير هيطلع خطا في الحالتين بس انا عايز رسالة خطا واحده بس تظهر لليوزر
export default async function signupAction(values: SignupFormValues) {
    // ! validation
    const validationResult = signupSchema.safeParse(values);
    console.log({ validationResult })

    if (!validationResult.success) {
        const errors: Record<string, string> = {};
        if (validationResult.error) {
            validationResult.error.issues.forEach((issue) => {
                const field = issue.path[0] as string;
                const message = issue.message;

                if (!errors[field]) {
                    errors[field] = message;
                }
            });
            // لو في اي خطا في الفاليداشن بيرجع الايرورز اوبجكت لليوزر عشان يعرف هو غلطان في ايه
            return {
                success: false,
                message: "Validation failed",
                errors
            };
        }

    }
    // TODO: create user in database
    // 'طالما الفاليداشن ناجح يبقي اقدر اعمل يوزر في الداتا بيز
    // بشيل منها ال  terms عشان مش هبعتها في الريكوست لان ال API مش محتاجها

    const { terms, ...requestBody } = values

    try {
        const options: AxiosRequestConfig = {
            url: "https://ecommerce.routemisr.com/api/v1/auth/signup",
            method: "POST",
            data: requestBody
        }

        const { data } = await axios.request(options);

        if (data.message === 'success') {
            return {
                success: true,
                message: "Account created successfully",
                data ,
            };
        }
       return {
        success: false,
        message: data.message || "Failed to sign up user"
       }
    }
//  لو الايرور راجع من الاكسيوس
   catch (error) {
    if(error instanceof AxiosError) {
    const errorMessage = error.response?.data.message;
    if(errorMessage === "Account Already Exists") {
    return {
    success: false,
    message: "account exists",
    errors: {
    email: "email already exists"
    }
    }
    }
    }
}
return {
    success: false,
    message: "Something went wrong"}
}