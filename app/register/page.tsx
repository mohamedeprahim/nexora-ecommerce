"use client";

import Link from "next/link";

export default function RegisterPage() {

  return (
    <main className="min-h-screen bg-black text-white flex items-center justify-center px-6 py-20">


      <div className="w-full max-w-md bg-white/10 backdrop-blur-lg border border-white/20 rounded-3xl p-8">


        <h1 className="text-4xl font-bold text-center mb-8 text-purple-400">
          Create Account
        </h1>



        <div className="space-y-5">


          <input
            placeholder="Full Name"
            className="w-full rounded-xl bg-white/10 border border-white/20 px-5 py-3 outline-none"
          />


          <input
            type="email"
            placeholder="Email"
            className="w-full rounded-xl bg-white/10 border border-white/20 px-5 py-3 outline-none"
          />


          <input
            type="password"
            placeholder="Password"
            className="w-full rounded-xl bg-white/10 border border-white/20 px-5 py-3 outline-none"
          />



          <button
            className="w-full bg-purple-600 py-3 rounded-xl hover:bg-purple-700 transition"
          >
            Register
          </button>


        </div>



        <p className="text-center text-gray-400 mt-6">

          Already have account?

          <Link
            href="/login"
            className="text-purple-400 ml-2"
          >
            Login
          </Link>

        </p>


      </div>


    </main>
  );
}