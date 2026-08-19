import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Flame, Lock, Mail, ArrowRight, ShieldCheck, Zap } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

export const Login: React.FC = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const { addToast } = useToast();

  const [email, setEmail] = useState('rider@redline.dev');
  const [password, setPassword] = useState('redline650');
  const [rememberMe, setRememberMe] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      setError('Please enter your email and password');
      return;
    }

    setError('');
    setIsLoading(true);

    try {
      const success = await login(email, password);
      if (success) {
        addToast({
          title: 'Welcome Back, Rider!',
          message: 'Telemetry synchronized. Accelerating into dashboard.',
          type: 'success',
        });
        navigate('/dashboard');
      } else {
        setError('Invalid credentials.');
      }
    } catch {
      setError('Authentication failed. Please retry.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setIsLoading(true);
    await new Promise((res) => setTimeout(res, 600));
    await login('rider.google@redline.dev');
    addToast({
      title: 'Google Authentication Verified',
      message: 'Signed in via Google OAuth.',
      type: 'success',
    });
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen bg-[#080808] text-[#F5F5F5] flex flex-col md:flex-row">
      {/* Left Column: GT650 Café-Racer Mechanical Brand Visual */}
      <div className="hidden md:flex md:w-1/2 bg-[#0d0d0d] border-r border-[#292929] relative flex-col justify-between p-12 overflow-hidden">
        {/* Background Red Ambient Glow & Texture */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/4 -left-20 w-96 h-96 bg-[#B5121B]/15 blur-[120px] rounded-full" />
          <div className="absolute bottom-10 right-0 w-80 h-80 bg-[#780A10]/15 blur-[100px] rounded-full" />
          <div className="absolute inset-0 bg-[radial-gradient(#292929_1px,transparent_1px)] [background-size:24px_24px] opacity-25" />
        </div>

        {/* Brand Logo */}
        <div className="relative z-10">
          <Link to="/" className="inline-flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#B5121B] to-[#780A10] p-[1px] shadow-[0_0_20px_rgba(181,18,27,0.4)] flex items-center justify-center">
              <div className="w-full h-full bg-[#121212] rounded-[11px] flex items-center justify-center">
                <Flame className="w-5 h-5 text-[#B5121B] group-hover:scale-110 transition-transform" />
              </div>
            </div>
            <div>
              <span className="font-extrabold text-xl tracking-widest text-[#F5F5F5]">
                RED<span className="text-[#B5121B]">LINE</span>
              </span>
              <span className="text-[10px] block font-mono text-[#929292] -mt-1 tracking-wider">
                GT650 ARCHITECTURE
              </span>
            </div>
          </Link>
        </div>

        {/* Middle Statement & RPM Graphics */}
        <div className="relative z-10 my-auto max-w-md">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#121212] border border-[#292929] text-[11px] font-mono text-[#929292] mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-[#35C759] shadow-[0_0_6px_#35C759]" />
            <span>SESSION ENGINE READY</span>
          </div>

          <h2 className="text-4xl font-extrabold tracking-tight text-[#F5F5F5] mb-4 leading-tight">
            High Performance Job Aggregation.
          </h2>
          <p className="text-sm text-[#929292] leading-relaxed">
            Real-time pipelines syncing 12,480+ positions with sub-second query latency and instant
            application tracking.
          </p>

          {/* Mini Telemetry Widget */}
          <div className="mt-8 p-4 rounded-xl bg-[#121212] border border-[#292929] grid grid-cols-2 gap-4 text-xs font-mono">
            <div>
              <span className="text-[#929292] text-[10px] block">ENGINE CLOCK</span>
              <span className="text-[#F5F5F5] font-bold text-sm">7,200 RPM</span>
            </div>
            <div>
              <span className="text-[#929292] text-[10px] block">VALIDATION RATE</span>
              <span className="text-[#35C759] font-bold text-sm">96.8% VALID</span>
            </div>
          </div>
        </div>

        {/* Bottom Tagline */}
        <div className="relative z-10 text-xs font-mono text-[#929292]">
          "Accelerate Your Career." — REDLINE Systems
        </div>
      </div>

      {/* Right Column: Split-Screen Login Form */}
      <div className="w-full md:w-1/2 flex items-center justify-center p-6 sm:p-12">
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-md space-y-6"
        >
          {/* Mobile Header */}
          <div className="md:hidden flex items-center gap-3 mb-6">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-[#B5121B] flex items-center justify-center">
                <Flame className="w-4 h-4 text-white" />
              </div>
              <span className="font-extrabold text-lg tracking-wider text-white">REDLINE</span>
            </Link>
          </div>

          <div>
            <h1 className="text-3xl font-extrabold text-[#F5F5F5] tracking-tight">
              Welcome Back
            </h1>
            <p className="text-sm text-[#929292] mt-1.5">
              Enter your credentials to access your pilot dashboard.
            </p>
          </div>

          {error && (
            <div className="p-3 bg-[#780A10]/20 border border-[#B5121B]/40 text-[#F5F5F5] text-xs rounded-xl flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#B5121B]" />
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              label="Email Address"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="rider@redline.dev"
              leftIcon={<Mail className="w-4 h-4" />}
            />

            <Input
              label="Password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              leftIcon={<Lock className="w-4 h-4" />}
            />

            <div className="flex items-center justify-between text-xs">
              <label className="flex items-center gap-2 text-[#929292] cursor-pointer">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-4 h-4 accent-[#B5121B] rounded cursor-pointer"
                />
                <span>Remember me</span>
              </label>

              <button
                type="button"
                onClick={() =>
                  addToast({
                    title: 'Password Reset',
                    message: 'Demo mode: Default password is "redline650".',
                    type: 'info',
                  })
                }
                className="text-[#B5121B] hover:underline font-semibold"
              >
                Forgot Password?
              </button>
            </div>

            <Button
              type="submit"
              variant="primary"
              size="lg"
              className="w-full font-bold uppercase tracking-wider font-mono text-sm"
              isLoading={isLoading}
              rightIcon={<ArrowRight className="w-4 h-4" />}
            >
              LOGIN
            </Button>
          </form>

          {/* OR Divider */}
          <div className="relative flex items-center justify-center my-6">
            <div className="border-t border-[#292929] w-full" />
            <span className="bg-[#080808] px-3 text-[11px] font-mono text-[#929292] uppercase absolute">
              OR
            </span>
          </div>

          {/* Continue with Google */}
          <Button
            type="button"
            variant="secondary"
            size="lg"
            className="w-full flex items-center justify-center gap-3 font-semibold text-sm"
            onClick={handleGoogleLogin}
            disabled={isLoading}
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24">
              <path
                fill="#EA4335"
                d="M12 5c1.5 0 2.8.5 3.9 1.5l2.9-2.9C17 1.8 14.7 1 12 1 7.5 1 3.7 3.6 1.9 7.3l3.7 2.9C6.5 7.3 9 5 12 5z"
              />
              <path
                fill="#4285F4"
                d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5c-.3 1.5-1.1 2.8-2.4 3.7l3.7 2.9c2.2-2 3.7-5 3.7-8.8z"
              />
              <path
                fill="#FBBC05"
                d="M5.6 14.8c-.2-.7-.4-1.5-.4-2.3s.2-1.6.4-2.3L1.9 7.3C.7 9.7 0 12.3 0 15s.7 5.3 1.9 7.7l3.7-2.9z"
              />
              <path
                fill="#34A853"
                d="M12 23c3.2 0 6-1.1 8-3l-3.7-2.9c-1.1.7-2.5 1.2-4.3 1.2-3 0-5.5-2.3-6.4-5.2L1.9 16c1.8 3.7 5.6 7 10.1 7z"
              />
            </svg>
            Continue with Google
          </Button>

          <p className="text-center text-xs text-[#929292]">
            Don't have an account?{' '}
            <Link to="/signup" className="text-[#B5121B] hover:underline font-bold">
              Create Account
            </Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default Login;
