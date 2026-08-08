
"use client";

import Link from "next/link";
import { useAuth } from "../hooks/useAuth";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Login() {
  const { loading, handleLogin } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();
    await handleLogin({ email, password });
    router.push("/projects");
  };

  if (loading) {
    return (
      <main className="flex h-screen items-center justify-center bg-white px-4">
        <div className="text-center">
          <div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-4 border-gray-200 border-t-purple-600" />

          <h1 className="text-lg font-semibold text-gray-700">
            Logging you in...
          </h1>
        </div>
      </main>
    );
  }

  return (
    <main className="relative flex h-screen items-center justify-center overflow-hidden bg-gray-50 px-4 sm:px-6">


      <div className="absolute -left-32 -top-32 h-72 w-72 rounded-full bg-purple-300/30 blur-3xl" />

      <div className="absolute -bottom-32 -right-32 h-72 w-72 rounded-full bg-green-300/30 blur-3xl" />

      <div className="relative w-full max-w-md">

  
        <div className="mb-4 text-center sm:mb-5">

      
          <div className="mb-3 inline-flex items-center justify-center">
            <div className="rounded-xl bg-gradient-to-r from-green-500 to-purple-600 px-4 py-2 shadow-lg shadow-purple-500/20">
              <span className="text-xl font-extrabold tracking-tight text-white">
                Taskflow
              </span>
            </div>
          </div>

          <h1 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
            Welcome Back
          </h1>

          <p className="mt-1.5 text-sm text-gray-500">
            Sign in to your Taskflow account.
          </p>
        </div>

     
        <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-xl shadow-gray-200/60 sm:p-7">

          <form onSubmit={handleSubmit} className="space-y-4">

    
            <div>
              <label
                htmlFor="email"
                className="mb-1.5 block text-sm font-semibold text-gray-700"
              >
                Email
              </label>

              <input
                onChange={(e) => setEmail(e.target.value)}
                id="email"
                type="email"
                placeholder="john@example.com"
                className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-900 placeholder-gray-400 outline-none transition-all focus:border-purple-400 focus:bg-white focus:ring-4 focus:ring-purple-500/10"
              />
            </div>

      
            <div>
              <label
                htmlFor="password"
                className="mb-1.5 block text-sm font-semibold text-gray-700"
              >
                Password
              </label>

              <input
                onChange={(e) => setPassword(e.target.value)}
                id="password"
                type="password"
                placeholder="Enter your password"
                className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-900 placeholder-gray-400 outline-none transition-all focus:border-purple-400 focus:bg-white focus:ring-4 focus:ring-purple-500/10"
              />
            </div>

    
            <div className="pt-1 text-center text-sm text-gray-500">
              Don't have an account?{" "}
              <Link
                href="/register"
                className="font-semibold text-purple-600 transition hover:text-green-600"
              >
                Register
              </Link>
            </div>

      
            <button
              type="submit"
              className="w-full rounded-xl bg-gradient-to-r from-green-500 via-emerald-500 to-purple-600 py-3 text-sm font-bold text-white shadow-lg shadow-purple-500/20 transition-all duration-200 hover:-translate-y-0.5 hover:from-green-600 hover:to-purple-700 hover:shadow-xl hover:shadow-purple-500/25 active:translate-y-0"
            >
              Login
            </button>
          </form>
        </div>

   
        <p className="mt-3 text-center text-xs text-gray-400">
          Welcome back. Let's get things done.
        </p>
      </div>
    </main>
  );
}

