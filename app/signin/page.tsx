"use client";

import Link from "next/link";
import toast from "react-hot-toast";
import { signIn } from "next-auth/react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { ChangeEvent, FormEvent, useState } from "react";

function SignIn() {
  const { push: navigate } = useRouter();

  const [fields, setFields] = useState({
    email: "",
    password: "",
  });

  const onChangeField = (ev: ChangeEvent<HTMLInputElement>) => {
    const field = ev.target.name;
    const value = ev.target.value;
    setFields((fields) => ({ ...fields, [field]: value }));
  };

  const handleSignUp = (ev: FormEvent<HTMLFormElement>) => {
    ev.preventDefault();

    if (!fields.email || !fields.password) {
      toast.error("Please fill all the fields!");
      return;
    }

    signIn("credentials", {
      email: fields.email,
      password: fields.password,
      redirectTo: "/dashboard",
    });
  };

  return (
    <div className="fixed top-0 left-0 min-h-screen min-w-screen flex items-center justify-center bg-gradient-to-br from-gray-700 via-gray-600 to-gray-800 p-4">
      {/* Cross Button */}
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
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8"
      >
        <h1 className="text-2xl font-bold text-center text-gray-800 mb-6">Sign In</h1>
        <form onSubmit={handleSignUp} className="space-y-5 text-gray-700">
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
              className="w-full rounded-lg border-gray-300 focus:border-purple-500 focus:ring-2 focus:ring-purple-300 px-3 py-2 text-gray-900 shadow-sm outline-none placeholder:text-gray-400"
              placeholder="you@example.com"
              required
            />
          </div>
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
              className="w-full rounded-lg border-gray-300 focus:border-purple-500 focus:ring-2 focus:ring-purple-300 px-3 py-2 text-gray-900 shadow-sm outline-none placeholder:text-gray-400"
              placeholder="••••••••"
              required
            />
          </div>
          <div>
            <input
              type="submit"
              value="Sign In"
              className="w-full bg-gray-600 text-white font-semibold rounded-lg py-2 hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-purple-300 cursor-pointer transition"
            />
          </div>
        </form>
        <p className="text-center text-sm text-gray-600 mt-6">
          Don&apos;t have an account?{" "}
          <Link href="/signup" className="font-medium text-purple-600 hover:underline">
            Signup
          </Link>
        </p>
      </motion.div>
    </div>
  );
}

export default SignIn;
