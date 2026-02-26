'use server';
import { email, success } from "zod";
import { SignupFormValues, SignupSchema } from "../schemas/signup.schema";
import axios, { AxiosError, AxiosRequestConfig } from "axios";

export default async function signupAction(values: SignupFormValues) {
  const validationResult = SignupSchema.safeParse(values);
  console.log({validationResult})

  if (!validationResult.success) {
    const errors: Record<string, string> = {};

    validationResult.error.issues.forEach((issue) => {
      const field = issue.path[0] as string;

      if (!errors[field]) {
        errors[field] = issue.message;
      }
    });

    return {
      success: false,
      message: "Validation failed",
      errors,
    };
  }

  const { terms, ...requestbody } = values;

  try {
    const option: AxiosRequestConfig = {
      url: "https://ecommerce.routemisr.com/api/v1/auth/signup",
      method: "POST",
      data: requestbody,
    };

    const response = await axios.request(option);

    if (response.data.message === "success") {
      return {
        success: true,
        message: "Account created successfully",
        data: response.data,
      };
    }

    return {
      success: false,
      message: response.data.message || "Account creation failed",
    };

  } catch (error: any) {
   if(error instanceof AxiosError){
    const errorMessage= error.response?.data.message;
    if(errorMessage== "Account Already Exists"){
      return{
        success:false,
        message:"account exists",
        errors:{
            email:'An Account With This Email Is Already Exists'
        }


      }
    }
   }
  }
}
