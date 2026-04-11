import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Plus, Edit2, Trash2, Users, Calendar, Trophy, X, Save, Eye, EyeOff } from 'lucide-react';
import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'https://rising-academy-backend-7.onrender.com/api';

const AdminDashboard = ({ user, onClose }) => {
  const [activeTab, setActiveTab] = useState('sessions');
  const [sessions, setSessions] = useState([]);
  const [coaches, setCoaches] = useState([]);
  const [players, setPlayers] = useState([]);
  const [showSessionForm, setShowSessionForm] = useState(false);
  const [showCoachForm, setShowCoachForm] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Form states
  const [sessionForm, setSessionForm] = useState({
    session_name: '',
    location: '',
    start_time: '',
    coach_id: ''
  });

  const [coachForm, setCoachForm] = useState({
    name: '',
    specialty: '',
    bio: '',
    email: '',
    password: ''
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [sessionsRes, coachesRes, playersRes] = await Promise.all([
        axios.get(`${API_BASE_URL}/training-sessions`),
        axios.get(`${API_BASE_URL}/coaches`),
        axios.get(`${API_BASE_URL}/players`)
      ]);

      setSessions(sessionsRes.data);
      setCoaches(coachesRes.data);
      setPlayers(playersRes.data);
    } catch (error) {
      setError('Failed to fetch data');
    }
  };

  const handleSessionSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const token = localStorage.getItem('token');
      const config = {
        headers: { Authorization: `Bearer ${token}` }
      };

      if (editingItem) {
        await axios.put(`${API_BASE_URL}/training-sessions/${editingItem.id}`, sessionForm, config);
        setSuccess('Session updated successfully!');
      } else {
        await axios.post(`${API_BASE_URL}/training-sessions`, sessionForm, config);
        setSuccess('Session created successfully!');
      }

      setShowSessionForm(false);
      setEditingItem(null);
      setSessionForm({ session_name: '', location: '', start_time: '', coach_id: '' });
      fetchData();
    } catch (error) {
      setError(error.response?.data?.error || 'Failed to save session');
    } finally {
      setLoading(false);
    }
  };

  const handleCoachSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const token = localStorage.getItem('token');
      const config = {
        headers: { Authorization: `Bearer ${token}` }
      };

      const coachData = {
        name: coachForm.name,
        specialty: coachForm.specialty,
        bio: coachForm.bio,
        email: coachForm.email,
        password: coachForm.password
      };

      if (editingItem) {
        await axios.put(`${API_BASE_URL}/coaches/${editingItem.id}`, coachData, config);
        setSuccess('Coach updated successfully!');
      } else {
        await axios.post(`${API_BASE_URL}/coaches`, coachData, config);
        setSuccess('Coach created successfully!');
      }

      setShowCoachForm(false);
      setEditingItem(null);
      setCoachForm({ name: '', specialty: '', bio: '', email: '', password: '' });
      fetchData();
    } catch (error) {
      setError(error.response?.data?.error || 'Failed to save coach');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (type, id) => {
    if (!confirm(`Are you sure you want to delete this ${type}?`)) return;

    try {
      const token = localStorage.getItem('token');
      const config = {
        headers: { Authorization: `Bearer ${token}` }
      };

      await axios.delete(`${API_BASE_URL}/${type}/${id}`, config);
      setSuccess(`${type.charAt(0).toUpperCase() + type.slice(1)} deleted successfully!`);
      fetchData();
    } catch (error) {
      setError(error.response?.data?.error || `Failed to delete ${type}`);
    }
  };

  const startEdit = (type, item) => {
    setEditingItem(item);
    if (type === 'session') {
      setSessionForm({
        session_name: item.session_name,
        location: item.location,
        start_time: item.start_time,
        coach_id: item.coach_id,
        description: item.description || ''
      });
      setShowSessionForm(true);
    } else if (type === 'coach') {
      setCoachForm({
        name: item.name,
        specialty: item.specialty,
        bio: item.bio,
        email: item.email || '',
        password: ''
      });
      setShowCoachForm(true);
    }
  };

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
              <h1 className="kinetic-text text-3xl text-basketball-orange">ADMIN DASHBOARD</h1>
              <p className="text-gray-300">Manage your basketball academy</p>
            </div>
          </div>
          <div className="text-white">
            <span className="text-sm text-gray-400">Logged in as:</span>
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

        {/* Tabs */}
        <div className="flex space-x-1 mb-8 glass-effect p-2 rounded-xl">
          {[
            { id: 'sessions', label: 'Training Sessions', icon: Calendar, count: sessions.length },
            { id: 'coaches', label: 'Coaches', icon: Users, count: coaches.length },
            { id: 'players', label: 'Players', icon: Trophy, count: players.length }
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
          {/* Training Sessions Tab */}
          {activeTab === 'sessions' && (
            <div>
              <div className="flex items-center justify-between mb-6">
                <h2 className="kinetic-text text-2xl text-white">Training Sessions</h2>
                <button
                  onClick={() => setShowSessionForm(true)}
                  className="flex items-center space-x-2 px-4 py-2 gradient-orange rounded-lg text-black font-semibold hover:scale-105 transition-transform"
                >
                  <Plus size={20} />
                  <span>New Session</span>
                </button>
              </div>

              <div className="grid gap-4">
                {sessions.map((session) => (
                  <motion.div
                    key={session.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-6 bg-white/5 rounded-xl border border-white/10 hover:bg-white/10 transition-colors"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h3 className="text-xl font-semibold text-white mb-2">{session.session_name}</h3>
                        <div className="space-y-1 text-gray-300">
                          <p className="flex items-center"><Calendar className="w-4 h-4 mr-2" /> {new Date(session.start_time).toLocaleDateString()}</p>
                          <p className="flex items-center"><Users className="w-4 h-4 mr-2" /> {session.location}</p>
                          {session.coach_name && <p className="flex items-center"><Trophy className="w-4 h-4 mr-2" /> Coach: {session.coach_name}</p>}
                        </div>
                      </div>
                      <div className="flex space-x-2">
                        <button
                          onClick={() => startEdit('session', session)}
                          className="p-2 bg-blue-500/20 border border-blue-500 rounded-lg hover:bg-blue-500/30 transition-colors"
                        >
                          <Edit2 size={16} className="text-blue-400" />
                        </button>
                        <button
                          onClick={() => handleDelete('training-sessions', session.id)}
                          className="p-2 bg-red-500/20 border border-red-500 rounded-lg hover:bg-red-500/30 transition-colors"
                        >
                          <Trash2 size={16} className="text-red-400" />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          )}

          {/* Coaches Tab */}
          {activeTab === 'coaches' && (
            <div>
              <div className="flex items-center justify-between mb-6">
                <h2 className="kinetic-text text-2xl text-white">Coaches</h2>
                <button
                  onClick={() => setShowCoachForm(true)}
                  className="flex items-center space-x-2 px-4 py-2 gradient-orange rounded-lg text-black font-semibold hover:scale-105 transition-transform"
                >
                  <Plus size={20} />
                  <span>New Coach</span>
                </button>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                {coaches.map((coach) => (
                  <motion.div
                    key={coach.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-6 bg-white/5 rounded-xl border border-white/10 hover:bg-white/10 transition-colors"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center space-x-3">
                        <div className="w-12 h-12 gradient-orange rounded-full flex items-center justify-center">
                          <Users className="w-6 h-6 text-black" />
                        </div>
                        <div>
                          <h3 className="text-xl font-semibold text-white">{coach.name}</h3>
                          <p className="text-basketball-orange font-medium">{coach.specialty}</p>
                        </div>
                      </div>
                      <div className="flex space-x-2">
                        <button
                          onClick={() => startEdit('coach', coach)}
                          className="p-2 bg-blue-500/20 border border-blue-500 rounded-lg hover:bg-blue-500/30 transition-colors"
                        >
                          <Edit2 size={16} className="text-blue-400" />
                        </button>
                        <button
                          onClick={() => handleDelete('coaches', coach.id)}
                          className="p-2 bg-red-500/20 border border-red-500 rounded-lg hover:bg-red-500/30 transition-colors"
                        >
                          <Trash2 size={16} className="text-red-400" />
                        </button>
                      </div>
                    </div>
                    <p className="text-gray-300">{coach.bio}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          )}

          {/* Players Tab */}
          {activeTab === 'players' && (
            <div>
              <h2 className="kinetic-text text-2xl text-white mb-6">Registered Players</h2>
              
              <div className="grid md:grid-cols-3 gap-4">
                {players.map((player) => (
                  <motion.div
                    key={player.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-6 bg-white/5 rounded-xl border border-white/10 hover:bg-white/10 transition-colors"
                  >
                    <div className="flex items-center space-x-3 mb-4">
                      <div className="w-10 h-10 gradient-orange rounded-full flex items-center justify-center">
                        <Trophy className="w-5 h-5 text-black" />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-white">{player.full_name}</h3>
                        <p className="text-sm text-basketball-orange">{player.position}</p>
                      </div>
                    </div>
                    <div className="space-y-1 text-sm text-gray-300">
                      <p>Age: {player.age}</p>
                      <p>Skill: {player.skill_level}</p>
                      <p>{player.phone}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Session Form Modal */}
        {showSessionForm && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="w-full max-w-md glass-effect rounded-2xl p-8"
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="kinetic-text text-2xl text-white">
                  {editingItem ? 'Edit Session' : 'New Session'}
                </h3>
                <button
                  onClick={() => {
                    setShowSessionForm(false);
                    setEditingItem(null);
                    setSessionForm({ session_name: '', location: '', start_time: '', coach_id: '' });
                  }}
                  className="p-2 hover:bg-white/10 rounded-lg"
                >
                  <X className="w-5 h-5 text-white" />
                </button>
              </div>

              <form onSubmit={handleSessionSubmit} className="space-y-4">
                <div>
                  <label className="block text-white font-semibold mb-2">Session Name</label>
                  <input
                    type="text"
                    required
                    value={sessionForm.session_name}
                    onChange={(e) => setSessionForm({ ...sessionForm, session_name: e.target.value })}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white focus:border-basketball-orange focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-white font-semibold mb-2">Location</label>
                  <input
                    type="text"
                    required
                    value={sessionForm.location}
                    onChange={(e) => setSessionForm({ ...sessionForm, location: e.target.value })}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white focus:border-basketball-orange focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-white font-semibold mb-2">Date & Time</label>
                  <input
                    type="datetime-local"
                    required
                    value={sessionForm.start_time}
                    onChange={(e) => setSessionForm({ ...sessionForm, start_time: e.target.value })}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white focus:border-basketball-orange focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-white font-semibold mb-2">Coach</label>
                  <select
                    required
                    value={sessionForm.coach_id}
                    onChange={(e) => setSessionForm({ ...sessionForm, coach_id: e.target.value })}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white focus:border-basketball-orange focus:outline-none"
                  >
                    <option value="">Select Coach</option>
                    {coaches.map((coach) => (
                      <option key={coach.id} value={coach.id} className="bg-basketball-dark">
                        {coach.name}
                      </option>
                    ))}
                  </select>
                </div>

                
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3 gradient-orange text-black font-bold rounded-lg hover:scale-105 transition-transform disabled:opacity-50"
                >
                  {loading ? 'Saving...' : (editingItem ? 'Update Session' : 'Create Session')}
                </button>
              </form>
            </motion.div>
          </div>
        )}

        {/* Coach Form Modal */}
        {showCoachForm && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="w-full max-w-md glass-effect rounded-2xl p-8"
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="kinetic-text text-2xl text-white">
                  {editingItem ? 'Edit Coach' : 'New Coach'}
                </h3>
                <button
                  onClick={() => {
                    setShowCoachForm(false);
                    setEditingItem(null);
                    setCoachForm({ name: '', specialty: '', bio: '', email: '', password: '' });
                  }}
                  className="p-2 hover:bg-white/10 rounded-lg"
                >
                  <X className="w-5 h-5 text-white" />
                </button>
              </div>

              <form onSubmit={handleCoachSubmit} className="space-y-4">
                <div>
                  <label className="block text-white font-semibold mb-2">Name</label>
                  <input
                    type="text"
                    required
                    value={coachForm.name}
                    onChange={(e) => setCoachForm({ ...coachForm, name: e.target.value })}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white focus:border-basketball-orange focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-white font-semibold mb-2">Specialty</label>
                  <input
                    type="text"
                    required
                    value={coachForm.specialty}
                    onChange={(e) => setCoachForm({ ...coachForm, specialty: e.target.value })}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white focus:border-basketball-orange focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-white font-semibold mb-2">Bio</label>
                  <textarea
                    required
                    value={coachForm.bio}
                    onChange={(e) => setCoachForm({ ...coachForm, bio: e.target.value })}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white focus:border-basketball-orange focus:outline-none resize-none"
                    rows="3"
                  />
                </div>

                <div>
                  <label className="block text-white font-semibold mb-2">Email</label>
                  <input
                    type="email"
                    required
                    value={coachForm.email}
                    onChange={(e) => setCoachForm({ ...coachForm, email: e.target.value })}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white focus:border-basketball-orange focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-white font-semibold mb-2">Password</label>
                  <input
                    type="password"
                    required={!editingItem}
                    value={coachForm.password}
                    onChange={(e) => setCoachForm({ ...coachForm, password: e.target.value })}
                    placeholder={editingItem ? "Leave empty to keep current" : "Enter password"}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white focus:border-basketball-orange focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3 gradient-orange text-black font-bold rounded-lg hover:scale-105 transition-transform disabled:opacity-50"
                >
                  {loading ? 'Saving...' : (editingItem ? 'Update Coach' : 'Create Coach')}
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
