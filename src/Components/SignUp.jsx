"use client";

import React, { useState } from "react";
import { RiGraduationCapFill } from "react-icons/ri";
import { AiFillEye, AiFillEyeInvisible } from "react-icons/ai";
import { useRouter } from "next/navigation";

const SignUp = () => {
  const router = useRouter();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

    if (errors[e.target.name]) {
      setErrors({
        ...errors,
        [e.target.name]: "",
      });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    let valid = true;

    let newErrors = {
      name: "",
      email: "",
      password: "",
    };

    if (!formData.name.trim()) {
      newErrors.name = "Full Name is required";
      valid = false;
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
      valid = false;
    }

    if (!formData.password.trim()) {
      newErrors.password = "Password is required";
      valid = false;
    } else if (formData.password.length < 8) {
      newErrors.password =
        "Password must be at least 8 characters long";
      valid = false;
    }

    if (!valid) {
      setErrors(newErrors);
      return;
    }

    const users = JSON.parse(localStorage.getItem("users")) || [];

    const exists = users.find(
      (u) => u.email === formData.email
    );

    if (exists) {
      setErrors({
        ...newErrors,
        email: "Email already exists",
      });

      return;
    }

    const newUser = {
      name: formData.name,
      email: formData.email,
      password: formData.password,
    };

    users.push(newUser);

    localStorage.setItem("users", JSON.stringify(users));

    localStorage.setItem(
      "currentUser",
      JSON.stringify(newUser)
    );

    router.push("/home");
  };

  return (
    <div className="bg-gray-100 min-h-screen flex flex-col justify-center py-12 px-4">
      <div className="flex flex-col items-center mb-6">
        <div className="bg-green-700 p-4 rounded-2xl mb-4">
          <RiGraduationCapFill
            size={40}
            className="text-white"
          />
        </div>

        <h1 className="text-3xl font-bold">
          Create Account
        </h1>
      </div>

      <div className="flex justify-center">
        <form
          onSubmit={handleSubmit}
          className="bg-white w-full max-w-[400px] p-8 rounded-2xl shadow-md"
        >
          <div className="mb-4">
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={formData.name}
              onChange={handleChange}
              className={`w-full border p-3 rounded-lg outline-none focus:border-green-600 ${
                errors.name
                  ? "border-red-500"
                  : ""
              }`}
            />

            {errors.name && (
              <p className="text-red-500 text-xs mt-1">
                {errors.name}
              </p>
            )}
          </div>

          <div className="mb-4">
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
              className={`w-full border p-3 rounded-lg outline-none focus:border-green-600 ${
                errors.email
                  ? "border-red-500"
                  : ""
              }`}
            />

            {errors.email && (
              <p className="text-red-500 text-xs mt-1">
                {errors.email}
              </p>
            )}
          </div>

          <div className="mb-6 relative">
            <input
              type={
                showPassword ? "text" : "password"
              }
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              className={`w-full border p-3 rounded-lg outline-none focus:border-green-600 pr-12 ${
                errors.password
                  ? "border-red-500"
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
              <p className="text-red-500 text-xs mt-1">
                {errors.password}
              </p>
            )}
          </div>

          <button
            type="submit"
            className="w-full bg-green-700 text-white p-3 rounded-lg hover:bg-green-800 transition"
          >
            Sign Up
          </button>

          <p className="text-center mt-5 text-gray-600">
            Already have an account?

            <button
              type="button"
              onClick={() => router.push("/")}
              className="text-green-700 font-semibold ml-1 hover:underline"
            >
              Sign In
            </button>
          </p>
        </form>
      </div>
    </div>
  );
};

export default SignUp;