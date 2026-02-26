"use client";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGoogle, faFacebook } from "@fortawesome/free-brands-svg-icons";
import {
  faEnvelope,
  faEye,
  faLock,
  faStar,
  faUsers,
  faSpinner,
} from "@fortawesome/free-solid-svg-icons";
import Link from "next/link";
import { SubmitHandler, useForm } from "react-hook-form";
import {LoginFormValues , LoginSchema} from "../../schemas/login.schema"
import { zodResolver } from "@hookform/resolvers/zod";
import loginAction from "../../server/login.actions";
import { toast } from "react-toastify";
import {useRouter} from "next/navigation"
import {setAuthInfo} from "../../store/auth.slice"
import { useDispatch } from "react-redux";
import { setToken } from "../../server/auth.actions";

export default function LoginForm() {

const router = useRouter();
const dispatch = useDispatch();

const {
  register,
  setError,
  handleSubmit,
  formState: { errors , isSubmitting},
} = useForm<LoginFormValues>({
  defaultValues: {
    email: "",
    password: "",
    rememberMe: false,
  },
  resolver: zodResolver(LoginSchema),
  mode: "onSubmit",
  reValidateMode: "onChange",
});

const onSubmit: SubmitHandler<LoginFormValues> = async (values) => {
  setError("password", {
    message: "Checking credentials...",
  });

  try {
    const response = await loginAction(values);

    if (response.success && response.data) {
      // حفظ التوكن لو مستخدمة setToken
      await setToken(response.data.token, values.rememberMe ?? false);

      // تحديث Redux state
      dispatch(setAuthInfo({
        isAuthenticated: true,
        userInfo: response.data.user
      }));

      toast.success(response?.message);

      setTimeout(() => {
        router.push('/');
      }, 3000);
    } else {
      if (response?.errors) {
        Object.keys(response.errors).forEach((key) => {
          setError(key as keyof LoginFormValues, {
            message: response.errors[key],
          });
        });
      } else {
        toast.error(response?.message || "Login failed");
      }
    }
  } catch (error) {
    toast.error("Something went wrong");
  }
};




  return (
    <div className="w-full">
      <div className="bg-white rounded-2xl shadow-xl p-8 lg:p-12">
        {/* ===== Header ===== */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center mb-4">
            <span className="text-3xl font-bold text-primary-600">
              Fresh <span className="text-gray-800">Cart</span>
            </span>
          </div>

          <h1 className="text-2xl font-bold text-gray-800 mb-2">
            Welcome Back!
          </h1>
          <p className="text-gray-600">
            Sign in to continue your fresh shopping experience
          </p>
        </div>

        {/* ===== Social Login ===== */}
        <div className="space-y-3 mb-6">
          <button className="w-full flex items-center justify-center gap-3 py-3 px-4 border-2 border-gray-200 rounded-xl hover:border-green-300 hover:bg-green-50 transition-all duration-200">
            <FontAwesomeIcon icon={faGoogle} className="text-red-500 text-lg" />
            <span className="font-medium text-gray-700">
              Continue with Google
            </span>
          </button>

          <button className="w-full flex items-center justify-center gap-3 py-3 px-4 border-2 border-gray-200 rounded-xl hover:border-green-300 hover:bg-green-50 transition-all duration-200">
            <FontAwesomeIcon icon={faFacebook} className="text-blue-600 text-lg" />
            <span className="font-medium text-gray-700">
              Continue with Facebook
            </span>
          </button>
        </div>

        {/* ===== Divider ===== */}
        <div className="relative my-6">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-200"></div>
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="bg-white px-4 text-gray-500">
              OR CONTINUE WITH EMAIL
            </span>
          </div>
        </div>

        {/* ===== Form ===== */}
        <form className="space-y-6" onSubmit={handleSubmit(onSubmit)}>
          {/* Email */}
          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium mb-2 text-gray-700"
            >
              Email Address
            </label>

            <div className="relative">
              <input
                type="email"
                className="w-full px-4 py-3 pl-12 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-green-500 focus:ring-2 focus:ring-green-100 transition-all"
                placeholder="Enter your email"
                id="email"
                {...register('email')}
              />
              <FontAwesomeIcon
                icon={faEnvelope}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
              />
            </div>
            {errors.email && <p className="text-red-500 mt-1 ">
            *{errors.email?.message}
                </p>}
          </div>

          {/* Password */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label
                htmlFor="password"
                className="block text-sm font-semibold text-gray-700"
              >
                Password
              </label>

              <Link
                href="/forget-password"
                className="text-sm text-green-600 hover:text-green-700 font-medium"
              >
                Forgot Password?
              </Link>
            </div>

            <div className="relative">
              <input
                type={"password"}
                id="password"
                className="w-full px-4 py-3 pl-12 pr-12 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-green-500 focus:ring-2 focus:ring-green-100 transition-all"
                placeholder="Enter your password"
                {...register('password')}
              />

              <FontAwesomeIcon
                icon={faLock}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
              />

              <button
                type="button"
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                <FontAwesomeIcon icon={faEye} />
              </button>
            </div>
             {errors.password && <p className="text-red-500 mt-1 ">
            *{errors.password.message}
                </p>}
          </div>

          {/* Remember */}
          <div className="flex items-center justify-between">
            <label className="flex items-center">
              <input
                type="checkbox"
                className="h-4 w-4 accent-green-600 border-gray-300 rounded focus:ring-green-500"
                {...register('rememberMe')}

              />
              <span className="ml-3 text-sm text-gray-700">
                Keep me signed in
              </span>
            </label>
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-green-600 text-white py-3 px-4 rounded-xl hover:bg-green-700 transition-all duration-200  text-lg shadow-lg hover:shadow-xl  
            font-semibold cursor-pointer disabled:cursor-not-allowed "
          >
            {
                isSubmitting ?( <>
               < FontAwesomeIcon icon={faSpinner} spin  className="me-2"/>
               <span> Signing in ....</span>
                </>
                )
                :(
                <>Sign In </>)
            }
          </button>
        </form>

        {/* Footer */}
        <div className="text-center mt-8 pt-6 border-t border-gray-100">
          <p className="text-gray-600">
            New to FreshCart?
            <Link
              href="/signup"
              className="text-green-600 hover:text-green-700 ms-2 font-semibold"
            >
              Create an account
            </Link>
          </p>
        </div>

        <div className="flex items-center justify-center space-x-6 mt-6 text-xs text-gray-500">
          <div className="flex items-center">
            <FontAwesomeIcon icon={faLock} className="mr-1" />
            SSL Secured
          </div>

          <div className="flex items-center">
            <FontAwesomeIcon icon={faUsers} className="mr-1" />
            50K+ Users
          </div>

          <div className="flex items-center">
            <FontAwesomeIcon icon={faStar} className="mr-1" />
            4.9 Rating
          </div>
        </div>
      </div>
    </div>
  );
}
