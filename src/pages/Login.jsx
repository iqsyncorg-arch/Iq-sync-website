import React, { useState, useRef, useEffect } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import Logo from '../components/Logo';

export default function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('hello.alex@gmail.com');
  const [password, setPassword] = useState('••••••••');
  const [rememberMe, setRememberMe] = useState(true);
  const videoRef = useRef(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.defaultMuted = true;
      videoRef.current.muted = true;
      const playPromise = videoRef.current.play();
      if (playPromise !== undefined) {
        playPromise.catch((error) => {
          console.warn('Autoplay attempt prevented:', error);
        });
      }
    }
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Logging in with ${email}`);
  };

  return (
    <main className="min-h-screen w-full flex items-center justify-center bg-[#ffffff] p-4 sm:p-6 lg:p-8">
      <div className="w-full max-w-5xl bg-white text-slate-900 rounded-[32px] p-3 sm:p-5 lg:p-6 shadow-2xl border border-slate-100/10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-10 items-stretch">
          
          {/* Left Column: 3D Animation Video */}
          <div className="relative rounded-[24px] overflow-hidden bg-slate-100 min-h-[380px] sm:min-h-[460px] md:min-h-[540px] flex items-center justify-center">
            <video
              ref={videoRef}
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-full object-cover rounded-[24px] block"
            >
              <source
                src="https://res.cloudinary.com/dq6gr5zjc/video/upload/v1784640830/watermark-removed-animate_this_h7vjuh.mp4"
                type="video/mp4"
              />
              Your browser does not support the video tag.
            </video>
          </div>

          {/* Right Column: Login Form */}
          <div className="flex flex-col justify-between p-4 sm:p-8 md:py-6 lg:px-10">
            {/* Top Logo / Brand Header */}
            <div className="flex items-center justify-center mb-6">
              <a href="/" aria-label="Home">
                <Logo size="medium" />
              </a>
            </div>

            {/* Title & Subtitle */}
            <div className="text-center mb-8">
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mb-1">
                Welcome Back!
              </h1>
              <p className="text-slate-400 text-xs sm:text-sm font-medium">
                Enter Your Details Below
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Email Input */}
              <div className="space-y-1">
                <label className="block text-xs font-semibold text-slate-400">
                  Email
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.com"
                  required
                  className="w-full py-2 bg-transparent border-b border-slate-300 focus:border-slate-900 focus:outline-none text-slate-900 text-sm font-medium transition-colors"
                />
              </div>

              {/* Password Input */}
              <div className="space-y-1 relative">
                <label className="block text-xs font-semibold text-slate-400">
                  Password
                </label>
                <div className="relative flex items-center">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className="w-full py-2 bg-transparent border-b border-slate-300 focus:border-slate-900 focus:outline-none text-slate-900 text-sm font-medium transition-colors pr-9"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-0 text-slate-400 hover:text-slate-700 transition-colors p-1"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              {/* Remember Me & Forgot Password */}
              <div className="flex items-center justify-between text-xs pt-1">
                <label className="flex items-center gap-2 cursor-pointer text-slate-600 select-none font-medium">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="w-4 h-4 rounded border-slate-300 text-slate-900 focus:ring-slate-900"
                  />
                  Remember me
                </label>
                <a
                  href="#forgot"
                  className="text-slate-400 hover:text-slate-700 font-medium transition-colors"
                >
                  Forgot password?
                </a>
              </div>

              {/* Action Buttons */}
              <div className="space-y-3 pt-2">
                {/* Primary Log In Button */}
                <button
                  type="submit"
                  className="btn-primary-fill w-full py-3.5 px-6 font-semibold text-sm active:scale-[0.99]"
                >
                  Login IQHub
                </button>

                {/* Google Sign In Button */}
                <button
                  type="button"
                  className="w-full py-3.5 px-6 rounded-full bg-[#F3F4F6] hover:bg-[#E5E7EB] text-slate-800 font-semibold text-sm flex items-center justify-center gap-2.5 transition-all duration-200 active:scale-[0.99]"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24">
                    <path
                      fill="#4285F4"
                      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                    />
                    <path
                      fill="#34A853"
                      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                    />
                    <path
                      fill="#FBBC05"
                      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                    />
                    <path
                      fill="#EA4335"
                      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                    />
                  </svg>
                  <span>Log in with Google</span>
                </button>
              </div>
            </form>

            {/* Footer Text */}
            <div className="text-center mt-6 text-xs text-slate-400 font-medium">
              Don't have an account?{' '}
              <a href="#signup" className="text-slate-900 font-bold hover:underline">
                Sign Up
              </a>
            </div>
          </div>

        </div>
      </div>
    </main>
  );
}
