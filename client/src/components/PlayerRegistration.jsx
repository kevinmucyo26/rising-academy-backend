import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, User, Calendar, Phone, Target, Trophy, CheckCircle } from 'lucide-react';
import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'https://rising-academy-backend-7.onrender.com/api';

const PlayerRegistration = ({ onClose }) => {
  const [formData, setFormData] = useState({
    full_name: '',
    age: '',
    position: '',
    skill_level: '',
    phone: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const positions = ['Point Guard', 'Shooting Guard', 'Small Forward', 'Power Forward', 'Center', 'All-Around'];
  const skillLevels = ['Beginner', 'Intermediate', 'Advanced', 'Elite'];

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      const response = await axios.post(`${API_BASE_URL}/players/register`, formData);
      setSubmitStatus({ success: true, message: 'Player registered successfully!' });
      setTimeout(() => {
        onClose();
      }, 2000);
    } catch (error) {
      setSubmitStatus({ 
        success: false, 
        message: error.response?.data?.error || 'Registration failed. Please try again.' 
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-basketball-dark imigongo-pattern flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-2xl"
      >
        <div className="glass-effect rounded-2xl p-8">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center space-x-3">
              <Trophy className="w-8 h-8 text-basketball-orange" />
              <h1 className="kinetic-text text-3xl text-basketball-orange">PLAYER REGISTRATION</h1>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-white/10 rounded-lg transition-colors"
            >
              <ArrowLeft className="w-6 h-6 text-white" />
            </button>
          </div>

          {/* Success/Error Message */}
          {submitStatus && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className={`p-4 rounded-lg mb-6 flex items-center space-x-2 ${
                submitStatus.success ? 'bg-green-500/20 border border-green-500' : 'bg-red-500/20 border border-red-500'
              }`}
            >
              {submitStatus.success ? (
                <CheckCircle className="w-5 h-5 text-green-400" />
              ) : (
                <User className="w-5 h-5 text-red-400" />
              )}
              <span className={submitStatus.success ? 'text-green-400' : 'text-red-400'}>
                {submitStatus.message}
              </span>
            </motion.div>
          )}

          {/* Registration Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              {/* Full Name */}
              <div className="space-y-2">
                <label className="flex items-center space-x-2 text-white font-semibold">
                  <User className="w-4 h-4 text-basketball-orange" />
                  <span>Full Name</span>
                </label>
                <input
                  type="text"
                  name="full_name"
                  value={formData.full_name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:border-basketball-orange focus:outline-none transition-colors"
                  placeholder="Enter full name"
                />
              </div>

              {/* Age */}
              <div className="space-y-2">
                <label className="flex items-center space-x-2 text-white font-semibold">
                  <Calendar className="w-4 h-4 text-basketball-orange" />
                  <span>Age</span>
                </label>
                <input
                  type="number"
                  name="age"
                  value={formData.age}
                  onChange={handleChange}
                  required
                  min="5"
                  max="25"
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:border-basketball-orange focus:outline-none transition-colors"
                  placeholder="Age (5-25)"
                />
              </div>

              {/* Position */}
              <div className="space-y-2">
                <label className="flex items-center space-x-2 text-white font-semibold">
                  <Target className="w-4 h-4 text-basketball-orange" />
                  <span>Position</span>
                </label>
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

              {/* Skill Level */}
              <div className="space-y-2">
                <label className="flex items-center space-x-2 text-white font-semibold">
                  <Trophy className="w-4 h-4 text-basketball-orange" />
                  <span>Skill Level</span>
                </label>
                <select
                  name="skill_level"
                  value={formData.skill_level}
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

              {/* Phone */}
              <div className="space-y-2 md:col-span-2">
                <label className="flex items-center space-x-2 text-white font-semibold">
                  <Phone className="w-4 h-4 text-basketball-orange" />
                  <span>Phone Number</span>
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:border-basketball-orange focus:outline-none transition-colors"
                  placeholder="+250 7XX XXX XXX"
                />
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-4 gradient-orange text-black font-bold rounded-lg transform transition-all duration-300 hover:scale-105 hover:shadow-2xl active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? 'REGISTERING...' : 'COMPLETE REGISTRATION'}
            </button>
          </form>

          {/* Program Information */}
          <div className="mt-8 p-6 bg-white/5 rounded-lg border border-white/10">
            <h3 className="kinetic-text text-xl text-basketball-orange mb-4">PROGRAM BENEFITS</h3>
            <ul className="space-y-2 text-gray-300">
              <li className="flex items-center space-x-2">
                <CheckCircle className="w-4 h-4 text-basketball-orange" />
                <span>Professional coaching from certified trainers</span>
              </li>
              <li className="flex items-center space-x-2">
                <CheckCircle className="w-4 h-4 text-basketball-orange" />
                <span>Access to state-of-the-art training facilities</span>
              </li>
              <li className="flex items-center space-x-2">
                <CheckCircle className="w-4 h-4 text-basketball-orange" />
                <span>Competitive tournament opportunities</span>
              </li>
              <li className="flex items-center space-x-2">
                <CheckCircle className="w-4 h-4 text-basketball-orange" />
                <span>Personal skill development tracking</span>
              </li>
            </ul>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default PlayerRegistration;
