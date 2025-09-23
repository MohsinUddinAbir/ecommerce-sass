"use client";

import Link from "next/link";
import toast from "react-hot-toast";
import apiClient from "@/app/services/apiClient";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { ChangeEvent, FormEvent, useState } from "react";
import { getErrorResponseMessage } from "@/app/utils/helpers";

function SignUp() {
  const { push: navigate } = useRouter();
  const [fields, setFields] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    termsAgreed: false,
  });

  const onChangeField = (ev: ChangeEvent<HTMLInputElement>) => {
    const field = ev.target.name;
    const value = ev.target.type === "checkbox" ? (ev.target as HTMLInputElement).checked : ev.target.value;
    setFields((fields) => ({ ...fields, [field]: value }));
  };

  const handleSignUp = (ev: FormEvent<HTMLFormElement>) => {
    ev.preventDefault();

    if (!fields.name || !fields.email || !fields.password) {
      toast.error("Please fill all the fields!");
      return;
    }

    if (fields.password !== fields.confirmPassword) {
      toast.error("Password and confirm password must match!");
      return;
    }

    if (!fields.termsAgreed) {
      toast.error("You must agree to the terms and conditions!");
      return;
    }

    const data = {
      name: fields.name,
      email: fields.email,
      password: fields.password,
    };

    apiClient
      .post("/auth/register", data)
      .then((res) => {
        const data = res.data;
        toast.success(data.message);
        navigate("/signin");
      })
      .catch((err) => {
        console.error(err);
        const message = getErrorResponseMessage(err);
        toast.error(message);
      });
  };

  return (
    <div className="fixed top-0 left-0 min-h-screen min-w-screen flex items-center justify-center bg-gradient-to-br from-gray-700 via-gray-600 to-gray-800 p-4">
      {/* Cross button */}
      <motion.button
        onClick={() => navigate("/")}
        whileHover={{ scale: 1.2 }}
        whileTap={{ scale: 0.9 }}
        className="absolute top-4 right-4 text-3xl font-bold text-gray-100 hover:text-gray-200 transition cursor-pointer"
      >
        &times;
      </motion.button>

      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8"
      >
        <h1 className="text-2xl font-bold text-center text-gray-800 mb-6">Create Account</h1>
        <form onSubmit={handleSignUp} className="space-y-5 text-gray-700">
          {/* Name */}
          <div>
            <label htmlFor="credentials-name" className="block text-sm font-medium text-gray-700 mb-1">
              Name
            </label>
            <input
              type="text"
              id="credentials-name"
              name="name"
              value={fields.name}
              onChange={onChangeField}
              className="w-full rounded-lg border-gray-300 focus:border-purple-500 focus:ring-2 focus:ring-purple-300 px-3 py-2 shadow-sm outline-none placeholder:text-gray-400"
              placeholder="Your full name"
              required
            />
          </div>

          {/* Email */}
          <div>
            <label htmlFor="credentials-email" className="block text-sm font-medium text-gray-700 mb-1">
              Email
            </label>
            <input
              type="email"
              id="credentials-email"
              name="email"
              value={fields.email}
              onChange={onChangeField}
              className="w-full rounded-lg border-gray-300 focus:border-purple-500 focus:ring-2 focus:ring-purple-300 px-3 py-2 shadow-sm outline-none placeholder:text-gray-400"
              placeholder="you@example.com"
              required
            />
          </div>

          {/* Password */}
          <div>
            <label htmlFor="credentials-password" className="block text-sm font-medium text-gray-700 mb-1">
              Password
            </label>
            <input
              type="password"
              id="credentials-password"
              name="password"
              value={fields.password}
              onChange={onChangeField}
              className="w-full rounded-lg border-gray-300 focus:border-purple-500 focus:ring-2 focus:ring-purple-300 px-3 py-2 shadow-sm outline-none placeholder:text-gray-400"
              placeholder="••••••••"
              required
            />
          </div>

          {/* Confirm Password */}
          <div>
            <label htmlFor="credentials-confirm-password" className="block text-sm font-medium text-gray-700 mb-1">
              Confirm Password
            </label>
            <input
              type="password"
              id="credentials-confirm-password"
              name="confirmPassword"
              value={fields.confirmPassword}
              onChange={onChangeField}
              className="w-full rounded-lg border-gray-300 focus:border-purple-500 focus:ring-2 focus:ring-purple-300 px-3 py-2 shadow-sm outline-none placeholder:text-gray-400"
              placeholder="••••••••"
              required
            />
          </div>

          {/* Terms */}
          <div className="flex items-center">
            <input
              type="checkbox"
              id="credentials-terms"
              name="termsAgreed"
              checked={fields.termsAgreed}
              onChange={onChangeField}
              className="h-4 w-4 text-purple-600 border-gray-300 rounded focus:ring-purple-400"
            />
            <label htmlFor="credentials-terms" className="ml-2 block text-sm text-gray-600">
              I agree to the{" "}
              <a href="#" className="text-purple-600 hover:underline">
                terms and conditions
              </a>
            </label>
          </div>

          {/* Submit */}
          <motion.input
            type="submit"
            value="Sign Up"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="w-full bg-gray-600 text-white font-semibold rounded-lg py-2 hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-purple-300 cursor-pointer transition"
          />
        </form>

        <p className="text-center text-sm text-gray-600 mt-6">
          Already have an account?{" "}
          <Link href="/signin" className="font-medium text-purple-600 hover:underline">
            Sign In
          </Link>
        </p>
      </motion.div>
    </div>
  );
}

export default SignUp;
