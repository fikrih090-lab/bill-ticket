import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Wifi, User, Lock, ChevronRight, Eye, EyeOff } from 'lucide-react';
import { Link } from 'react-router-dom';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const defaultAccounts = [
    { email: 'admin@gayuh.id', password: 'admin', role: 'admin', name: 'Admin' },
    { email: 'teknisi1@gayuh.id', password: 'teknisi1', role: 'teknisi', name: 'Budi Pratama' },
    { email: 'teknisi2@gayuh.id', password: 'teknisi2', role: 'teknisi', name: 'Reza Firmansyah' },
    { email: 'teknisi3@gayuh.id', password: 'teknisi3', role: 'teknisi', name: 'Andi Wijaya' },
  ];

  const handleLogin = (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    setTimeout(() => {
      // Cek dari localStorage (akun yang dibuat admin) dulu, lalu default
      const savedUsers = JSON.parse(localStorage.getItem('users') || '[]');
      const allAccounts = [...defaultAccounts, ...savedUsers];
      const user = allAccounts.find(a => a.email === email && a.password === password);

      if (user) {
        localStorage.setItem('role', user.role);
        localStorage.setItem('userName', user.name);
        localStorage.setItem('userEmail', user.email);
        window.location.href = '/admin';
      } else {
        setError('Email atau password salah. Hubungi Admin jika lupa akses.');
      }
      setLoading(false);
    }, 600);
  };

  return (
    <div className="min-h-screen flex items-center justify-center py-12 px-4 relative overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-background">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-primary/20 via-background to-background"></div>
        <div className="absolute bottom-0 right-0 w-full h-full bg-[radial-gradient(ellipse_at_bottom_right,_var(--tw-gradient-stops))] from-cyan-500/20 via-background to-background"></div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-sm w-full glass-card p-8 space-y-7"
      >
        {/* Logo */}
        <div className="text-center">
          <Link to="/" className="inline-flex items-center justify-center mb-5">
            <div className="p-3 bg-primary/10 rounded-2xl hover:bg-primary/20 transition-colors">
              <Wifi className="h-8 w-8 text-primary" />
            </div>
          </Link>
          <h1 className="text-2xl font-extrabold text-foreground">Helpdesk Gayuh</h1>
          <p className="mt-1 text-sm text-muted-foreground">Masuk untuk melanjutkan</p>
        </div>

        {/* Form */}
        <form onSubmit={handleLogin} className="space-y-4">
          <div className="space-y-1">
            <label className="text-sm font-medium text-foreground">Email</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <User className="h-4 w-4 text-muted-foreground" />
              </div>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-secondary border border-border rounded-xl pl-11 pr-4 py-3 text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary transition-all"
                placeholder="email@gayuh.id"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-sm font-medium text-foreground">Password</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Lock className="h-4 w-4 text-muted-foreground" />
              </div>
              <input
                type={showPass ? 'text' : 'password'}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-secondary border border-border rounded-xl pl-11 pr-11 py-3 text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary transition-all"
                placeholder="••••••••"
              />
              <button
                type="button"
                onClick={() => setShowPass(v => !v)}
                className="absolute inset-y-0 right-0 pr-4 flex items-center text-muted-foreground hover:text-foreground transition-colors"
              >
                {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          {error && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-red-500/10 border border-red-500/30 text-red-500 text-xs px-4 py-3 rounded-xl text-center"
            >
              {error}
            </motion.div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="group w-full flex justify-center items-center gap-2 py-3 px-4 rounded-xl font-bold bg-primary text-primary-foreground hover:bg-primary-dark transition-all shadow-lg shadow-primary/25 hover:-translate-y-0.5 disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {loading ? (
              <span className="flex items-center gap-2">
                <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"></path>
                </svg>
                Memproses...
              </span>
            ) : (
              <>
                Masuk
                <ChevronRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </>
            )}
          </button>
        </form>

        <p className="text-center text-xs text-muted-foreground">
          Lupa akses?{' '}
          <span className="text-primary font-medium cursor-pointer hover:underline">Hubungi Admin</span>
        </p>
      </motion.div>
    </div>
  );
};

export default Login;
