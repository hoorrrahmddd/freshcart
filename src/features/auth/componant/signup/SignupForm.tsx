
'use client';
import { SignupFormValues } from '../../schemas/signup.schema';
import { SubmitHandler, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { signupSchema } from '../../schemas/signup.schema';
import { useRouter } from 'next/navigation';
import signupAction from '../../server/signup.action';
import { toast } from 'react-toastify';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSpinner } from '@fortawesome/free-solid-svg-icons';

export default function SignupForm() {
  const router = useRouter();
  const { register, handleSubmit, setError, formState: { errors, isSubmitting } } = useForm<SignupFormValues>({
    defaultValues: {
      name: "",
      email: "",
      password: "",
      rePassword: "",
      phone: "",
      terms: false,
    },
    resolver: zodResolver(signupSchema),
    mode: "onChange",
    reValidateMode: "onChange",
  })
  const onSubmit: SubmitHandler<SignupFormValues> = async (values) => {
    console.log("Signup started...", values);
    try {
      const response = await signupAction(values);

      if (response?.success) {
        toast.success(response.message);
        await new Promise((resolve) => setTimeout(resolve, 3000));
        router.push("/login");
      } else {
        if (response?.errors) {
          Object.keys(response.errors).forEach((key) => {
            setError(key as keyof SignupFormValues, {
              message: response.errors[key as keyof SignupFormValues],
            });
          });
        }
      }
    } catch (error) {
      console.error("Signup error:", error);
      toast.error("Something went wrong");
    }
  };

  if (Object.keys(errors).length > 0) {
    console.log("Signup Validation errors:", errors);
  }

  return (
    <div className="bg-white p-6 md:p-8 rounded-2xl shadow-sm">
      <h2 className="text-3xl font-bold text-gray-900 mb-2">
        Create Your Account
      </h2>
      <p className="text-gray-600 mb-6">Start your fresh journey with us today.</p>

      <div className="flex flex-col sm:flex-row items-center gap-3 mb-6">
        <button className="w-full sm:w-1/2 flex items-center justify-center gap-2 border border-gray-300 py-2 px-4 rounded-lg hover:bg-gray-50 transition">
          <span className="text-lg font-semibold text-gray-700">G</span> Google
        </button>
        <span className="text-gray-500 text-sm">or</span>
        <button className="w-full sm:w-1/2 flex items-center justify-center gap-2 border border-gray-300 py-2 px-4 rounded-lg hover:bg-gray-50 transition">
          <span className="text-lg font-semibold text-blue-600">f</span> Facebook
        </button>
      </div>


      <form className="space-y-5" onSubmit={handleSubmit(onSubmit)}>
        {/* Name */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Name <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            placeholder="hoor"
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary-800/20 focus:border-primary-800"
            {...register("name")}
          />
          {errors.name && (
            <p className="text-xs text-red-500 mt-1">{errors.name.message}</p>
          )}
        </div>

        {/* Email */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Email <span className="text-red-500">*</span>
          </label>
          <input
            type="email"
            placeholder="hoor@example.com"
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary-800/20 focus:border-primary-800"
            {...register("email")}
          />
          {errors.email && (
            <p className="text-xs text-red-500 mt-1">{errors.email.message}</p>
          )}
        </div>

        {/* Password */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Password <span className="text-red-500">*</span>
          </label>
          <input
            type="password"
            placeholder="create a strong password"

            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary-800/20 focus:border-primary-800"
            {...register("password")}

          />
          {errors.password && (
            <p className="text-xs text-red-500 mt-1">{errors.password.message}</p>)}
        </div>


        {/* Confirm Password */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Confirm Password <span className="text-red-500">*</span>
          </label>
          <input
            type="password"
            placeholder="confirm your password"
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary-800/20 focus:border-primary-800"
            {...register("rePassword")}
          />
          {errors.rePassword && (
            <p className="text-xs text-red-500 mt-1">{errors.rePassword.message}</p>)}
        </div>

        {/* Phone Number */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Phone Number <span className="text-red-500">*</span>
          </label>
          <input
            type="tel"
            placeholder="+201143368912"
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary-800/20 focus:border-primary-800"
            {...register("phone")}
          />
          {errors.phone && (
            <p className="text-xs text-red-500 mt-1">{errors.phone.message}</p>)}
        </div>

        <div className="flex items-start gap-2">
          <input
            type="checkbox"
            id="terms"
            {...register("terms")}
            className="mt-1 w-4 h-4 text-primary-800 border-gray-300 rounded focus:ring-primary-800"
          />
          <label htmlFor="terms" className="text-sm text-gray-600">
            I agree to the Terms of Service and Privacy Policy{' '}
            <span className="text-red-500">*</span>
          </label>
          {errors.terms && (
            <p className="text-xs text-red-500 mt-1">{errors.terms.message}</p>)}
        </div>


        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-primary-800 hover:bg-primary-900 disabled:bg-gray-400 disabled:cursor-not-allowed text-white font-semibold py-3 px-4 rounded-lg transition-colors"
        >
          {isSubmitting ? (
            <>
              <FontAwesomeIcon icon={faSpinner} spin className="mr-2" />
              <span> Creating... </span>
            </>
          ) : (
            <span>Create Account</span>
          )}
        </button>
      </form>


    </div>
  );
}