'use client';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faEnvelope, faLock, faEye,
  faShield, faUsers, faStar, faSpinner
} from '@fortawesome/free-solid-svg-icons';
import { faGoogle, faFacebook } from '@fortawesome/free-brands-svg-icons';
import { SubmitHandler, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { LoginFormValues, loginSchema } from '../../schemas/login.shema';
import loginAction from '../../server/login.action';
import { toast } from 'react-toastify';
import { useRouter } from 'next/navigation';
import { setToken } from '../../server/auth.action';
import {setAuthInfo} from "../../store/auth.slice";
import { useDispatch } from 'react-redux';

export default function LoginForm() {
 const dispatch = useDispatch();
  const router = useRouter();
  const { register, handleSubmit, setError, formState: { errors, isSubmitting } } = useForm<LoginFormValues>({
    defaultValues: {
      email: "",
      password: "",
      rememberMe: false,
    },
    resolver: zodResolver(loginSchema),
    mode: "onChange",
    reValidateMode: "onChange",

  }
  );

  const onSubmit: SubmitHandler<LoginFormValues> = async (values) => {
   
    try {
      const response = await loginAction(values);
      if (response.success) {
       await setToken(response.data.token, values.rememberMe);
       
   dispatch(setAuthInfo({isAuthenticated: true, userInfo: {...response.data.user}}));

        await new Promise((resolve) => setTimeout(resolve, 2000));
        router.push('/');
      } else {
        if (response?.errors) {
          Object.keys(response.errors).forEach((key) => {
            setError(key as keyof LoginFormValues, { message: response.errors[key] });
            // هنا بقوله ان الكي هيبقى عباره عن حاجه من الفاليوز  سواء باسورد او  ايميل
          });
        }
      }
    } catch (error) {
      console.error("Submission error:", error);
    }
  };

  

  return (
    <>
      <div className="min-h-screen flex items-center justify-center">
        <div className="bg-white rounded-lg shadow-md w-full max-w-lg p-8">
          {/* Logo */}
       <div className="flex flex-col  items-center mb-6">
          <h1 className="text-3xl font-bold text-center">
            <span className="text-green-700">Fresh</span>Cart
          </h1>
     <h2 className="text-2xl font-semibold mt-3">Welcome Back!</h2>
    </div>
          {/* Welcome text */}
          
          <p className="text-gray-600 mb-6">Sign in to continue your fresh shopping experience</p>

          {/* Social buttons */}
          <div className="space-y-3">
            <button className="w-full flex items-center justify-center gap-2 border border-gray-300 rounded-md py-2 px-4 hover:bg-gray-50 transition">
              <FontAwesomeIcon icon={faGoogle} className="text-red-500" />
              <span>Continue with Google</span>
            </button>
            <button className="w-full flex items-center justify-center gap-2 border border-gray-300 rounded-md py-2 px-4 hover:bg-gray-50 transition">
              <FontAwesomeIcon icon={faFacebook} className="text-blue-600" />
              <span>Continue with Facebook</span>
            </button>
          </div>

          {/* OR divider */}
          <div className="flex items-center my-6">
            <div className="flex-grow h-px bg-gray-300"></div>
            <span className="px-3 text-gray-500 text-sm">OR CONTINUE WITH EMAIL</span>
            <div className="flex-grow h-px bg-gray-300"></div>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} >
            {/* Email field */}
            <div className="mb-4">
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                Email Address
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <FontAwesomeIcon icon={faEnvelope} className="text-gray-400" />
                </div>
                <input
                  type="email"
                  id="email"
                  placeholder="Enter your email"
                  className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-600 focus:border-transparent"
                  {...register("email")}
                />
                {errors.email && (
                  <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
                )}
              </div>
            </div>

            {/* Password field with forgot link */}
            <div className="mb-4">
              <div className="flex justify-between items-center mb-1">
                <label htmlFor="password" className="block text-sm font-medium text-gray-700">
                  Password
                </label>
                <a href="#" className="text-sm text-green-600 hover:underline">
                  Forgot password?
                </a>
              </div>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <FontAwesomeIcon icon={faLock} className="text-gray-400" />
                </div>
                <input
                  type="password"
                  id="password"
                  placeholder="Enter your password"
                  className="w-full pl-10 pr-10 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-600 focus:border-transparent"
                  {...register("password")}
                />
                <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none text-gray-400">
                  <FontAwesomeIcon icon={faEye} />
                </div>
              </div>
              {errors.password && (
                <p className="text-red-500 text-sm mt-1">{errors.password.message}</p>
              )}
            </div>

            {/* Keep me signed in */}
            <div className="flex items-center mb-6">
              <input
                type="checkbox"
                id="keepSigned"
                className="h-4 w-4 text-green-600 focus:ring-green-500 border-gray-300 rounded"
                {...register("rememberMe")}
              />
              <label htmlFor="keepSigned" className="ml-2 block text-sm text-gray-700">
                Keep me signed in
              </label>
            </div>

            {/* Sign In button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-green-700 hover:bg-green-800 disabled:bg-gray-400 disabled:cursor-not-allowed text-white font-medium py-2 px-4 rounded-md transition duration-200"
            >
              {isSubmitting ? (
                <>
                  <FontAwesomeIcon icon={faSpinner} spin className="mr-2" />
                  Signing in...
                </>
              ) : (
                'Sign In'
              )}
            </button>
          </form>

          {/* New to FreshCart? */}
          <p className="text-center text-gray-600 mt-4">
            New to FreshCart?{' '}
            <a href="#" className="text-green-600 hover:underline text-md">
              Create an account
            </a>
          </p>

          {/* Stats row */}
          <div className="flex items-center justify-center gap-6 mt-4 text-sm text-gray-500">
            <div className="flex items-center gap-1">
              <FontAwesomeIcon icon={faShield} className="text-gray-600" />
              <span>SSL Secured</span>
            </div>
            <div className="flex items-center gap-1">
              <FontAwesomeIcon icon={faUsers} className="text-gray-600" />
              <span>50K+ Users</span>
            </div>
            <div className="flex items-center gap-1">
              <FontAwesomeIcon icon={faStar} className="text-gray-6000" />
              <span>4.9 Rating</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}