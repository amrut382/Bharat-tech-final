import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import TopNav from "./components/topnav";
import { Button } from "./components/ui/button";
import { Input } from "./components/ui/input";
import { Label } from "./components/ui/label";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "./components/ui/card";

import { Eye, EyeOff, ArrowLeft, AlertCircle, Loader2 } from "lucide-react";

export default function Login() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isScrolled, setIsScrolled] = useState(false);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      setIsScrolled(scrollPosition > 0);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Auto-detect role based on credentials
  const detectRole = (email, password) => {
    // Admin credentials
    if (email === "admin@gmail.com" && password === "admin123") {
      return "admin";
    }
    // Sub-admin credentials
    if (email === "subadmin@gmail.com" && password === "subadmin123") {
      return "subadmin";
    }
    // Employee credentials
    if (email === "employee@gmail.com" && password === "employee123") {
      return "employee";
    }
    // Intern credentials
    if (email === "intern@gmail.com" && password === "intern123") {
      return "intern";
    }
    // SSO credentials
    if (email === "sso@gmail.com" && password === "sso123") {
      return "sso";
    }
    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    // Simulate API call delay for better UX
    await new Promise(resolve => setTimeout(resolve, 800));

    // Auto-detect role based on credentials
    const detectedRole = detectRole(email, password);

    if (detectedRole) {
      // Set appropriate localStorage based on role
      switch (detectedRole) {
        case "admin":
      localStorage.setItem("loggedIn", "true");
          localStorage.setItem("userRole", "admin");
          if (rememberMe) {
            localStorage.setItem("rememberMe", "true");
        }
          navigate("/admin-dashboard");
        break;
      case "subadmin":
          localStorage.setItem("subadminLoggedIn", "true");
          localStorage.setItem("userRole", "subadmin");
          if (rememberMe) {
            localStorage.setItem("rememberMe", "true");
        }
          navigate("/subadmin-dashboard");
        break;
      case "employee":
          localStorage.setItem("employeeLoggedIn", "true");
          localStorage.setItem("userRole", "employee");
          localStorage.setItem("employeeEmail", email);
          if (rememberMe) {
            localStorage.setItem("rememberMe", "true");
        }
          navigate("/employee-dashboard");
        break;
      case "intern":
          localStorage.setItem("internLoggedIn", "true");
          localStorage.setItem("userRole", "intern");
          localStorage.setItem("internEmail", email);
          if (rememberMe) {
            localStorage.setItem("rememberMe", "true");
        }
          navigate("/intern-dashboard");
        break;
        case "sso":
          localStorage.setItem("loggedIn", "true");
          localStorage.setItem("userRole", "sso");
      if (rememberMe) {
        localStorage.setItem("rememberMe", "true");
      }
          navigate("/dashboard");
          break;
        default:
          setError("Invalid email or password. Please try again.");
          setIsLoading(false);
      }
    } else {
      setError("Invalid email or password. Please try again.");
      setIsLoading(false);
    }
  };

  return (
    <div className="h-screen bg-gradient-to-br from-slate-50 via-white to-orange-50/40 overflow-hidden flex flex-col relative">
      {/* Professional Background Pattern */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Subtle grid pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
        {/* Gradient orbs */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gradient-to-br from-orange-200/30 via-orange-100/20 to-transparent rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-gradient-to-tr from-orange-100/25 via-orange-50/15 to-transparent rounded-full blur-3xl"></div>
        {/* Accent lines */}
        <div className="absolute top-1/4 right-0 w-1/3 h-px bg-gradient-to-r from-transparent via-orange-200/30 to-transparent"></div>
        <div className="absolute bottom-1/4 left-0 w-1/3 h-px bg-gradient-to-l from-transparent via-orange-200/30 to-transparent"></div>
      </div>

      <TopNav isScrolled={isScrolled} />

      {/* ===== Login Container ===== */}
      <div className="flex-1 overflow-hidden relative z-10 flex items-center justify-center p-4">
        <div className="flex flex-col items-center w-full max-w-md">
          {/* Company Logo */}
          <div className="relative mb-4 group">
            <div className="w-14 h-14 bg-gradient-to-br from-orange-500 via-orange-600 to-orange-700 rounded-2xl flex items-center justify-center text-white text-xl font-bold shadow-lg shadow-orange-500/25 ring-1 ring-orange-500/20 transform group-hover:scale-105 transition-all duration-300">
              BT
            </div>
            <div className="absolute -inset-0.5 bg-gradient-to-br from-orange-400 to-orange-600 rounded-2xl blur opacity-20 group-hover:opacity-30 transition-opacity duration-300"></div>
          </div>

          {/* Welcome Section */}
          <div className="text-center mb-6">
            <h1 className="text-3xl font-bold text-gray-900 mb-2 tracking-tight">
            Welcome Back
          </h1>
            <p className="text-sm text-gray-600">
              Sign in to your account to continue
          </p>
          </div>

        {/* Professional Login Card */}
        <Card className="w-full shadow-[0_20px_60px_-15px_rgba(0,0,0,0.1)] border border-gray-200/60 rounded-2xl overflow-hidden bg-white/98 backdrop-blur-xl transition-all duration-300 hover:shadow-[0_25px_70px_-15px_rgba(0,0,0,0.15)]">
          <CardHeader className="text-center pb-4 pt-6 px-6 border-b border-gray-100">
            <CardTitle className="text-2xl font-bold text-gray-900 mb-1.5 text-center tracking-tight">
              Sign In
            </CardTitle>
            <CardDescription className="text-gray-500 text-sm text-center">
              Enter your credentials to access your account. All roles (SSO, Admin, Sub-Admin, Employee, Intern) can sign in from this page.
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-4 px-6 pb-6 pt-4">
            {/* Google Sign In Button */}
            <Button 
              variant="outline" 
              className="w-full flex items-center justify-center h-11 border border-gray-300 bg-white hover:bg-gray-50 hover:border-gray-400 text-gray-700 font-semibold rounded-lg px-4 transition-all duration-200 shadow-sm hover:shadow-md text-sm group"
            >
              <svg className="w-5 h-5 mr-3 flex-shrink-0 group-hover:scale-110 transition-transform duration-200" viewBox="0 0 24 24" fill="none">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
              </svg>
              <span className="text-gray-700">Continue with Google</span>
            </Button>

            {/* Separator */}
            <div className="relative my-4">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-200"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="bg-white px-4 text-gray-500 font-medium">Or continue with email</span>
              </div>
            </div>

            {/* Error Message */}
            {error && (
              <div className="flex items-center gap-2 p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm animate-in slide-in-from-top-2 duration-300 shadow-sm">
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                <span className="font-medium">{error}</span>
              </div>
            )}

            {/* Email / Password Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Email */}
              <div className="space-y-2">
                <Label htmlFor="email" className="text-sm font-semibold text-gray-700 mb-0 block">
                  Email address
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="name@company.com"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setError("");
                  }}
                  className="h-11 text-sm border border-gray-300 focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 transition-all duration-200 rounded-lg hover:border-gray-400 font-medium shadow-sm bg-white"
                  required
                  disabled={isLoading}
                />
              </div>

              {/* Password */}
              <div className="space-y-2">
                <Label htmlFor="password" className="text-sm font-semibold text-gray-700 mb-0 block">
                  Password
                </Label>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      setError("");
                    }}
                    className="h-11 pr-11 text-sm border border-gray-300 focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 transition-all duration-200 rounded-lg hover:border-gray-400 font-medium shadow-sm bg-white"
                    required
                    disabled={isLoading}
                  />

                  <button
                    type="button"
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-orange-500 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-orange-500/20 rounded p-1.5 hover:bg-orange-50"
                    onClick={() => setShowPassword(!showPassword)}
                    disabled={isLoading}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              {/* Bottom Row */}
              <div className="flex items-center justify-between text-sm pt-1">
                <label className="flex items-center gap-2 cursor-pointer group">
                  <input 
                    type="checkbox" 
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="w-4 h-4 text-orange-500 border-gray-300 rounded focus:ring-orange-500 focus:ring-2 cursor-pointer transition-all duration-200" 
                    disabled={isLoading}
                  />
                  <span className="text-gray-600 group-hover:text-gray-900 transition-colors duration-200 font-medium">Remember me</span>
                </label>

                <Link 
                  to="/forgot-password" 
                  className="text-orange-500 hover:text-orange-600 font-semibold transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-orange-500/20 rounded px-2 py-1 hover:bg-orange-50 text-sm"
                >
                  Forgot password?
                </Link>
              </div>

              {/* SIGN IN BUTTON */}
              <Button 
                type="submit" 
                disabled={isLoading}
                className="w-full bg-gradient-to-r from-orange-500 via-orange-600 to-orange-500 hover:from-orange-600 hover:via-orange-700 hover:to-orange-600 text-white h-11 text-sm font-bold mt-1 rounded-lg shadow-lg shadow-orange-500/25 hover:shadow-xl hover:shadow-orange-500/35 transition-all duration-200 disabled:opacity-70 disabled:cursor-not-allowed transform hover:scale-[1.01] active:scale-[0.99]"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Signing in...
                  </>
                ) : (
                  "Sign In"
                )}
              </Button>
            </form>
          </CardContent>

          <div className="text-center text-sm py-4 px-6 border-t border-gray-100 bg-gray-50/50">
            <p className="text-gray-600 mb-2 font-medium">
              Don't have an account?{" "}
              <Link 
                to="/signup" 
                className="text-orange-500 hover:text-orange-600 font-bold transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-orange-500/20 rounded px-2 py-1 hover:bg-orange-50 inline-block"
              >
                Sign up
              </Link>
            </p>
            <p className="text-xs text-gray-500 leading-relaxed">
              By signing in, you agree to our{" "}
              <Link 
                to="/terms" 
                className="text-orange-500 hover:text-orange-600 underline underline-offset-2 transition-colors duration-200 font-medium"
              >
                Terms of Service
              </Link>
              {" "}and{" "}
              <Link 
                to="/privacy" 
                className="text-orange-500 hover:text-orange-600 underline underline-offset-2 transition-colors duration-200 font-medium"
              >
                Privacy Policy
              </Link>
            </p>
          </div>
        </Card>
        </div>
      </div>
    </div>
  );
}

