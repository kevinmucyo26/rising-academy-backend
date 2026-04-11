import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Mail, Lock, User, Eye, EyeOff, Trophy } from 'lucide-react';
import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'https://rising-academy-backend-7.onrender.com/api';

const LoginRegister = ({ onClose, onLoginSuccess }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    fullName: '',
    age: '',
    position: '',
    skillLevel: '',
    phone: '',
    role: 'player'
  });
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const positions = ['Point Guard', 'Shooting Guard', 'Small Forward', 'Power Forward', 'Center', 'All-Around'];
  const skillLevels = ['Beginner', 'Intermediate', 'Advanced', 'Elite'];
  const roles = ['player', 'coach', 'admin'];

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    setSuccess('');

    try {
      if (isLogin) {
        // Login
        const response = await axios.post(`${API_BASE_URL}/auth/login`, {
          email: formData.email,
          password: formData.password
        });

        const { token, user } = response.data;
        
        // Store token and user info
        localStorage.setItem('token', token);
        localStorage.setItem('user', JSON.stringify(user));
        
        setSuccess('Login successful!');
        onLoginSuccess(user);
        
        setTimeout(() => {
          onClose();
        }, 1000);

      } else {
        // Register
        const registerData = {
          email: formData.email,
          password: formData.password,
          role: formData.role,
          fullName: formData.role === 'admin' ? 'Administrator' : formData.fullName,
          age: formData.role === 'admin' ? 30 : parseInt(formData.age),
          position: formData.role === 'admin' ? 'Administrator' : formData.position,
          skillLevel: formData.role === 'admin' ? 'Expert' : formData.skillLevel,
          phone: formData.role === 'admin' ? '+250788000000' : formData.phone
        };

        const response = await axios.post(`${API_BASE_URL}/auth/register`, registerData);
        
        const { token, user } = response.data;
        
        // Store token and user info
        localStorage.setItem('token', token);
        localStorage.setItem('user', JSON.stringify(user));
        
        setSuccess('Registration successful!');
        onLoginSuccess(user);
        
        setTimeout(() => {
          onClose();
        }, 1000);
      }

    } catch (error) {
      setError(error.response?.data?.error || 'Authentication failed');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-basketball-dark imigongo-pattern flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md"
      >
        <div className="glass-effect rounded-2xl p-8">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center space-x-3">
              <Trophy className="w-8 h-8 text-basketball-orange" />
              <h1 className="kinetic-text text-2xl text-basketball-orange">
                {isLogin ? 'LOGIN' : 'REGISTER'}
              </h1>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-white/10 rounded-lg transition-colors"
            >
              <ArrowLeft className="w-6 h-6 text-white" />
            </button>
          </div>

          {/* Success/Error Messages */}
          {success && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-4 rounded-lg mb-6 bg-green-500/20 border border-green-500 flex items-center space-x-2"
            >
              <span className="text-green-400">{success}</span>
            </motion.div>
          )}

          {error && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-4 rounded-lg mb-6 bg-red-500/20 border border-red-500 flex items-center space-x-2"
            >
              <span className="text-red-400">{error}</span>
            </motion.div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Email */}
            <div className="space-y-2">
              <label className="flex items-center space-x-2 text-white font-semibold">
                <Mail className="w-4 h-4 text-basketball-orange" />
                <span>Email</span>
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:border-basketball-orange focus:outline-none transition-colors"
                placeholder="Enter your email"
              />
            </div>

            {/* Password */}
            <div className="space-y-2">
              <label className="flex items-center space-x-2 text-white font-semibold">
                <Lock className="w-4 h-4 text-basketball-orange" />
                <span>Password</span>
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:border-basketball-orange focus:outline-none transition-colors pr-12"
                  placeholder="Enter your password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-3 text-gray-400 hover:text-white"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>

            {/* Registration Fields */}
            {!isLogin && (
              <React.Fragment>
                <div className="space-y-2">
                  <label className="flex items-center space-x-2 text-white font-semibold">
                    <User className="w-4 h-4 text-basketball-orange" />
                    <span>Account Type</span>
                  </label>
                  <select
                    name="role"
                    value={formData.role}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white focus:border-basketball-orange focus:outline-none transition-colors"
                  >
                    <option value="player" className="bg-basketball-dark">Player</option>
                    <option value="coach" className="bg-basketball-dark">Coach</option>
                    <option value="admin" className="bg-basketball-dark">Admin</option>
                  </select>
                </div>

                {formData.role !== 'admin' && (
                  <div className="space-y-2">
                    <label className="flex items-center space-x-2 text-white font-semibold">
                      <User className="w-4 h-4 text-basketball-orange" />
                      <span>Full Name</span>
                    </label>
                    <input
                      type="text"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleChange}
                      required={formData.role !== 'admin'}
                      className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:border-basketball-orange focus:outline-none transition-colors"
                      placeholder="Enter full name"
                    />
                  </div>
                )}

                {formData.role === 'admin' && (
                  <div className="p-4 bg-yellow-500/20 border border-yellow-500 rounded-lg mb-4">
                    <p className="text-yellow-400 text-sm">
                      <strong>Admin Account:</strong> You're creating an administrator account with full system access.
                    </p>
                  </div>
                )}

                {formData.role !== 'admin' && (
                <React.Fragment>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-white font-semibold">Age</label>
                      <input
                        type="number"
                        name="age"
                        value={formData.age}
                        onChange={handleChange}
                        required
                        min="5"
                        max="25"
                        className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:border-basketball-orange focus:outline-none transition-colors"
                        placeholder="Age"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-white font-semibold">Phone</label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:border-basketball-orange focus:outline-none transition-colors"
                        placeholder="+250..."
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-white font-semibold">Position</label>
                    <select
                      name="position"
                      value={formData.position}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white focus:border-basketball-orange focus:outline-none transition-colors"
                    >
                      <option value="" className="bg-basketball-dark">Select position</option>
                      {positions.map((pos) => (
                        <option key={pos} value={pos} className="bg-basketball-dark">
                          {pos}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-white font-semibold">Skill Level</label>
                    <select
                      name="skillLevel"
                      value={formData.skillLevel}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white focus:border-basketball-orange focus:outline-none transition-colors"
                    >
                      <option value="" className="bg-basketball-dark">Select skill level</option>
                      {skillLevels.map((level) => (
                        <option key={level} value={level} className="bg-basketball-dark">
                          {level}
                        </option>
                      ))}
                    </select>
                  </div>
                </React.Fragment>
              )}
            </React.Fragment>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-4 gradient-orange text-black font-bold rounded-lg transform transition-all duration-300 hover:scale-105 hover:shadow-2xl active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? 'PROCESSING...' : (isLogin ? 'LOGIN' : 'REGISTER')}
            </button>
          </form>

          {/* Toggle Login/Register */}
          <div className="mt-6 text-center">
            <p className="text-gray-300">
              {isLogin ? "Don't have an account?" : "Already have an account?"}
              <button
                type="button"
                onClick={() => {
                  setIsLogin(!isLogin);
                  setError('');
                  setSuccess('');
                }}
                className="ml-2 text-basketball-orange font-semibold hover:underline"
              >
                {isLogin ? 'Register' : 'Login'}
              </button>
            </p>
          </div>

          {/* Test Accounts Info */}
          <div className="mt-6 p-4 bg-white/5 rounded-lg border border-white/10">
            <p className="text-xs text-gray-400 mb-2">Test Accounts:</p>
            <p className="text-xs text-gray-400">Admin: admin@risingbasketball.rw / password123 (may need password fix)</p>
            <p className="text-xs text-gray-400">Player: james@player.rw / password123</p>
            <p className="text-xs text-yellow-400 mb-2">💡 Create new admin account below!</p>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default LoginRegister;
