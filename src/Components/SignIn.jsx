"use client";

import React, { useState } from "react";
import { RiGraduationCapFill } from "react-icons/ri";
import { AiFillEye, AiFillEyeInvisible } from "react-icons/ai";
import Link from "next/link";
import { useRouter } from "next/navigation";

const SignIn = () => {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [errors, setErrors] = useState({
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    let valid = true;

    let newErrors = {
      email: "",
      password: "",
    };

    // Validation
    if (!email.trim()) {
      newErrors.email = "Email is required";
      valid = false;
    }

    if (!password.trim()) {
      newErrors.password = "Password is required";
      valid = false;
    }

    setErrors(newErrors);

    if (valid) {
      // Get users from localStorage
      const users =
        JSON.parse(localStorage.getItem("users")) || [];

      // Check email and password
      const user = users.find(
        (u) =>
          u.email === email &&
          u.password === password
      );

      if (user) {
        // Save current user
        localStorage.setItem(
          "currentUser",
          JSON.stringify(user)
        );

        // Go to home page
        router.push("/home");
      } else {
        // Error message
        setErrors({
          email: "",
          password: "Wrong email or password",
        });
      }
    }
  };

  return (
    <div className="bg-gray-100 min-h-screen flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8">
      <header className="flex flex-col items-center mb-8">
        <div className="bg-green-700 p-4 rounded-2xl">
          <RiGraduationCapFill
            size={35}
            className="text-white"
          />
        </div>

        <h3 className="text-xl sm:text-2xl font-bold mt-4 flex gap-1.5 text-center">
          System
          <span className="text-green-500">
            Center
          </span>
          Lessons
        </h3>

        <h5 className="text-gray-500 mt-2 text-base sm:text-lg text-center px-4">
          Sign in to your administration dashboard
        </h5>
      </header>

      <div className="flex justify-center w-full">
        <form
          onSubmit={handleSubmit}
          className="bg-white w-full max-w-[400px] p-6 sm:p-8 rounded-2xl shadow-md"
        >
          <h1 className="text-2xl sm:text-3xl font-bold mb-2">
            Welcome back
          </h1>

          <p className="text-gray-500 mb-6 text-sm sm:text-base">
            Please enter your details
          </p>

          {/* Email */}
          <div className="mb-4">
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);

                if (errors.email) {
                  setErrors({
                    ...errors,
                    email: "",
                  });
                }
              }}
              className={`w-full border p-3 rounded-lg outline-none focus:border-green-600 text-sm sm:text-base ${
                errors.email
                  ? "border-red-500 focus:border-red-500"
                  : ""
              }`}
            />

            {errors.email && (
              <p className="text-red-500 text-xs mt-1 ml-1">
                {errors.email}
              </p>
            )}
          </div>

          {/* Password */}
          <div className="mb-6 relative">
            <input
              type={
                showPassword ? "text" : "password"
              }
              placeholder="Password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);

                if (errors.password) {
                  setErrors({
                    ...errors,
                    password: "",
                  });
                }
              }}
              className={`w-full border p-3 rounded-lg outline-none focus:border-green-600 text-sm sm:text-base pr-12 ${
                errors.password
                  ? "border-red-500 focus:border-red-500"
                  : ""
              }`}
            />

            <button
              type="button"
              onClick={() =>
                setShowPassword(!showPassword)
              }
              className="absolute right-3 top-3.5 text-gray-400 hover:text-green-700"
            >
              {showPassword ? (
                <AiFillEye size={22} />
              ) : (
                <AiFillEyeInvisible size={22} />
              )}
            </button>

            {errors.password && (
              <p className="text-red-500 text-xs mt-1 ml-1">
                {errors.password}
              </p>
            )}
          </div>

          {/* Button */}
          <button
            type="submit"
            className="w-full bg-green-700 text-white p-3 rounded-lg hover:bg-green-800 transition font-medium text-sm sm:text-base"
          >
            Sign In
          </button>

          {/* Sign Up */}
          <p className="text-center mt-5 text-gray-600 text-sm sm:text-base">
            Don't have an account?

            <Link
              href="/signup"
              className="text-green-700 font-semibold ml-1 hover:underline"
            >
              Sign Up
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default SignIn;