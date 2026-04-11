import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Calendar, Trophy, Target, Clock, MapPin, User, Award, TrendingUp, BookOpen } from 'lucide-react';
import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'https://rising-academy-backend-7.onrender.com/api';

const PlayerDashboard = ({ user, onClose }) => {
  const [activeTab, setActiveTab] = useState('profile');
  const [playerProfile, setPlayerProfile] = useState(null);
  const [mySessions, setMySessions] = useState([]);
  const [myEvaluations, setMyEvaluations] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    fetchPlayerData();
  }, []);

  const fetchPlayerData = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem('token');
      const config = {
        headers: { Authorization: `Bearer ${token}` }
      };

      // Get player profile
      const profileResponse = await axios.get(`${API_BASE_URL}/auth/player/profile`, config);
      
      // Get player's registered sessions
      const sessionsResponse = await axios.get(`${API_BASE_URL}/player/sessions`, config);
      
      // Get player's skill evaluations
      const evaluationsResponse = await axios.get(`${API_BASE_URL}/player/evaluations`, config);

      setPlayerProfile(profileResponse.data);
      setMySessions(sessionsResponse.data);
      setMyEvaluations(evaluationsResponse.data);
    } catch (error) {
      setError('Failed to fetch player data');
    } finally {
      setLoading(false);
    }
  };

  const handleRegisterForSession = async (sessionId) => {
    try {
      const token = localStorage.getItem('token');
      const config = {
        headers: { Authorization: `Bearer ${token}` }
      };

      await axios.post(`${API_BASE_URL}/sessions/${sessionId}/register`, {}, config);
      
      setSuccess('Successfully registered for session!');
      fetchPlayerData();
    } catch (error) {
      setError('Failed to register for session');
    }
  };

  const getSessionStatus = (session) => {
    const now = new Date();
    const sessionTime = new Date(session.start_time);
    
    if (sessionTime > now) {
      return { text: 'Upcoming', color: 'blue' };
    } else if (sessionTime.toDateString() === now.toDateString()) {
      return { text: 'Today', color: 'green' };
    } else {
      return { text: 'Completed', color: 'gray' };
    }
  };

  const getSkillLevel = () => {
    if (!playerProfile) return 'Beginner';
    
    const avgScore = myEvaluations.reduce((acc, evaluation) => acc + evaluation.score, 0) / myEvaluations.length || 0;
    
    if (avgScore >= 90) return 'Expert';
    if (avgScore >= 75) return 'Advanced';
    if (avgScore >= 60) return 'Intermediate';
    return 'Beginner';
  };

  const getAttendanceRate = () => {
    const completedSessions = mySessions.filter(s => new Date(s.start_time) < new Date());
    const attendedSessions = completedSessions.filter(s => s.attendance_status === 'present');
    
    if (completedSessions.length === 0) return 0;
    return Math.round((attendedSessions.length / completedSessions.length) * 100);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-basketball-dark imigongo-pattern flex items-center justify-center">
        <div className="text-white text-center">
          <Trophy className="w-16 h-16 text-basketball-orange mx-auto mb-4 animate-pulse" />
          <p>Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-basketball-dark imigongo-pattern p-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center space-x-4">
            <button
              onClick={onClose}
              className="p-3 glass-effect rounded-lg hover:bg-white/10 transition-colors"
            >
              <ArrowLeft className="w-6 h-6 text-white" />
            </button>
            <div>
              <h1 className="kinetic-text text-3xl text-basketball-orange">PLAYER DASHBOARD</h1>
              <p className="text-gray-300">Track your basketball journey</p>
            </div>
          </div>
          <div className="text-white">
            <span className="text-sm text-gray-400">Player:</span>
            <p className="font-semibold">{playerProfile?.full_name || user.email}</p>
          </div>
        </div>

        {/* Messages */}
        {error && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-4 rounded-lg mb-6 bg-red-500/20 border border-red-500"
          >
            <span className="text-red-400">{error}</span>
          </motion.div>
        )}

        {success && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-4 rounded-lg mb-6 bg-green-500/20 border border-green-500"
          >
            <span className="text-green-400">{success}</span>
          </motion.div>
        )}

        {/* Player Stats Cards */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-effect rounded-2xl p-6"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-white">Skill Level</h3>
              <Trophy className="w-8 h-8 text-basketball-orange" />
            </div>
            <p className="text-3xl font-bold text-basketball-orange">{getSkillLevel()}</p>
            <p className="text-sm text-gray-400">Current level</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="glass-effect rounded-2xl p-6"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-white">Sessions</h3>
              <Calendar className="w-8 h-8 text-basketball-orange" />
            </div>
            <p className="text-3xl font-bold text-blue-400">{mySessions.length}</p>
            <p className="text-sm text-gray-400">Total registered</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="glass-effect rounded-2xl p-6"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-white">Attendance</h3>
              <Target className="w-8 h-8 text-basketball-orange" />
            </div>
            <p className="text-3xl font-bold text-green-400">{getAttendanceRate()}%</p>
            <p className="text-sm text-gray-400">Attendance rate</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="glass-effect rounded-2xl p-6"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-white">Evaluations</h3>
              <Award className="w-8 h-8 text-basketball-orange" />
            </div>
            <p className="text-3xl font-bold text-purple-400">{myEvaluations.length}</p>
            <p className="text-sm text-gray-400">Completed</p>
          </motion.div>
        </div>

        {/* Tabs */}
        <div className="flex space-x-1 mb-8 glass-effect p-2 rounded-xl">
          {[
            { id: 'profile', label: 'My Profile', icon: User, count: 1 },
            { id: 'sessions', label: 'My Sessions', icon: Calendar, count: mySessions.length },
            { id: 'evaluations', label: 'Evaluations', icon: Award, count: myEvaluations.length }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 flex items-center justify-center space-x-2 py-3 px-4 rounded-lg transition-all ${
                activeTab === tab.id
                  ? 'gradient-orange text-black font-semibold'
                  : 'text-gray-300 hover:bg-white/10'
              }`}
            >
              <tab.icon className="w-5 h-5" />
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="glass-effect rounded-2xl p-8">
          {/* Profile Tab */}
          {activeTab === 'profile' && playerProfile && (
            <div>
              <h2 className="kinetic-text text-2xl text-white mb-6">My Profile</h2>
              
              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <div className="p-6 bg-white/5 rounded-xl">
                    <h3 className="text-lg font-semibold text-white mb-4">Personal Information</h3>
                    <div className="space-y-3">
                      <div>
                        <p className="text-sm text-gray-400">Full Name</p>
                        <p className="text-white font-semibold">{playerProfile.full_name}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-400">Age</p>
                        <p className="text-white font-semibold">{playerProfile.age} years</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-400">Position</p>
                        <p className="text-white font-semibold">{playerProfile.position}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-400">Skill Level</p>
                        <p className="text-white font-semibold">{playerProfile.skill_level}</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="p-6 bg-white/5 rounded-xl">
                    <h3 className="text-lg font-semibold text-white mb-4">Performance Stats</h3>
                    <div className="space-y-3">
                      <div>
                        <p className="text-sm text-gray-400">Current Skill Level</p>
                        <p className="text-white font-semibold">{getSkillLevel()}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-400">Attendance Rate</p>
                        <p className="text-white font-semibold">{getAttendanceRate()}%</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-400">Sessions Attended</p>
                        <p className="text-white font-semibold">
                          {mySessions.filter(s => s.attendance_status === 'present').length} / {mySessions.length}
                        </p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-400">Member Since</p>
                        <p className="text-white font-semibold">
                          {new Date(playerProfile.created_at).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Sessions Tab */}
          {activeTab === 'sessions' && (
            <div>
              <h2 className="kinetic-text text-2xl text-white mb-6">My Training Sessions</h2>
              
              {mySessions.length === 0 ? (
                <div className="text-center py-8">
                  <Calendar className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-400">No training sessions registered yet</p>
                  <p className="text-sm text-gray-500 mt-2">Register for upcoming sessions to track your progress</p>
                </div>
              ) : (
                <div className="grid gap-6">
                  {mySessions.map((session) => {
                    const status = getSessionStatus(session);
                    return (
                      <motion.div
                        key={session.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="p-6 bg-white/5 rounded-xl border border-white/10 hover:bg-white/10 transition-colors"
                      >
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center space-x-3 mb-3">
                              <h3 className="text-xl font-semibold text-white">{session.session_name}</h3>
                              <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                                status.color === 'blue' ? 'bg-blue-500/20 text-blue-400' :
                                status.color === 'green' ? 'bg-green-500/20 text-green-400' :
                                'bg-gray-500/20 text-gray-400'
                              }`}>
                                {status.text}
                              </span>
                            </div>
                            
                            <div className="space-y-2 text-gray-300">
                              <p className="flex items-center">
                                <Calendar className="w-4 h-4 mr-2" />
                                {new Date(session.start_time).toLocaleDateString()} at {new Date(session.start_time).toLocaleTimeString()}
                              </p>
                              <p className="flex items-center">
                                <MapPin className="w-4 h-4 mr-2" />
                                {session.location}
                              </p>
                              <p className="flex items-center">
                                <User className="w-4 h-4 mr-2" />
                                Coach: {session.coach_name}
                              </p>
                            </div>

                            {session.description && (
                              <p className="text-gray-400 mt-3">{session.description}</p>
                            )}

                            <div className="flex items-center space-x-2 mt-4">
                              <span className={`px-2 py-1 rounded-full text-xs ${
                                session.attendance_status === 'present' ? 'bg-green-500/20 text-green-400' :
                                session.attendance_status === 'absent' ? 'bg-red-500/20 text-red-400' :
                                'bg-yellow-500/20 text-yellow-400'
                              }`}>
                                {session.attendance_status || 'Not Marked'}
                              </span>
                            </div>
                          </div>

                          {status.color === 'blue' && !session.registered && (
                            <button
                              onClick={() => handleRegisterForSession(session.id)}
                              className="px-4 py-2 gradient-orange text-black font-semibold rounded-lg hover:scale-105 transition-transform"
                            >
                              Register
                            </button>
                          )}
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* Evaluations Tab */}
          {activeTab === 'evaluations' && (
            <div>
              <h2 className="kinetic-text text-2xl text-white mb-6">Skill Evaluations</h2>
              
              {myEvaluations.length === 0 ? (
                <div className="text-center py-8">
                  <Award className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-400">No skill evaluations yet</p>
                  <p className="text-sm text-gray-500 mt-2">Attend training sessions to get evaluated</p>
                </div>
              ) : (
                <div className="grid md:grid-cols-2 gap-6">
                  {myEvaluations.map((evaluation) => (
                    <motion.div
                      key={evaluation.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="p-6 bg-white/5 rounded-xl border border-white/10 hover:bg-white/10 transition-colors"
                    >
                      <div className="flex items-center justify-between mb-4">
                        <h3 className="text-lg font-semibold text-white">{evaluation.skill_category}</h3>
                        <div className="flex items-center space-x-2">
                          <Trophy className="w-5 h-5 text-basketball-orange" />
                          <span className="text-2xl font-bold text-white">{evaluation.score}</span>
                        </div>
                      </div>
                      
                      <div className="space-y-2 text-sm text-gray-300">
                        <p><strong>Date:</strong> {new Date(evaluation.evaluated_at).toLocaleDateString()}</p>
                        <p><strong>Coach:</strong> {evaluation.coach_name}</p>
                        <p><strong>Session:</strong> {evaluation.session_name}</p>
                      </div>

                      <div className="mt-4">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm text-gray-400">Performance</span>
                          <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                            evaluation.score >= 90 ? 'bg-green-500/20 text-green-400' :
                            evaluation.score >= 75 ? 'bg-blue-500/20 text-blue-400' :
                            evaluation.score >= 60 ? 'bg-yellow-500/20 text-yellow-400' :
                            'bg-red-500/20 text-red-400'
                          }`}>
                            {evaluation.score >= 90 ? 'Excellent' :
                             evaluation.score >= 75 ? 'Good' :
                             evaluation.score >= 60 ? 'Average' : 'Needs Improvement'}
                          </span>
                        </div>
                        <div className="w-full bg-white/10 rounded-full h-2">
                          <div 
                            className={`h-2 rounded-full ${
                              evaluation.score >= 90 ? 'bg-green-400' :
                              evaluation.score >= 75 ? 'bg-blue-400' :
                              evaluation.score >= 60 ? 'bg-yellow-400' : 'bg-red-400'
                            }`}
                            style={{ width: `${evaluation.score}%` }}
                          />
                        </div>
                      </div>

                      {evaluation.feedback && (
                        <div className="mt-4 p-3 bg-white/5 rounded-lg">
                          <p className="text-sm text-gray-300"><strong>Coach Feedback:</strong></p>
                          <p className="text-sm text-gray-400 mt-1">{evaluation.feedback}</p>
                        </div>
                      )}
                    </motion.div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PlayerDashboard;
