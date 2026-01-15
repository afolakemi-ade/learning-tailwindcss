import React from "react";
import { useForm } from "react-hook-form";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";

const Register = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const navigate = useNavigate();
  const onSubmit = (data) => {
    console.log(data);

    navigate("/register");
  };
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-blue-200 font-mono bg-gradient-to-r from-cyan-500 from-10% via-indigo-500 to-sky-500 to-100%">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="flex flex-col items-center justify-center text-center p-20 gap-8 bg-white rounded-2xl"
      >
        <h1 className="text-5xl">Sign-Up</h1>
        <div className="flex flex-col text-2xl text-left gap-1">
          <label>First Name</label>
          <input
            type="name"
            placeholder="John"
            className="border-2 border-gray-300 rounded-lg p-2 w-80 focus:outline-none focus:border-blue-500"
          />
          <label>Last Name</label>
          <input
            type="name"
            placeholder="Doe"
            className="border-2 border-gray-300 rounded-lg p-2 w-80 focus:outline-none focus:border-blue-500"
          />
          <label>Email</label>
          <input
            type="email"
            placeholder="john@doe"
            className="border-2 border-gray-300 rounded-lg p-2 w-80 focus:outline-none focus:border-blue-500"
            {...register("email", { required: true })}
          />
          {errors.email && (
            <span className="text-red-500">This is required</span>
          )}
          <label>Password</label>
          <input
            type="password"
            placeholder="......."
            className="border-2 border-gray-300 rounded-lg p-2 w-80 focus:outline-none focus:border-blue-500"
            {...register("password", { required: true })}
          />
          {errors.password && (
            <span className="text-red-500">This is required</span>
          )}
        </div>
        <button
          type="submit"
          className="mt-4 bg-blue-500 text-2xl text-300 rounded-lg p-2 w-80 focus:outline-none  "
        >
          {" "}
          Submit
        </button>
        <p>
          Already have an account?{" "}
          <Link to="/login" className="text-blue-500 hover:underline">
            Login
          </Link>
        </p>
      </form>
    </div>
  );
};
export default Register;
