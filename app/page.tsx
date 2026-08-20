"use client";

import { FormEvent, useState } from "react";

type Errors = {
  name?: string[];
  email?: string[];
  password?: string[];
  confirmPassword?: string[];
};

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Errors>({});

  const handleRegister = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setLoading(true);
    setMessage("");
    setErrors({});

    try {
      const response = await fetch("/api/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          password,
          confirmPassword,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setMessage(data.message || "Registration failed");

        if (data.errors) {
          setErrors(data.errors);
        }

        return;
      }

      setMessage(data.message || "Account created successfully");

      setName("");
      setEmail("");
      setPassword("");
      setConfirmPassword("");
    } catch {
      setMessage("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-slate-950 flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-md">
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-2xl">

          <div className="text-center mb-8">
            <div className="mx-auto mb-5 w-16 h-16 rounded-2xl bg-blue-600 flex items-center justify-center">
              <span className="text-2xl text-white">+</span>
            </div>

            <h1 className="text-3xl font-bold text-white">
              Create Account
            </h1>

            <p className="text-slate-400 mt-2">
              Create your account to get started
            </p>
          </div>

          <form onSubmit={handleRegister} className="space-y-5">

            <div>
              <label className="block text-sm text-slate-300 mb-2">
                Full Name
              </label>

              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your name"
                className="w-full bg-slate-950 border border-slate-700 text-white rounded-xl py-3.5 px-4 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
              />

              {errors.name?.map((error, index) => (
                <p
                  key={index}
                  className="text-red-400 text-sm mt-2"
                >
                  {error}
                </p>
              ))}
            </div>

            <div>
              <label className="block text-sm text-slate-300 mb-2">
                Email
              </label>

              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="w-full bg-slate-950 border border-slate-700 text-white rounded-xl py-3.5 px-4 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
              />

              {errors.email?.map((error, index) => (
                <p
                  key={index}
                  className="text-red-400 text-sm mt-2"
                >
                  {error}
                </p>
              ))}
            </div>

            <div>
              <label className="block text-sm text-slate-300 mb-2">
                Password
              </label>

              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Create a password"
                  className="w-full bg-slate-950 border border-slate-700 text-white rounded-xl py-3.5 px-4 pr-20 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-blue-500"
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>

              {errors.password?.map((error, index) => (
                <p
                  key={index}
                  className="text-red-400 text-sm mt-2"
                >
                  {error}
                </p>
              ))}
            </div>

            <div>
              <label className="block text-sm text-slate-300 mb-2">
                Confirm Password
              </label>

              <div className="relative">
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Confirm your password"
                  className="w-full bg-slate-950 border border-slate-700 text-white rounded-xl py-3.5 px-4 pr-20 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                />

                <button
                  type="button"
                  onClick={() =>
                    setShowConfirmPassword(!showConfirmPassword)
                  }
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-blue-500"
                >
                  {showConfirmPassword ? "Hide" : "Show"}
                </button>
              </div>

              {errors.confirmPassword?.map((error, index) => (
                <p
                  key={index}
                  className="text-red-400 text-sm mt-2"
                >
                  {error}
                </p>
              ))}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 hover:bg-blue-500 disabled:opacity-60 text-white font-semibold py-3.5 rounded-xl transition"
            >
              {loading ? "Creating Account..." : "Create Account"}
            </button>
          </form>

          {message && (
            <div className="mt-5 bg-slate-950 border border-slate-800 rounded-xl p-4 text-center text-sm text-slate-300">
              {message}
            </div>
          )}

          <div className="text-center mt-7">
            <p className="text-sm text-slate-500">
              Already have an account?

              <a
                href="/"
                className="text-blue-500 hover:text-blue-400 ml-2"
              >
                Login
              </a>
            </p>
          </div>

        </div>
      </div>
    </main>
  );
}