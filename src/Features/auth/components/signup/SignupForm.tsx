"use client";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGoogle, faFacebook } from "@fortawesome/free-brands-svg-icons";
import { faUserPlus , faSpinner } from "@fortawesome/free-solid-svg-icons";
import { SubmitHandler, useForm } from "react-hook-form";
import {zodResolver} from "@hookform/resolvers/zod";
import { SignupFormValues } from "../../schemas/signup.schema";
import { SignupSchema } from "../../schemas/signup.schema";
import {useRouter} from "next/navigation"
import signupAction from "../../server/signup.actions";
import { toast } from "react-toastify";
export default function SignupForm() {

  
  const getPasswordStrength = (password: string) => {
    if (!password) return { label: "", width: "0%", color: "" };
    
    let score = 0;
    
    if (password.length >= 8) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;
    
    if (score <= 1) {
      return { label: "Weak", width: "33%", color: "bg-red-500" };
    }
    
    if (score === 2) {
      return { label: "Fair", width: "66%", color: "bg-orange-500" };
    }
    
  return { label: "Strong", width: "100%", color: "bg-green-500" };
};


const router =useRouter();

const { 
  register,
  setError, 
  handleSubmit ,
  watch,
  formState: { errors , isSubmitting },
} = useForm<SignupFormValues>({defaultValues: {
      name: "",
      email: "",
      password: "",
      rePassword: "",
      phone: "",
      terms: false,
    },
    resolver: zodResolver(SignupSchema),
      mode: "onSubmit",
      reValidateMode: "onChange",
      
  });
  const password = watch("password");
  const strength = getPasswordStrength(password);


  const onSubmit: SubmitHandler<SignupFormValues> = async (values) => {
    try{
      const response=await  signupAction(values);
      console.log({response})
      
      if(response ?.success){
            toast.success(response.message);
            setTimeout(() => {
              router.push("./login")
            }, 2000);
          }
          else{
            if(response?.errors){
              Object.keys(response.errors).forEach(key => {
                setError(key as keyof SignupFormValues , 
                  {message:response.errors[key]})
                });
              }
            }
          }catch(error){
            
            
          }
  

  };

  return (
    <div className="w-full flex justify-center">
      <div className="w-full max-w-lg bg-white rounded-2xl shadow-xl p-10">

        {/* Title */}
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-800">
            Create Your Account
          </h2>
          <p className="text-gray-500 text-base mt-2">
            Start your fresh journey with us today
          </p>
        </div>

        {/* Social Buttons */}
        <div className="flex gap-4 mb-8">
          <button className="flex-1 flex items-center justify-center gap-2 border border-gray-300 rounded-lg py-3 text-sm font-medium hover:bg-gray-100 transition">
            <FontAwesomeIcon icon={faGoogle} className="text-red-500" />
            Google
          </button>

          <button className="flex-1 flex items-center justify-center gap-2 border border-gray-300 rounded-lg py-3 text-sm font-medium hover:bg-gray-100 transition">
            <FontAwesomeIcon icon={faFacebook} className="text-blue-600" />
            Facebook
          </button>
        </div>

        {/* OR Divider */}
        <div className="relative my-8">
          <div className="h-px bg-gray-200"></div>
          <span className="absolute left-1/2 -translate-x-1/2 -top-3 bg-white px-3 text-xs text-gray-400">
            OR
          </span>
        </div>

        {/* Form */}
        <form className="space-y-5" onSubmit={handleSubmit(onSubmit)}>

          {/* Name */}
          <div>
            <label className="text-sm text-gray-600">
               Name *
            </label>
            <input
              type="text"
              placeholder="Ali"
              className="w-full mt-1 px-4 py-3 text-base border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              {...register("name")}
              
              
              />
            {errors.name && (<p className="text-red-500 text-xs mt-.5">{errors.name.message}</p>)}
          </div>

          {/* Email */}
          <div>
            <label className="text-sm text-gray-600">
              Email Address *
            </label>
            <input
              type="email"
              placeholder="ali@example.com"
              className="w-full mt-1 px-4 py-3 text-base border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              {...register("email")}
              />
            {errors.email && (<p className="text-red-500 text-xs mt-.5">{errors.email.message}</p>)}
          </div>

          {/* Phone */}
          <div>
            <label className="text-sm text-gray-600">
              Phone Number
            </label>
            <input
              type="tel"
              placeholder="+1 234 567 8900"
              className="w-full mt-1 px-4 py-3 text-base border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              {...register("phone")}
              />
            {errors.phone && (<p className="text-red-500 text-xs mt-.5">{errors.phone.message}</p>)}
          </div>

          {/* Password */}
        
<div>
  <label className="text-sm text-gray-600">
    Password *
  </label>

  <input
    type="password"
    placeholder="Create a strong password"
    className="w-full mt-1 px-4 py-3 text-base border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
    {...register("password")}
    />

  {/* Progress Bar */}
  <div className="mt-2">
    <div className="flex items-center gap-2">
      <div className="grow h-1 bg-gray-200 rounded-md overflow-hidden">
        <div
          className={`h-full transition-all duration-300 ${strength.color}`}
          style={{ width: strength.width }}
          ></div>
      </div>

      <span className="text-xs text-gray-500">
        {strength.label}
      </span>
    </div>
  </div>

  {errors.password && (
    <p className="text-red-500 text-xs mt-1">
      {errors.password.message}
    </p>
  )}
</div>

          {/* Confirm Password */}
          <div>
            <label className="text-sm text-gray-600">
              Confirm Password *
            </label>
            <input
              type="password"
              placeholder="Confirm your password"
              className="w-full mt-1 px-4 py-3 text-base border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              {...register("rePassword")}
              />
            {errors.rePassword && (<p className="text-red-500 text-xs mt-.5">{errors.rePassword.message}</p>)}

          </div>

          {/* Checkbox */}
          <div className="flex items-start gap-2 text-sm text-gray-600">
            <input
              type="checkbox"
              className="mt-1 accent-green-600"
              {...register("terms")}
              />
            <p>
              I agree to the{" "}
              <Link href="/terms" className="text-green-600 hover:underline">
                Terms of Service
              </Link>{" "}
              and{" "}
              <Link href="/privacy" className="text-green-600 hover:underline">
                Privacy Policy
              </Link>
            </p>
          </div>
          {errors.terms && (<p className="text-red-500 text-xs mt-.5">{errors.terms.message}</p>)}

          {/* Submit */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-green-600 hover:bg-green-700 cursor-pointer disabled:cursor-not-allowed transition text-white font-semibold py-4 rounded-lg flex items-center justify-center gap-2 mt-6">
             {isSubmitting ?<>
            <FontAwesomeIcon icon={faSpinner} spin className="me-2" />
            <span> Creating an Account</span>
              </> :<>
              <FontAwesomeIcon icon={faUserPlus} className="me-2" />
               <span> Create my Account</span>
              </>}

          </button>
        </form>

        {/* Login */}
        <p className="text-center text-sm text-gray-500 mt-8">
          Already have an account?{" "}
          <Link href="/login" className="text-green-600 font-medium hover:underline">
            Sign In
          </Link>
        </p>

      </div>
    </div>
  );
}

            