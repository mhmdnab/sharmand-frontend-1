import React, { useState } from "react";
import { User } from "../types";
import { Lock, Mail, User as UserIcon, ArrowRight } from "lucide-react";
import { useLogin, useRegister } from "../hooks";

interface AuthProps {
  onLogin: (user: User) => void;
  view: "LOGIN" | "REGISTER";
  onChangeView: (view: any) => void;
  dict: any;
}

export const Auth: React.FC<AuthProps> = ({
  onLogin,
  view,
  onChangeView,
  dict,
}) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [error, setError] = useState("");

  // TanStack Query mutations
  const loginMutation = useLogin();
  const registerMutation = useRegister();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError("");
  };

  const fillDemoAdmin = () => {
    setFormData((prev) => ({
      ...prev,
      email: "Omar_Sharamand@gmail.com",
      password: "lo2005ha",
    }));
    setError("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (view === "LOGIN") {
      try {
        const data = await loginMutation.mutateAsync({
          email: formData.email,
          password: formData.password,
        });

        onLogin({
          name: data.name,
          email: data.email,
          isAdmin: data.isAdmin,
          token: data.token,
        });
      } catch (err: any) {
        setError(err.message);
      }
    } else {
      // REGISTER
      if (formData.password !== formData.confirmPassword) {
        setError("Passwords do not match");
        return;
      }
      try {
        const data = await registerMutation.mutateAsync({
          name: formData.name,
          email: formData.email,
          password: formData.password,
        });

        onLogin({
          name: data.name,
          email: data.email,
          isAdmin: data.isAdmin,
          token: data.token,
        });
      } catch (err: any) {
        setError(err.message);
      }
    }
  };

  return (
    <div className="min-h-screen pt-20 sm:pt-24 pb-12 flex items-center justify-center bg-white dark:bg-navy-950 px-3 sm:px-4 transition-colors">
      <div className="max-w-md w-full bg-white dark:bg-navy-900 rounded-2xl shadow-xl overflow-hidden border border-gray-100 dark:border-navy-800">
        <div className="bg-navy-950 dark:bg-black px-5 sm:px-8 py-5 sm:py-6 text-center">
          <h2 className="text-2xl font-serif font-bold text-gold-500">
            {view === "LOGIN" ? dict.auth.loginTitle : dict.auth.registerTitle}
          </h2>
          <p className="text-gray-400 text-sm mt-2">{dict.auth.welcome}</p>
        </div>

        <form onSubmit={handleSubmit} className="p-5 sm:p-8 space-y-5 sm:space-y-6">
          {error && (
            <div className="bg-red-50 dark:bg-red-900/30 text-red-500 dark:text-red-400 px-4 py-2 rounded-lg text-sm text-center">
              {error}
            </div>
          )}

          {view === "REGISTER" && (
            <div>
              <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">
                {dict.auth.name}
              </label>
              <div className="relative">
                <UserIcon className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-navy-700 dark:bg-navy-800 dark:text-white rounded-lg focus:ring-2 focus:ring-gold-500 focus:border-transparent outline-none"
                  placeholder="John Doe"
                />
              </div>
            </div>
          )}

          <div>
            <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">
              {dict.auth.email}
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-navy-700 dark:bg-navy-800 dark:text-white rounded-lg focus:ring-2 focus:ring-gold-500 focus:border-transparent outline-none"
                placeholder="you@example.com"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">
              {dict.auth.password}
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-navy-700 dark:bg-navy-800 dark:text-white rounded-lg focus:ring-2 focus:ring-gold-500 focus:border-transparent outline-none"
                placeholder="••••••••"
              />
            </div>
          </div>

          {view === "REGISTER" && (
            <div>
              <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">
                {dict.auth.confirmPassword}
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                <input
                  type="password"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-navy-700 dark:bg-navy-800 dark:text-white rounded-lg focus:ring-2 focus:ring-gold-500 focus:border-transparent outline-none"
                  placeholder="••••••••"
                />
              </div>
            </div>
          )}

          <button
            type="submit"
            className="w-full py-3 bg-gold-600 hover:bg-gold-500 text-navy-950 font-bold rounded-lg shadow-md transition-all duration-300 flex items-center justify-center"
          >
            {view === "LOGIN" ? dict.auth.loginBtn : dict.auth.registerBtn}
            <ArrowRight className="ml-2 h-4 w-4" />
          </button>

          <div className="text-center pt-2">
            <p className="text-gray-600 dark:text-gray-400 text-sm">
              {view === "LOGIN" ? dict.auth.noAccount : dict.auth.haveAccount}{" "}
              <button
                type="button"
                onClick={() =>
                  onChangeView(view === "LOGIN" ? "REGISTER" : "LOGIN")
                }
                className="text-gold-600 font-bold hover:underline"
              >
                {view === "LOGIN"
                  ? dict.auth.registerLink
                  : dict.auth.loginLink}
              </button>
            </p>
          </div>

          {/* {view === 'LOGIN' && (
            <div className="text-center mt-4 border-t border-gray-100 dark:border-navy-800 pt-4">
              <p className="text-xs text-gray-400 mb-2">{dict.auth.adminNote}</p>
              <button
                type="button"
                onClick={fillDemoAdmin}
                className="text-xs font-bold text-navy-900 bg-gold-400 px-3 py-1.5 rounded hover:bg-gold-500 transition-colors shadow-sm"
              >
                {dict.auth.demoAdmin}
              </button>
            </div>
          )} */}
        </form>
      </div>
    </div>
  );
};
