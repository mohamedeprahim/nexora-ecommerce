"use client";

import Link from "next/link";

export default function LoginPage() {

  return (
    <main className="min-h-screen bg-black text-white flex items-center justify-center px-6 py-20">


      <div className="w-full max-w-md bg-white/10 backdrop-blur-lg border border-white/20 rounded-3xl p-8">


        <h1 className="text-4xl font-bold text-center mb-8 text-purple-400">
          Welcome Back
        </h1>



        <div className="space-y-5">


          <input
            type="email"
            placeholder="Email"
            className="w-full rounded-xl bg-white/10 border border-white/20 px-5 py-3 outline-none focus:border-purple-500"
          />


          <input
            type="password"
            placeholder="Password"
            className="w-full rounded-xl bg-white/10 border border-white/20 px-5 py-3 outline-none focus:border-purple-500"
          />


          <button
            className="w-full bg-purple-600 py-3 rounded-xl hover:bg-purple-700 transition"
          >
            Login
          </button>


        </div>



        <p className="text-center text-gray-400 mt-6">

          Don't have an account?

          <Link
            href="/register"
            className="text-purple-400 ml-2"
          >
            Register
          </Link>

        </p>



      </div>


    </main>
  );
}