import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Calendar, Users, Trophy, Clock, MapPin, CheckCircle, XCircle, AlertCircle, Edit, Eye } from 'lucide-react';
import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'https://rising-academy-backend-7.onrender.com/api';

const CoachDashboard = ({ user, onClose }) => {
  const [activeTab, setActiveTab] = useState('sessions');
  const [mySessions, setMySessions] = useState([]);
  const [myPlayers, setMyPlayers] = useState([]);
  const [allPlayers, setAllPlayers] = useState([]);
  const [sessionDetails, setSessionDetails] = useState(null);
  const [showRegistration, setShowRegistration] = useState(false);
  const [selectedSession, setSelectedSession] = useState(null);
  const [attendanceData, setAttendanceData] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    fetchCoachData();
  }, []);

  const fetchCoachData = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem('token');
      const config = {
        headers: { Authorization: `Bearer ${token}` }
      };

      // Get coach profile info
      const coachResponse = await axios.get(`${API_BASE_URL}/auth/coach/profile`, config);
      
      // Get coach's sessions
      const sessionsResponse = await axios.get(`${API_BASE_URL}/coach/sessions`, config);
      
      // Get coach's players
      const playersResponse = await axios.get(`${API_BASE_URL}/coach/players`, config);

      // Get all available players for registration
      const allPlayersResponse = await axios.get(`${API_BASE_URL}/players`, config);

      setMySessions(sessionsResponse.data);
      setMyPlayers(playersResponse.data);
      setAllPlayers(allPlayersResponse.data);
    } catch (error) {
      setError('Failed to fetch coach data');
    } finally {
      setLoading(false);
    }
  };

  const handleRegisterPlayers = async (sessionId, playerIds) => {
    try {
      const token = localStorage.getItem('token');
      const config = {
        headers: { Authorization: `Bearer ${token}` }
      };

      // Register each player for the session
      for (const playerId of playerIds) {
        await axios.post(`${API_BASE_URL}/coach/sessions/${sessionId}/register-player`, {
          player_id: playerId
        }, config);
      }

      setSuccess(`Successfully registered ${playerIds.length} players for session!`);
      setShowRegistration(false);
      setSelectedSession(null);
      fetchCoachData();
    } catch (error) {
      setError('Failed to register players');
    }
  };

  const handleUpdateSession = async (sessionId, updates) => {
    try {
      const token = localStorage.getItem('token');
      const config = {
        headers: { Authorization: `Bearer ${token}` }
      };

      await axios.put(`${API_BASE_URL}/coach/sessions/${sessionId}`, updates, config);
      setSuccess('Session updated successfully!');
      fetchCoachData();
    } catch (error) {
      setError('Failed to update session');
    }
  };

  const handleMarkAttendance = async (playerId, sessionId, status) => {
    try {
      const token = localStorage.getItem('token');
      const config = {
        headers: { Authorization: `Bearer ${token}` }
      };

      await axios.post(`${API_BASE_URL}/coach/attendance`, {
        player_id: playerId,
        session_id: sessionId,
        status: status
      }, config);

      // Update local attendance state
      setAttendanceData(prev => ({
        ...prev,
        [`${sessionId}-${playerId}`]: status
      }));

      setSuccess(`Marked ${status === 'present' ? 'present' : 'absent'} successfully!`);
    } catch (error) {
      console.error('Attendance marking error:', error);
      setError(error.response?.data?.error || 'Failed to mark attendance');
    }
  };

  const getSessionStats = () => {
    const total = mySessions.length;
    const upcoming = mySessions.filter(s => new Date(s.start_time) > new Date()).length;
    const completed = mySessions.filter(s => new Date(s.start_time) <= new Date()).length;
    
    return { total, upcoming, completed };
  };

  const getPlayerStats = () => {
    const total = myPlayers.length;
    const present = myPlayers.filter(p => p.attendance_status === 'present').length;
    const absent = myPlayers.filter(p => p.attendance_status === 'absent').length;
    const notMarked = myPlayers.filter(p => !p.attendance_status || p.attendance_status === 'registered').length;
    
    return { total, present, absent, notMarked };
  };

  const stats = getSessionStats();
  const playerStats = getPlayerStats();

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
              <h1 className="kinetic-text text-3xl text-basketball-orange">COACH DASHBOARD</h1>
              <p className="text-gray-300">Manage your training sessions and players</p>
            </div>
          </div>
          <div className="text-white">
            <span className="text-sm text-gray-400">Coach:</span>
            <p className="font-semibold">{user.email}</p>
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

        {/* Stats Cards */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-effect rounded-2xl p-6"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-semibold text-white">Training Sessions</h3>
              <Calendar className="w-8 h-8 text-basketball-orange" />
            </div>
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center">
                <p className="text-3xl font-bold text-basketball-orange">{stats.total}</p>
                <p className="text-sm text-gray-400">Total</p>
              </div>
              <div className="text-center">
                <p className="text-3xl font-bold text-green-400">{stats.upcoming}</p>
                <p className="text-sm text-gray-400">Upcoming</p>
              </div>
              <div className="text-center">
                <p className="text-3xl font-bold text-blue-400">{stats.completed}</p>
                <p className="text-sm text-gray-400">Completed</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="glass-effect rounded-2xl p-6"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-semibold text-white">My Players</h3>
              <Users className="w-8 h-8 text-basketball-orange" />
            </div>
            <div className="grid grid-cols-4 gap-4">
              <div className="text-center">
                <p className="text-3xl font-bold text-basketball-orange">{playerStats.total}</p>
                <p className="text-sm text-gray-400">Total</p>
              </div>
              <div className="text-center">
                <p className="text-3xl font-bold text-green-400">{playerStats.present}</p>
                <p className="text-sm text-gray-400">Present</p>
              </div>
              <div className="text-center">
                <p className="text-3xl font-bold text-red-400">{playerStats.absent}</p>
                <p className="text-sm text-gray-400">Absent</p>
              </div>
              <div className="text-center">
                <p className="text-3xl font-bold text-yellow-400">{playerStats.notMarked}</p>
                <p className="text-sm text-gray-400">Not Marked</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Tabs */}
        <div className="flex space-x-1 mb-8 glass-effect p-2 rounded-xl">
          {[
            { id: 'sessions', label: 'My Sessions', icon: Calendar, count: mySessions.length },
            { id: 'players', label: 'My Players', icon: Users, count: myPlayers.length }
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
              <span className="px-2 py-1 bg-white/20 rounded-full text-xs">
                {tab.count}
              </span>
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="glass-effect rounded-2xl p-8">
          {/* Sessions Tab */}
          {activeTab === 'sessions' && (
            <div>
              <h2 className="kinetic-text text-2xl text-white mb-6">My Training Sessions</h2>
              
              {loading ? (
                <div className="text-center py-8">
                  <p className="text-gray-400">Loading sessions...</p>
                </div>
              ) : mySessions.length === 0 ? (
                <div className="text-center py-8">
                  <Calendar className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-400">No training sessions assigned yet</p>
                </div>
              ) : (
                <div className="grid gap-6">
                  {mySessions.map((session) => (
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
                              new Date(session.start_time) > new Date()
                                ? 'bg-green-500/20 text-green-400'
                                : 'bg-blue-500/20 text-blue-400'
                            }`}>
                              {new Date(session.start_time) > new Date() ? 'Upcoming' : 'Completed'}
                            </span>
                          </div>
                          
                          <div className="space-y-2 text-gray-300 mb-4">
                            <p className="flex items-center">
                              <Calendar className="w-4 h-4 mr-2" />
                              {new Date(session.start_time).toLocaleDateString()} at {new Date(session.start_time).toLocaleTimeString()}
                            </p>
                            <p className="flex items-center">
                              <MapPin className="w-4 h-4 mr-2" />
                              {session.location}
                            </p>
                            <p className="flex items-center">
                              <Users className="w-4 h-4 mr-2" />
                              {session.player_count || 0} players registered
                            </p>
                          </div>

                          {session.description && (
                            <p className="text-gray-400 mb-4">{session.description}</p>
                          )}

                          {/* Players in this session */}
                          {session.players && session.players.length > 0 && (
                            <div className="mt-4">
                              <h4 className="text-sm font-semibold text-gray-300 mb-2">Registered Players:</h4>
                              <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                                {session.players.map((player) => (
                                  <div key={player.id} className="flex items-center space-x-2 p-2 bg-white/5 rounded-lg">
                                    <Trophy className="w-4 h-4 text-basketball-orange" />
                                    <span className="text-sm text-gray-300">{player.full_name}</span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>

                        <div className="flex space-x-2">
                          <button
                            onClick={() => {
                              setSelectedSession(session);
                              setShowRegistration(true);
                            }}
                            className="p-2 bg-green-500/20 border border-green-500 rounded-lg hover:bg-green-500/30 transition-colors"
                            title="Register Players"
                          >
                            <Users size={16} className="text-green-400" />
                          </button>
                          <button
                            onClick={() => setSessionDetails(session)}
                            className="p-2 bg-blue-500/20 border border-blue-500 rounded-lg hover:bg-blue-500/30 transition-colors"
                          >
                            <Eye size={16} className="text-blue-400" />
                          </button>
                          <button
                            onClick={() => handleUpdateSession(session.id, { status: 'updated' })}
                            className="p-2 bg-yellow-500/20 border border-yellow-500 rounded-lg hover:bg-yellow-500/30 transition-colors"
                          >
                            <Edit size={16} className="text-yellow-400" />
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Players Tab */}
          {activeTab === 'players' && (
            <div>
              <h2 className="kinetic-text text-2xl text-white mb-6">My Players</h2>
              
              {loading ? (
                <div className="text-center py-8">
                  <p className="text-gray-400">Loading players...</p>
                </div>
              ) : myPlayers.length === 0 ? (
                <div className="text-center py-8">
                  <Users className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-400">No players assigned to your sessions yet</p>
                </div>
              ) : (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {myPlayers.map((player) => (
                    <motion.div
                      key={player.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="p-6 bg-white/5 rounded-xl border border-white/10 hover:bg-white/10 transition-colors"
                    >
                      <div className="flex items-center space-x-3 mb-4">
                        <div className="w-12 h-12 gradient-orange rounded-full flex items-center justify-center">
                          <Trophy className="w-6 h-6 text-black" />
                        </div>
                        <div>
                          <h3 className="text-lg font-semibold text-white">{player.full_name}</h3>
                          <p className="text-sm text-basketball-orange">{player.position}</p>
                        </div>
                      </div>

                      <div className="space-y-2 text-sm text-gray-300 mb-4">
                        <p>Age: {player.age}</p>
                        <p>Skill: {player.skill_level}</p>
                        <p>Phone: {player.phone}</p>
                        <p>Status: 
                          <span className={`ml-2 px-2 py-1 rounded-full text-xs ${
                            player.status === 'active' 
                              ? 'bg-green-500/20 text-green-400' 
                              : 'bg-yellow-500/20 text-yellow-400'
                          }`}>
                            {player.status || 'active'}
                          </span>
                        </p>
                      </div>

                      <div className="space-y-2">
                      <div className="flex items-center space-x-2">
                        <span className="text-sm text-gray-400">Attendance Status:</span>
                        <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                          attendanceData[`${player.session_id || 'unknown'}-${player.id}`] === 'present' 
                            ? 'bg-green-500/20 text-green-400'
                            : attendanceData[`${player.session_id || 'unknown'}-${player.id}`] === 'absent'
                            ? 'bg-red-500/20 text-red-400'
                            : 'bg-yellow-500/20 text-yellow-400'
                        }`}>
                          {attendanceData[`${player.session_id || 'unknown'}-${player.id}`] || 'Not Marked'}
                        </span>
                      </div>
                      
                      <div className="flex space-x-2">
                        <button
                          onClick={() => handleMarkAttendance(player.id, player.session_id, 'present')}
                          className="flex-1 py-2 bg-green-500/20 border border-green-500 rounded-lg text-green-400 hover:bg-green-500/30 transition-colors"
                        >
                          <CheckCircle size={16} className="inline mr-1" />
                          Present
                        </button>
                        <button
                          onClick={() => handleMarkAttendance(player.id, player.session_id, 'absent')}
                          className="flex-1 py-2 bg-red-500/20 border border-red-500 rounded-lg text-red-400 hover:bg-red-500/30 transition-colors"
                        >
                          <XCircle size={16} className="inline mr-1" />
                          Absent
                        </button>
                      </div>
                    </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Session Details Modal */}
        {sessionDetails && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="w-full max-w-2xl glass-effect rounded-2xl p-8"
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="kinetic-text text-2xl text-white">Session Details</h3>
                <button
                  onClick={() => setSessionDetails(null)}
                  className="p-2 hover:bg-white/10 rounded-lg"
                >
                  <XCircle className="w-6 h-6 text-white" />
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <h4 className="text-lg font-semibold text-white mb-2">{sessionDetails.session_name}</h4>
                  <div className="space-y-2 text-gray-300">
                    <p className="flex items-center">
                      <Calendar className="w-4 h-4 mr-2" />
                      {new Date(sessionDetails.start_time).toLocaleDateString()} at {new Date(sessionDetails.start_time).toLocaleTimeString()}
                    </p>
                    <p className="flex items-center">
                      <MapPin className="w-4 h-4 mr-2" />
                      {sessionDetails.location}
                    </p>
                  </div>
                </div>

                {sessionDetails.description && (
                  <div>
                    <h5 className="text-white font-semibold mb-2">Description</h5>
                    <p className="text-gray-300">{sessionDetails.description}</p>
                  </div>
                )}

                {sessionDetails.players && sessionDetails.players.length > 0 && (
                  <div>
                    <h5 className="text-white font-semibold mb-2">Registered Players ({sessionDetails.players.length})</h5>
                    <div className="space-y-2">
                      {sessionDetails.players.map((player) => (
                        <div key={player.id} className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                          <div className="flex items-center space-x-3">
                            <Trophy className="w-4 h-4 text-basketball-orange" />
                            <div>
                              <p className="text-sm text-white">{player.full_name}</p>
                              <p className="text-xs text-gray-400">{player.position}</p>
                            </div>
                          </div>
                          <div className="flex items-center space-x-2">
                            <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                              player.attendance_status === 'present' 
                                ? 'bg-green-500/20 text-green-400'
                                : player.attendance_status === 'absent'
                                ? 'bg-red-500/20 text-red-400'
                                : 'bg-yellow-500/20 text-yellow-400'
                            }`}>
                              {player.attendance_status || 'Not Marked'}
                            </span>
                            <div className="flex space-x-1">
                              <button
                                onClick={() => handleMarkAttendance(player.id, sessionDetails.id, 'present')}
                                className="p-1 bg-green-500/20 border border-green-500 rounded hover:bg-green-500/30"
                                title="Mark Present"
                              >
                                <CheckCircle size={14} className="text-green-400" />
                              </button>
                              <button
                                onClick={() => handleMarkAttendance(player.id, sessionDetails.id, 'absent')}
                                className="p-1 bg-red-500/20 border border-red-500 rounded hover:bg-red-500/30"
                                title="Mark Absent"
                              >
                                <XCircle size={14} className="text-red-400" />
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </div>

      {/* Player Registration Modal */}
      {showRegistration && selectedSession && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full max-w-2xl glass-effect rounded-2xl p-8 max-h-[80vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="kinetic-text text-2xl text-white">
                Register Players - {selectedSession.session_name}
              </h3>
              <button
                onClick={() => {
                  setShowRegistration(false);
                  setSelectedSession(null);
                }}
                className="p-2 hover:bg-white/10 rounded-lg"
              >
                <XCircle className="w-6 h-6 text-white" />
              </button>
            </div>

            <div className="mb-6">
              <p className="text-gray-300 mb-2">
                Select players to register for this session:
              </p>
              <p className="text-sm text-gray-400">
                {new Date(selectedSession.start_time).toLocaleDateString()} at {new Date(selectedSession.start_time).toLocaleTimeString()}
              </p>
            </div>

            <div className="space-y-3 max-h-96 overflow-y-auto">
              {allPlayers.filter(player => 
                !selectedSession.players || !selectedSession.players.some(p => p.id === player.id)
              ).map((player) => (
                <div key={player.id} className="flex items-center justify-between p-3 bg-white/5 rounded-lg hover:bg-white/10 transition-colors">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 gradient-orange rounded-full flex items-center justify-center">
                      <Trophy className="w-5 h-5 text-black" />
                    </div>
                    <div>
                      <p className="text-white font-semibold">{player.full_name}</p>
                      <p className="text-sm text-gray-400">{player.position} • {player.age} years • {player.skill_level}</p>
                    </div>
                  </div>
                  <input
                    type="checkbox"
                    className="w-5 h-5 text-basketball-orange bg-white/10 border-white/20 rounded focus:ring-basketball-orange"
                    onChange={(e) => {
                      if (e.target.checked) {
                        // Add to selected players
                        setSelectedSession(prev => ({
                          ...prev,
                          selectedPlayers: [...(prev.selectedPlayers || []), player.id]
                        }));
                      } else {
                        // Remove from selected players
                        setSelectedSession(prev => ({
                          ...prev,
                          selectedPlayers: prev.selectedPlayers.filter(id => id !== player.id)
                        }));
                      }
                    }}
                  />
                </div>
              ))}
            </div>

            {allPlayers.filter(player => 
              !selectedSession.players || !selectedSession.players.some(p => p.id === player.id)
            ).length === 0 && (
              <div className="text-center py-8">
                <Users className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-400">All players are already registered for this session</p>
              </div>
            )}

            <div className="flex justify-between items-center mt-6">
              <p className="text-sm text-gray-400">
                {selectedSession.selectedPlayers?.length || 0} players selected
              </p>
              <div className="flex space-x-3">
                <button
                  onClick={() => {
                    setShowRegistration(false);
                    setSelectedSession(null);
                  }}
                  className="px-6 py-2 border border-white/20 rounded-lg text-white hover:bg-white/10 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    if (selectedSession.selectedPlayers?.length > 0) {
                      handleRegisterPlayers(selectedSession.id, selectedSession.selectedPlayers);
                    }
                  }}
                  disabled={!selectedSession.selectedPlayers?.length}
                  className="px-6 py-2 gradient-orange text-black font-semibold rounded-lg hover:scale-105 transition-transform disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Register Players
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
};

export default CoachDashboard;
